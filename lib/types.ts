export interface LeadData {
  enquiryNumber: string
  enquiryDate: string
  name: string
  phoneNumber: string
  email: string | null
  lostDate: string
  daysToLost: number
  enquiryMonth: string
  lostMonth: string
  enquiryQuarter: string
  enquiryYear: number
}

export interface MonthlyStats {
  month: string
  totalLeads: number
  lostLeads: number
  avgDaysToLost: number
  emailCaptureRate: number
}

export interface LeadSegment {
  segment: string
  count: number
  percentage: number
  avgDaysToLost: number
}

export interface WinBackOpportunity {
  priority: 'High' | 'Medium' | 'Low'
  segment: string
  count: number
  estimatedValue: number
  recommendation: string
  action: string
}

export interface Insight {
  title: string
  description: string
  impact: 'High' | 'Medium' | 'Low'
  category: 'conversion' | 'engagement' | 'data-quality' | 'timing'
  metric: string
  recommendation: string
}

