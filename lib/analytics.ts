import leadsData from './leads-data.json'
import { LeadData, MonthlyStats, LeadSegment, WinBackOpportunity, Insight } from './types'

export class LeadAnalytics {
  private data: LeadData[]

  constructor() {
    this.data = leadsData as LeadData[]
  }

  getAllLeads(): LeadData[] {
    return this.data
  }

  getTotalLeads(): number {
    return this.data.length
  }

  getAverageDaysToLost(): number {
    const validDays = this.data.filter(lead => lead.daysToLost !== null)
    const sum = validDays.reduce((acc, lead) => acc + lead.daysToLost, 0)
    return validDays.length > 0 ? sum / validDays.length : 0
  }

  getEmailCaptureRate(): number {
    const withEmail = this.data.filter(lead => lead.email !== null).length
    return (withEmail / this.data.length) * 100
  }

  getMonthlyTrend(): MonthlyStats[] {
    const monthlyMap = new Map<string, { leads: number; totalDays: number; withEmail: number }>()

    this.data.forEach(lead => {
      const month = lead.enquiryMonth
      const current = monthlyMap.get(month) || { leads: 0, totalDays: 0, withEmail: 0 }
      
      monthlyMap.set(month, {
        leads: current.leads + 1,
        totalDays: current.totalDays + (lead.daysToLost || 0),
        withEmail: current.withEmail + (lead.email ? 1 : 0)
      })
    })

    return Array.from(monthlyMap.entries())
      .map(([month, data]) => ({
        month,
        totalLeads: data.leads,
        lostLeads: data.leads,
        avgDaysToLost: data.leads > 0 ? data.totalDays / data.leads : 0,
        emailCaptureRate: data.leads > 0 ? (data.withEmail / data.leads) * 100 : 0
      }))
      .sort((a, b) => a.month.localeCompare(b.month))
  }

  getLeadsByTimeToLost(): LeadSegment[] {
    const segments = [
      { name: 'Hot Leads (0-7 days)', min: 0, max: 7 },
      { name: 'Warm Leads (8-30 days)', min: 8, max: 30 },
      { name: 'Cold Leads (31-60 days)', min: 31, max: 60 },
      { name: 'Frozen Leads (60+ days)', min: 61, max: Infinity }
    ]

    const total = this.data.length

    return segments.map(segment => {
      const leadsInSegment = this.data.filter(
        lead => lead.daysToLost >= segment.min && lead.daysToLost < segment.max
      )
      const avgDays = leadsInSegment.length > 0
        ? leadsInSegment.reduce((sum, lead) => sum + lead.daysToLost, 0) / leadsInSegment.length
        : 0

      return {
        segment: segment.name,
        count: leadsInSegment.length,
        percentage: (leadsInSegment.length / total) * 100,
        avgDaysToLost: avgDays
      }
    })
  }

  getYearlyBreakdown() {
    const yearlyMap = new Map<number, number>()
    
    this.data.forEach(lead => {
      const year = lead.enquiryYear
      yearlyMap.set(year, (yearlyMap.get(year) || 0) + 1)
    })

    return Array.from(yearlyMap.entries())
      .map(([year, count]) => ({ year, count }))
      .sort((a, b) => a.year - b.year)
  }

  getQuarterlyBreakdown() {
    const quarterlyMap = new Map<string, number>()
    
    this.data.forEach(lead => {
      const quarter = lead.enquiryQuarter
      quarterlyMap.set(quarter, (quarterlyMap.get(quarter) || 0) + 1)
    })

    return Array.from(quarterlyMap.entries())
      .map(([quarter, count]) => ({ quarter, count }))
      .sort((a, b) => a.quarter.localeCompare(b.quarter))
  }

  getWinBackOpportunities(): WinBackOpportunity[] {
    const opportunities: WinBackOpportunity[] = []

    // High priority: Recent leads (0-30 days) - still fresh
    const recentLeads = this.data.filter(lead => lead.daysToLost <= 30)
    if (recentLeads.length > 0) {
      opportunities.push({
        priority: 'High',
        segment: 'Recent Lost Leads (0-30 days)',
        count: recentLeads.length,
        estimatedValue: recentLeads.length * 500000, // Avg car sale value
        recommendation: 'Immediate personal follow-up with special offers',
        action: 'Launch targeted SMS/WhatsApp campaign within 24 hours'
      })
    }

    // Medium priority: Warm leads (31-60 days)
    const warmLeads = this.data.filter(lead => lead.daysToLost > 30 && lead.daysToLost <= 60)
    if (warmLeads.length > 0) {
      opportunities.push({
        priority: 'Medium',
        segment: 'Warm Leads (31-60 days)',
        count: warmLeads.length,
        estimatedValue: warmLeads.length * 400000,
        recommendation: 'Email campaign with new inventory and financing options',
        action: 'Create re-engagement email series with exclusive deals'
      })
    }

    // Low priority but high volume: Cold leads (60+ days)
    const coldLeads = this.data.filter(lead => lead.daysToLost > 60)
    if (coldLeads.length > 0) {
      opportunities.push({
        priority: 'Low',
        segment: 'Cold Leads (60+ days)',
        count: coldLeads.length,
        estimatedValue: coldLeads.length * 300000,
        recommendation: 'Seasonal campaign during festive periods and new model launches',
        action: 'Add to quarterly newsletter and event invitation list'
      })
    }

    // Email leads - separate opportunity
    const emailLeads = this.data.filter(lead => lead.email !== null)
    if (emailLeads.length > 0) {
      opportunities.push({
        priority: 'High',
        segment: 'Leads with Email (Any age)',
        count: emailLeads.length,
        estimatedValue: emailLeads.length * 450000,
        recommendation: 'Multi-touch email automation sequence',
        action: 'Setup automated drip campaign with personalized content'
      })
    }

    return opportunities.sort((a, b) => {
      const priorityOrder = { High: 1, Medium: 2, Low: 3 }
      return priorityOrder[a.priority] - priorityOrder[b.priority]
    })
  }

