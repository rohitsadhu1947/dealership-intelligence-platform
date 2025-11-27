'use client'

import { useMemo, useState } from 'react'
import {
  TrendingUp,
  TrendingDown,
  AlertCircle,
  Users,
  Clock,
  Mail,
  Target,
  Lightbulb,
  BarChart3,
  PieChart,
  Activity,
  Calendar,
  Zap,
  DollarSign
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { analytics } from '@/lib/analytics'
import { formatCurrency, formatNumber, formatPercentage } from '@/lib/utils'
import { Button } from '@/components/ui/button'

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899']

interface StatCardProps {
  title: string
  value: string
  change?: string
  trend?: 'up' | 'down'
  icon: React.ReactNode
  description?: string
}

function StatCard({ title, value, change, trend, icon, description }: StatCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        <div className="text-muted-foreground">{icon}</div>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold text-foreground">{value}</div>
        {change && (
          <div className="flex items-center gap-1 text-sm mt-1">
            {trend === 'up' ? (
              <TrendingUp className="h-4 w-4 text-red-500" />
            ) : (
              <TrendingDown className="h-4 w-4 text-green-500" />
            )}
            <span className={trend === 'up' ? 'text-red-500' : 'text-green-500'}>
              {change}
            </span>
            <span className="text-muted-foreground">vs last month</span>
          </div>
        )}
        {description && (
          <p className="text-xs text-muted-foreground mt-2">{description}</p>
        )}
      </CardContent>
    </Card>
  )
}

interface InsightCardProps {
  title: string
  description: string
  impact: 'High' | 'Medium' | 'Low'
  metric: string
  recommendation: string
  icon: React.ReactNode
}

