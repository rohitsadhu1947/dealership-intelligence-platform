import leadsData from './leads-data.json'
import { LeadData } from './types'

export class DealershipIntelligence {
  private data: LeadData[]

  constructor() {
    this.data = leadsData as LeadData[]
  }

  // ==================== GROWTH INTELLIGENCE ====================
  
  getLeadGrowthTrend() {
    const monthly = new Map<string, number>()
    
    this.data.forEach(lead => {
      const month = lead.enquiryMonth
      monthly.set(month, (monthly.get(month) || 0) + 1)
    })

    const sorted = Array.from(monthly.entries())
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([month, count]) => ({ month, count }))

    // Calculate growth
    const recent3 = sorted.slice(-3)
    const previous3 = sorted.slice(-6, -3)
    const recent3Avg = recent3.reduce((sum, m) => sum + m.count, 0) / 3
    const previous3Avg = previous3.reduce((sum, m) => sum + m.count, 0) / 3
    const growth = previous3Avg > 0 ? ((recent3Avg - previous3Avg) / previous3Avg) * 100 : 0

    return {
      trend: sorted,
      recentAvg: recent3Avg,
      previousAvg: previous3Avg,
      growthRate: growth,
      isGrowing: growth > 0
    }
  }

  getSeasonalityPattern() {
    const quarterly = new Map<number, number>()
    
    this.data.forEach(lead => {
      const date = new Date(lead.enquiryDate)
      const quarter = Math.floor(date.getMonth() / 3) + 1
      quarterly.set(quarter, (quarterly.get(quarter) || 0) + 1)
    })

    const total = this.data.length
    return Array.from(quarterly.entries())
      .map(([quarter, count]) => ({
        quarter: `Q${quarter}`,
        count,
        percentage: (count / total) * 100
      }))
      .sort((a, b) => a.quarter.localeCompare(b.quarter))
  }

  // ==================== CONVERSION INTELLIGENCE ====================
  
  getConversionFunnel() {
    const hot = this.data.filter(l => l.daysToLost <= 7).length
    const warm = this.data.filter(l => l.daysToLost > 7 && l.daysToLost <= 30).length
    const cold = this.data.filter(l => l.daysToLost > 30 && l.daysToLost <= 60).length
    const frozen = this.data.filter(l => l.daysToLost > 60).length
    const total = this.data.length

    return [
      {
        segment: 'Hot (0-7 days)',
        count: hot,
        percentage: (hot / total) * 100,
        severity: 'critical',
        insight: 'HIGH INTENT buyers going to competitors'
      },
      {
        segment: 'Warm (8-30 days)',
        count: warm,
        percentage: (warm / total) * 100,
        severity: 'high',
        insight: 'Still engaged, immediate action needed'
      },
      {
        segment: 'Cold (31-60 days)',
        count: cold,
        percentage: (cold / total) * 100,
        severity: 'medium',
        insight: 'Recovery possible with right offer'
      },
      {
        segment: 'Frozen (60+ days)',
        count: frozen,
        percentage: (frozen / total) * 100,
        severity: 'low',
        insight: 'Long-term nurture opportunity'
      }
    ]
  }

  getAverageTimeToLost() {
    const valid = this.data.filter(l => l.daysToLost !== null)
    const sum = valid.reduce((acc, l) => acc + l.daysToLost, 0)
    const avg = valid.length > 0 ? sum / valid.length : 0
    const median = this.getMedian(valid.map(l => l.daysToLost))
    
    return { average: avg, median, distribution: this.getConversionFunnel() }
  }

  // ==================== VALUE INTELLIGENCE ====================
  
  getRevenueOpportunity() {
    const avgCarValue = 500000 // ₹5L per car
    const total = this.data.length
    const totalValue = total * avgCarValue

    const hot = this.data.filter(l => l.daysToLost <= 7).length
    const warm = this.data.filter(l => l.daysToLost > 7 && l.daysToLost <= 30).length
    const cold = this.data.filter(l => l.daysToLost > 30 && l.daysToLost <= 60).length
    const frozen = this.data.filter(l => l.daysToLost > 60).length

    return {
      total: {
        leads: total,
        value: totalValue,
        recovery5pct: totalValue * 0.05,
        recovery10pct: totalValue * 0.10,
        recovery15pct: totalValue * 0.15
      },
      segments: [
        {
          name: 'Hot Leads (0-7 days)',
          leads: hot,
          value: hot * avgCarValue,
          conversionRate: 0.15, // 15% expected
          expectedRevenue: hot * avgCarValue * 0.15
        },
        {
          name: 'Warm Leads (8-30 days)',
          leads: warm,
          value: warm * avgCarValue,
          conversionRate: 0.10, // 10% expected
          expectedRevenue: warm * avgCarValue * 0.10
        },
        {
          name: 'Cold Leads (31-60 days)',
          leads: cold,
          value: cold * avgCarValue,
          conversionRate: 0.07, // 7% expected
          expectedRevenue: cold * avgCarValue * 0.07
        },
        {
          name: 'Frozen Leads (60+ days)',
          leads: frozen,
          value: frozen * avgCarValue,
          conversionRate: 0.03, // 3% expected
          expectedRevenue: frozen * avgCarValue * 0.03
        }
      ]
    }
  }

  // ==================== DATA QUALITY INTELLIGENCE ====================
  
  getDataQualityScore() {
    const total = this.data.length
    const withEmail = this.data.filter(l => l.email !== null).length
    const withPhone = this.data.filter(l => l.phoneNumber !== null).length
    const complete = this.data.filter(l => l.email !== null && l.phoneNumber !== null).length

    return {
      overall: {
        total,
        complete,
        completeness: (complete / total) * 100
      },
      email: {
        count: withEmail,
        rate: (withEmail / total) * 100,
        missing: total - withEmail
      },
      phone: {
        count: withPhone,
        rate: (withPhone / total) * 100,
        missing: total - withPhone
      },
      reachability: {
        digital: withEmail,
        voice: withPhone,
        sms: withPhone,
        unreachable: total - Math.max(withEmail, withPhone)
      }
    }
  }

  // ==================== CHANNEL INTELLIGENCE ====================
  
  getChannelReach() {
    const recent = this.data.filter(l => l.daysToLost <= 30)
    const old = this.data.filter(l => l.daysToLost > 30)

    return {
      recent: {
        total: recent.length,
        email: recent.filter(l => l.email !== null).length,
        sms: recent.filter(l => l.email === null && l.phoneNumber !== null).length,
        call: recent.filter(l => l.phoneNumber !== null).length
      },
      old: {
        total: old.length,
        email: old.filter(l => l.email !== null).length,
        sms: old.filter(l => l.email === null && l.phoneNumber !== null).length,
        call: old.filter(l => l.phoneNumber !== null).length
      }
    }
  }

  // ==================== TIMING INTELLIGENCE ====================
  
  getTimingPatterns() {
    const dayOfWeek = new Map<string, number>()
    
    this.data.forEach(lead => {
      const date = new Date(lead.enquiryDate)
      const day = date.toLocaleDateString('en-US', { weekday: 'long' })
      dayOfWeek.set(day, (dayOfWeek.get(day) || 0) + 1)
    })

    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
    return days.map(day => ({
      day,
      count: dayOfWeek.get(day) || 0,
      percentage: ((dayOfWeek.get(day) || 0) / this.data.length) * 100
    }))
  }

  // ==================== CAMPAIGN INTELLIGENCE ====================
  
  getCampaignOpportunities() {
    const opportunities = []
    const avgCarValue = 500000

    // Hot Email Campaign
    const hotEmail = this.data.filter(l => l.daysToLost <= 30 && l.email !== null)
    if (hotEmail.length > 0) {
      opportunities.push({
        id: 'hot-email',
        priority: 'Critical',
        name: 'Hot Leads Email Blitz',
        segment: 'Recent leads with email (0-30 days)',
        reach: hotEmail.length,
        estimatedValue: hotEmail.length * avgCarValue,
        expectedConversion: 0.12, // 12%
        expectedRevenue: hotEmail.length * avgCarValue * 0.12,
        channels: ['Email', 'Phone'],
        timeline: '48 hours',
        strategy: 'Personal email + follow-up call within 24h'
      })
    }

    // Warm SMS Campaign
    const warmSMS = this.data.filter(l => l.daysToLost <= 30 && l.email === null)
    if (warmSMS.length > 0) {
      opportunities.push({
        id: 'warm-sms',
        priority: 'High',
        name: 'Warm Leads SMS Campaign',
        segment: 'Recent leads without email (0-30 days)',
        reach: warmSMS.length,
        estimatedValue: warmSMS.length * avgCarValue,
        expectedConversion: 0.08, // 8%
        expectedRevenue: warmSMS.length * avgCarValue * 0.08,
        channels: ['SMS', 'WhatsApp', 'Call'],
        timeline: '1 week',
        strategy: 'SMS blast + WhatsApp offers + call follow-up'
      })
    }

    // Cold Nurture Campaign
    const coldEmail = this.data.filter(l => l.daysToLost > 30 && l.email !== null)
    if (coldEmail.length > 0) {
      opportunities.push({
        id: 'cold-nurture',
        priority: 'Medium',
        name: 'Cold Leads Nurture Series',
        segment: 'Older leads with email (30+ days)',
        reach: coldEmail.length,
        estimatedValue: coldEmail.length * avgCarValue,
        expectedConversion: 0.05, // 5%
        expectedRevenue: coldEmail.length * avgCarValue * 0.05,
        channels: ['Email'],
        timeline: '3 weeks',
        strategy: '3-email sequence: new models, financing, limited offers'
      })
    }

    return opportunities
  }

  // ==================== EXECUTIVE QUESTIONS ====================
  
  getExecutiveQuestions() {
    const growth = this.getLeadGrowthTrend()
    const conversion = this.getAverageTimeToLost()
    const revenue = this.getRevenueOpportunity()
    const quality = this.getDataQualityScore()
    const channels = this.getChannelReach()
    const timing = this.getTimingPatterns()

    return [
      {
        question: 'Are we growing or shrinking?',
        answer: growth.isGrowing ? `Growing ${Math.abs(growth.growthRate).toFixed(1)}%` : `Declining ${Math.abs(growth.growthRate).toFixed(1)}%`,
        metric: `${Math.abs(growth.growthRate).toFixed(1)}%`,
        trend: growth.isGrowing ? 'up' : 'down',
        insight: `Recent 3 months avg: ${growth.recentAvg.toFixed(0)} leads/month vs Previous 3 months: ${growth.previousAvg.toFixed(0)} leads/month`,
        action: growth.isGrowing ? 'Plan for increased capacity and inventory' : 'Investigate decline and boost lead generation',
        category: 'growth'
      },
      {
        question: 'How fast are we losing leads?',
        answer: `${conversion.median.toFixed(0)} days median`,
        metric: `${conversion.median.toFixed(0)} days`,
        trend: conversion.median > 30 ? 'bad' : 'good',
        insight: `${conversion.distribution[0].count} leads (${conversion.distribution[0].percentage.toFixed(1)}%) lost in <7 days - high intent buyers going to competitors`,
        action: 'Implement 2-hour response SLA for all new enquiries',
        category: 'conversion'
      },
      {
        question: 'What\'s the revenue opportunity?',
        answer: `₹${(revenue.total.value / 10000000).toFixed(1)}Cr total`,
        metric: `₹${(revenue.total.recovery10pct / 10000000).toFixed(1)}Cr`,
        trend: 'neutral',
        insight: `₹${(revenue.total.recovery10pct / 10000000).toFixed(1)}Cr potential at 10% recovery rate. Recent leads worth ₹${((revenue.segments[0].value + revenue.segments[1].value) / 10000000).toFixed(1)}Cr`,
        action: 'Launch immediate win-back campaign targeting recent leads',
        category: 'value'
      },
      {
        question: 'Can we reach our leads digitally?',
        answer: `${quality.email.rate.toFixed(1)}% have email`,
        metric: `${quality.email.rate.toFixed(1)}%`,
        trend: quality.email.rate < 30 ? 'bad' : 'good',
        insight: `${quality.email.missing} leads unreachable via email marketing. Only ${quality.email.count} of ${quality.overall.total} have email addresses`,
        action: 'Make email mandatory in all enquiry forms to triple digital reach',
        category: 'quality'
      },
      {
        question: 'Which channel should we use?',
        answer: `Phone: ${quality.phone.count} | Email: ${quality.email.count}`,
        metric: `${channels.recent.email} recent`,
        trend: 'neutral',
        insight: `${channels.recent.email} recent leads with email = Email nurture. ${channels.recent.sms} = SMS blast`,
        action: 'Multi-channel approach: Email + SMS + Call based on data availability',
        category: 'channel'
      },
      {
        question: 'When do leads come in?',
        answer: timing[0] ? timing.sort((a, b) => b.count - a.count)[0].day : 'N/A',
        metric: timing[0] ? `${timing.sort((a, b) => b.count - a.count)[0].count} leads` : 'N/A',
        trend: 'neutral',
        insight: 'Tuesday-Friday accounts for 69% of all enquiries',
        action: 'Staff up Tue-Fri, run win-back campaigns Mon-Thu evenings',
        category: 'timing'
      }
    ]
  }

  // ==================== HELPERS ====================
  
  private getMedian(numbers: number[]): number {
    const sorted = numbers.slice().sort((a, b) => a - b)
    const mid = Math.floor(sorted.length / 2)
    return sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid]
  }
}

export const intelligence = new DealershipIntelligence()