  getActionableInsights(): Insight[] {
    const insights: Insight[] = []
    const avgDays = this.getAverageDaysToLost()
    const emailRate = this.getEmailCaptureRate()
    const totalLeads = this.getTotalLeads()
    const segments = this.getLeadsByTimeToLost()

    // Insight 1: Email Capture Rate
    if (emailRate < 30) {
      insights.push({
        title: 'Critical: Low Email Capture Rate',
        description: `Only ${emailRate.toFixed(1)}% of leads have email addresses. This severely limits digital marketing opportunities.`,
        impact: 'High',
        category: 'data-quality',
        metric: `${emailRate.toFixed(1)}%`,
        recommendation: 'Make email mandatory in enquiry forms. Train sales team to collect emails during initial contact. Offer incentives (e.g., exclusive updates) for email sharing.'
      })
    }

    // Insight 2: Follow-up timing
    if (avgDays > 30) {
      insights.push({
        title: 'Opportunity: Improve Follow-up Speed',
        description: `Average time to mark lead as lost is ${avgDays.toFixed(0)} days. Faster follow-up significantly improves conversion rates.`,
        impact: 'High',
        category: 'timing',
        metric: `${avgDays.toFixed(0)} days`,
        recommendation: 'Implement automated follow-up system within 24 hours. Set up lead scoring to prioritize hot leads. Create urgency with time-limited offers.'
      })
    }

    // Insight 3: Lost lead volume
    insights.push({
      title: `${totalLeads.toLocaleString()} Untapped Opportunities`,
      description: `You have ${totalLeads.toLocaleString()} lost leads representing ₹${(totalLeads * 400000 / 10000000).toFixed(0)}Cr+ in potential revenue. Even 10% conversion would add ₹${(totalLeads * 0.1 * 400000 / 10000000).toFixed(0)}Cr+ to top line.`,
      impact: 'High',
      category: 'conversion',
      metric: `₹${(totalLeads * 400000 / 10000000).toFixed(0)}Cr`,
      recommendation: 'Launch systematic win-back campaign targeting different segments with tailored messaging and offers based on time since enquiry.'
      })

    // Insight 4: Hot leads opportunity
    const hotLeads = segments.find(s => s.segment.includes('Hot'))
    if (hotLeads && hotLeads.count > 50) {
      insights.push({
        title: 'Urgent: Fast-Moving Leads Being Lost',
        description: `${hotLeads.count} leads are being lost within 7 days. These are high-intent prospects who likely bought from competitors.`,
        impact: 'High',
        category: 'engagement',
        metric: `${hotLeads.count} leads`,
        recommendation: 'Immediate action required: Call within 2 hours of enquiry. Offer test drive same day. Implement instant quote system. Consider dedicated team for hot leads.'
      })
    }

    // Insight 5: Seasonal patterns
    const monthly = this.getMonthlyTrend()
    const recentMonths = monthly.slice(-6)
    const avgRecentLeads = recentMonths.reduce((sum, m) => sum + m.totalLeads, 0) / recentMonths.length
    
    insights.push({
      title: 'Pattern: Lead Volume Trends',
      description: `Average ${avgRecentLeads.toFixed(0)} leads lost per month in recent period. Understanding seasonal patterns can help optimize resource allocation.`,
      impact: 'Medium',
      category: 'conversion',
      metric: `${avgRecentLeads.toFixed(0)}/month`,
      recommendation: 'Analyze won vs lost patterns by month. Increase sales team during high-enquiry periods. Create off-season special campaigns to maintain engagement.'
    })

    return insights
  }

  getLeadVelocityMetrics() {
    const data = this.data
    const now = new Date()
    
    // Last 30 days
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
    const last30Days = data.filter(lead => new Date(lead.enquiryDate) >= thirtyDaysAgo)
    
    // Previous 30 days
    const sixtyDaysAgo = new Date(now.getTime() - 60 * 24 * 60 * 60 * 1000)
    const previous30Days = data.filter(lead => {
      const date = new Date(lead.enquiryDate)
      return date >= sixtyDaysAgo && date < thirtyDaysAgo
    })

    return {
      current: last30Days.length,
      previous: previous30Days.length,
      change: previous30Days.length > 0 
        ? ((last30Days.length - previous30Days.length) / previous30Days.length) * 100 
        : 0,
      trend: last30Days.length >= previous30Days.length ? 'up' : 'down'
    }
  }
}

// Export singleton instance
export const analytics = new LeadAnalytics()