function InsightCard({ title, description, impact, metric, recommendation, icon }: InsightCardProps) {
  const impactColors = {
    High: 'border-red-500 bg-red-50 dark:bg-red-950',
    Medium: 'border-yellow-500 bg-yellow-50 dark:bg-yellow-950',
    Low: 'border-blue-500 bg-blue-50 dark:bg-blue-950'
  }

  return (
    <Card className={`border-l-4 ${impactColors[impact]}`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-semibold px-2 py-1 rounded-full bg-white dark:bg-gray-900">
                {impact} Impact
              </span>
            </div>
            <CardTitle className="text-lg font-bold mt-2">{title}</CardTitle>
          </div>
          <div className="rounded-lg bg-white dark:bg-gray-900 p-3">{icon}</div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="text-4xl font-bold text-blue-600 dark:text-blue-400">{metric}</div>
        <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
        <div className="flex items-start gap-3 rounded-lg bg-white dark:bg-gray-900 p-4 border">
          <Lightbulb className="h-5 w-5 text-yellow-500 mt-0.5" />
          <div>
            <p className="text-xs font-semibold text-foreground mb-1">Recommended Action</p>
            <p className="text-sm text-muted-foreground">{recommendation}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

interface OpportunityCardProps {
  priority: 'High' | 'Medium' | 'Low'
  segment: string
  count: number
  estimatedValue: number
  recommendation: string
  action: string
}

function OpportunityCard({ priority, segment, count, estimatedValue, recommendation, action }: OpportunityCardProps) {
  const priorityColors = {
    High: 'bg-red-500',
    Medium: 'bg-yellow-500',
    Low: 'bg-blue-500'
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className={`text-xs font-bold px-3 py-1 rounded-full text-white ${priorityColors[priority]}`}>
                {priority} Priority
              </span>
            </div>
            <CardTitle className="text-xl">{segment}</CardTitle>
          </div>
          <Target className="h-8 w-8 text-muted-foreground" />
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-muted-foreground">Lead Count</p>
            <p className="text-2xl font-bold">{formatNumber(count)}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Est. Value</p>
            <p className="text-2xl font-bold text-green-600">{formatCurrency(estimatedValue)}</p>
          </div>
        </div>
        <div className="space-y-2">
          <div className="p-3 bg-blue-50 dark:bg-blue-950 rounded-lg">
            <p className="text-xs font-semibold mb-1">Strategy</p>
            <p className="text-sm">{recommendation}</p>
          </div>
          <div className="p-3 bg-green-50 dark:bg-green-950 rounded-lg">
            <p className="text-xs font-semibold mb-1">Next Action</p>
            <p className="text-sm">{action}</p>
          </div>
        </div>
        <Button className="w-full">Launch Campaign</Button>
      </CardContent>
    </Card>
  )
}

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('overview')

  const stats = useMemo(() => {
    const totalLeads = analytics.getTotalLeads()
    const avgDays = analytics.getAverageDaysToLost()
    const emailRate = analytics.getEmailCaptureRate()
    const velocity = analytics.getLeadVelocityMetrics()
    
    // Estimate potential revenue
    const avgCarValue = 500000 // ₹5 lakh average
    const estimatedRevenue = totalLeads * avgCarValue
    
    return {
      totalLeads,
      avgDays,
      emailRate,
      velocity,
      estimatedRevenue,
      withEmail: Math.round((emailRate / 100) * totalLeads),
      withoutEmail: totalLeads - Math.round((emailRate / 100) * totalLeads)
    }
  }, [])

  const monthlyTrend = useMemo(() => analytics.getMonthlyTrend(), [])
  const segments = useMemo(() => analytics.getLeadsByTimeToLost(), [])
  const insights = useMemo(() => analytics.getActionableInsights(), [])
  const opportunities = useMemo(() => analytics.getWinBackOpportunities(), [])
  const yearlyData = useMemo(() => analytics.getYearlyBreakdown(), [])
  const quarterlyData = useMemo(() => analytics.getQuarterlyBreakdown(), [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-950 dark:to-gray-900">
      {/* Header */}
      <header className="border-b bg-white dark:bg-gray-950 shadow-sm">
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                Lost Leads Analytics
              </h1>
              <p className="text-muted-foreground mt-1">
                Transform lost opportunities into revenue growth
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline">
                <Calendar className="h-4 w-4" />
                Export Report
              </Button>
              <Button>
                <Zap className="h-4 w-4" />
                Launch Campaign
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 lg:w-[600px]">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="insights">Insights</TabsTrigger>
            <TabsTrigger value="opportunities">Win-Back</TabsTrigger>
            <TabsTrigger value="trends">Trends</TabsTrigger>
            <TabsTrigger value="segments">Segments</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Key Metrics */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <StatCard
                title="Total Lost Leads"
                value={formatNumber(stats.totalLeads)}
                change={`${Math.abs(stats.velocity.change).toFixed(1)}%`}
                trend={stats.velocity.trend as 'up' | 'down'}
                icon={<Users className="h-4 w-4" />}
                description="Leads that didn't convert"
              />
              <StatCard
                title="Potential Revenue"
                value={formatCurrency(stats.estimatedRevenue)}
                icon={<DollarSign className="h-4 w-4" />}
                description="Based on avg ₹5L per car"
              />
              <StatCard
                title="Avg Days to Lost"
                value={`${stats.avgDays.toFixed(0)} days`}
                icon={<Clock className="h-4 w-4" />}
                description="Time before marking lost"
              />
              <StatCard
                title="Email Capture Rate"
                value={formatPercentage(stats.emailRate)}
                icon={<Mail className="h-4 w-4" />}
                description={`Only ${stats.withEmail} of ${stats.totalLeads} leads`}
              />
            </div>

            {/* Monthly Trend */}
            <Card>
              <CardHeader>
                <CardTitle>Monthly Lost Leads Trend</CardTitle>
                <CardDescription>
                  Track volume of lost leads over time to identify patterns
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={monthlyTrend.slice(-12)}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="totalLeads"
                      stroke="#3b82f6"
                      strokeWidth={2}
                      name="Lost Leads"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Lead Segments */}
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Leads by Time to Lost</CardTitle>
                  <CardDescription>Segmentation by follow-up duration</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={segments}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="segment" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="count" fill="#3b82f6" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Lead Distribution</CardTitle>
                  <CardDescription>Percentage breakdown by segment</CardDescription>
                </CardHeader>
                <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <RechartsPieChart>
                    <Pie
                      data={segments as any}
                      dataKey="count"
                      nameKey="segment"
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      label={(entry: any) => `${entry.percentage.toFixed(0)}%`}
                    >
                      {segments.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </RechartsPieChart>
                </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Insights Tab */}
          <TabsContent value="insights" className="space-y-6">
            <div className="mb-4">
              <h2 className="text-2xl font-bold mb-2">Actionable Insights</h2>
              <p className="text-muted-foreground">
                Data-driven recommendations to improve conversion and recover lost revenue
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {insights.map((insight, index) => (
                <InsightCard
                  key={index}
                  title={insight.title}
                  description={insight.description}
                  impact={insight.impact}
                  metric={insight.metric}
                  recommendation={insight.recommendation}
                  icon={
                    insight.category === 'data-quality' ? <Mail className="h-6 w-6" /> :
                    insight.category === 'timing' ? <Clock className="h-6 w-6" /> :
                    insight.category === 'engagement' ? <Zap className="h-6 w-6" /> :
                    <Target className="h-6 w-6" />
                  }
                />
              ))}
            </div>
          </TabsContent>

          {/* Win-Back Opportunities Tab */}
          <TabsContent value="opportunities" className="space-y-6">
            <div className="mb-4">
              <h2 className="text-2xl font-bold mb-2">Win-Back Campaign Opportunities</h2>
              <p className="text-muted-foreground">
                Prioritized segments ready for targeted re-engagement campaigns
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {opportunities.map((opp, index) => (
                <OpportunityCard key={index} {...opp} />
              ))}
            </div>

            {/* Summary Card */}
            <Card className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
              <CardHeader>
                <CardTitle className="text-2xl">Total Win-Back Potential</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-6">
                  <div>
                    <p className="text-sm opacity-90">Total Leads</p>
                    <p className="text-3xl font-bold">
                      {formatNumber(opportunities.reduce((sum, opp) => sum + opp.count, 0))}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm opacity-90">Estimated Value</p>
                    <p className="text-3xl font-bold">
                      {formatCurrency(opportunities.reduce((sum, opp) => sum + opp.estimatedValue, 0))}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm opacity-90">Potential Revenue (10% conversion)</p>
                    <p className="text-3xl font-bold">
                      {formatCurrency(opportunities.reduce((sum, opp) => sum + opp.estimatedValue, 0) * 0.1)}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Trends Tab */}
          <TabsContent value="trends" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Yearly Breakdown</CardTitle>
                  <CardDescription>Lost leads by year</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={yearlyData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="year" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="count" fill="#3b82f6" name="Lost Leads" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Quarterly Trends</CardTitle>
                  <CardDescription>Lost leads by quarter</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={quarterlyData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="quarter" />
                      <YAxis />
                      <Tooltip />
                      <Line
                        type="monotone"
                        dataKey="count"
                        stroke="#10b981"
                        strokeWidth={2}
                        name="Lost Leads"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Email Capture Rate Over Time</CardTitle>
                <CardDescription>Track data quality improvement</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={monthlyTrend.slice(-12)}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="emailCaptureRate"
                      stroke="#f59e0b"
                      strokeWidth={2}
                      name="Email Capture %"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Segments Tab */}
          <TabsContent value="segments" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Detailed Segment Analysis</CardTitle>
                <CardDescription>
                  Deep dive into each segment with actionable metrics
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {segments.map((segment, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex-1">
                        <h4 className="font-semibold text-lg">{segment.segment}</h4>
                        <p className="text-sm text-muted-foreground">
                          Average {segment.avgDaysToLost.toFixed(0)} days to lost
                        </p>
                      </div>
                      <div className="flex items-center gap-8">
                        <div className="text-right">
                          <p className="text-2xl font-bold">{formatNumber(segment.count)}</p>
                          <p className="text-sm text-muted-foreground">leads</p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-blue-600">
                            {segment.percentage.toFixed(1)}%
                          </p>
                          <p className="text-sm text-muted-foreground">of total</p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-green-600">
                            {formatCurrency(segment.count * 450000)}
                          </p>
                          <p className="text-sm text-muted-foreground">est. value</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Average Days to Lost by Segment</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={segments}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="segment" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="avgDaysToLost" fill="#8b5cf6" name="Avg Days" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
