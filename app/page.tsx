'use client'

import { useMemo } from 'react'
import { 
  TrendingUp, 
  TrendingDown, 
  Users, 
  Clock, 
  Mail, 
  Target,
  DollarSign,
  Calendar,
  Phone,
  Zap,
  AlertCircle,
  CheckCircle
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { intelligence } from '@/lib/intelligence'
import { formatCurrency, formatNumber } from '@/lib/utils'

const COLORS = ['#ef4444', '#f59e0b', '#3b82f6', '#10b981', '#8b5cf6']

// Business Question Card Component (from MIS Dashboard style)
interface BusinessQuestionCardProps {
  question: string
  answer: string
  metric: string
  insight: string
  action: string
  icon: React.ReactNode
  trend?: 'up' | 'down' | 'neutral' | 'good' | 'bad'
}

function BusinessQuestionCard({ question, answer, metric, insight, action, icon, trend }: BusinessQuestionCardProps) {
  const getTrendColor = () => {
    if (trend === 'up' || trend === 'good') return 'text-green-600'
    if (trend === 'down' || trend === 'bad') return 'text-red-600'
    return 'text-blue-600'
  }

  return (
    <Card className="h-full hover:shadow-lg transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <CardTitle className="text-base font-semibold">{question}</CardTitle>
          <div className="rounded-lg bg-muted p-2">{icon}</div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="mb-3">
          <div className={`text-4xl font-bold ${getTrendColor()}`}>
            {metric}
          </div>
          <p className="text-sm text-muted-foreground mt-1">{answer}</p>
        </div>
        <p className="mb-3 text-sm text-muted-foreground leading-relaxed">
          <strong>Insight:</strong> {insight}
        </p>
        <div className="flex items-start gap-3 rounded-lg bg-blue-50 dark:bg-blue-950 p-3 border border-blue-200 dark:border-blue-800">
          <Zap className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-xs font-semibold text-blue-900 dark:text-blue-100">Action Required</p>
            <p className="text-xs text-blue-700 dark:text-blue-300">{action}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default function DealershipDashboard() {
  const executiveQuestions = useMemo(() => intelligence.getExecutiveQuestions(), [])
  const growthTrend = useMemo(() => intelligence.getLeadGrowthTrend(), [])
  const seasonality = useMemo(() => intelligence.getSeasonalityPattern(), [])
  const conversionFunnel = useMemo(() => intelligence.getConversionFunnel(), [])
  const revenueOpp = useMemo(() => intelligence.getRevenueOpportunity(), [])
  const dataQuality = useMemo(() => intelligence.getDataQualityScore(), [])
  const channelReach = useMemo(() => intelligence.getChannelReach(), [])
  const timingPatterns = useMemo(() => intelligence.getTimingPatterns(), [])
  const campaigns = useMemo(() => intelligence.getCampaignOpportunities(), [])

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card sticky top-0 z-10 shadow-sm">
        <div className="mx-auto max-w-[1600px] px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-foreground">
                Dealership Intelligence Dashboard
          </h1>
              <p className="text-sm text-muted-foreground mt-1">
                Lost Leads Analysis & Win-Back Intelligence
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <div className="text-2xl font-bold text-foreground">1,109</div>
                <div className="text-xs text-muted-foreground">Lost Leads</div>
              </div>
              <div className="h-12 w-px bg-border" />
              <div className="text-right">
                <div className="text-2xl font-bold text-green-600">₹55.5Cr</div>
                <div className="text-xs text-muted-foreground">Opportunity</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1600px] px-6 py-8">
        <Tabs defaultValue="executive" className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="executive">Executive</TabsTrigger>
            <TabsTrigger value="growth">Growth</TabsTrigger>
            <TabsTrigger value="conversion">Conversion</TabsTrigger>
            <TabsTrigger value="value">Value & ROI</TabsTrigger>
            <TabsTrigger value="quality">Data Quality</TabsTrigger>
            <TabsTrigger value="campaigns">Campaigns</TabsTrigger>
          </TabsList>

          {/* EXECUTIVE TAB - Business Question Cards */}
          <TabsContent value="executive" className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold mb-2">Key Business Questions</h2>
              <p className="text-muted-foreground">Critical insights driving immediate action</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {executiveQuestions.map((q, index) => (
                <BusinessQuestionCard
                  key={index}
                  question={q.question}
                  answer={q.answer}
                  metric={q.metric}
                  insight={q.insight}
                  action={q.action}
                  trend={q.trend as any}
                  icon={
                    q.category === 'growth' ? <TrendingUp className="h-5 w-5" /> :
                    q.category === 'conversion' ? <Clock className="h-5 w-5" /> :
                    q.category === 'value' ? <DollarSign className="h-5 w-5" /> :
                    q.category === 'quality' ? <Mail className="h-5 w-5" /> :
                    q.category === 'channel' ? <Phone className="h-5 w-5" /> :
                    <Calendar className="h-5 w-5" />
                  }
                />
              ))}
            </div>

            {/* Quick Stats */}
            <div className="grid gap-4 md:grid-cols-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardDescription>Total Lost Leads</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{formatNumber(revenueOpp.total.leads)}</div>
                  <p className="text-xs text-muted-foreground mt-1">From Apr 2021 to Apr 2023</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardDescription>Total Opportunity</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-green-600">
                    {formatCurrency(revenueOpp.total.value)}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">@ ₹5L avg per car</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardDescription>10% Recovery Target</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-blue-600">
                    {formatCurrency(revenueOpp.total.recovery10pct)}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">Conservative estimate</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardDescription>Email Reach</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-red-600">
                    {dataQuality.email.rate.toFixed(1)}%
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">Critical gap to fix</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* GROWTH INTELLIGENCE TAB */}
          <TabsContent value="growth" className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold mb-2">Lead Growth Intelligence</h2>
              <p className="text-muted-foreground">Are we growing? What's driving growth?</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Monthly Lead Trend</CardTitle>
                  <CardDescription>
                    {growthTrend.isGrowing ? '📈' : '📉'} {Math.abs(growthTrend.growthRate).toFixed(1)}% 
                    {growthTrend.isGrowing ? ' growth' : ' decline'} in recent 3 months
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={growthTrend.trend.slice(-12)}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line 
                        type="monotone" 
                        dataKey="count" 
                        stroke="#3b82f6" 
                        strokeWidth={3}
                        name="Lost Leads"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Seasonality Pattern</CardTitle>
                  <CardDescription>Q3 is peak season - plan accordingly</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={seasonality}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="quarter" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="count" fill="#10b981">
                        {seasonality.map((entry, index) => (
                          <Cell 
                            key={`cell-${index}`} 
                            fill={entry.quarter === 'Q3' ? '#ef4444' : '#10b981'} 
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                  <div className="mt-4 grid grid-cols-4 gap-2 text-center">
                    {seasonality.map((q) => (
                      <div key={q.quarter} className="p-2 bg-muted rounded">
                        <div className="font-semibold">{q.quarter}</div>
                        <div className="text-2xl font-bold">{q.percentage.toFixed(0)}%</div>
                        <div className="text-xs text-muted-foreground">{q.count} leads</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Day of Week Pattern</CardTitle>
                <CardDescription>When do enquiries come in?</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={timingPatterns} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" />
                    <YAxis dataKey="day" type="category" width={100} />
                    <Tooltip />
                    <Bar dataKey="count" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          {/* CONVERSION INTELLIGENCE TAB */}
          <TabsContent value="conversion" className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold mb-2">Conversion Intelligence</h2>
              <p className="text-muted-foreground">How fast are we losing leads? Where's the leakage?</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Lost Lead Speed Analysis</CardTitle>
                  <CardDescription>Days from enquiry to marking as lost</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={conversionFunnel}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="segment" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="count" fill="#3b82f6">
                        {conversionFunnel.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index]} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Conversion Funnel Breakdown</CardTitle>
                  <CardDescription>Lead distribution by urgency</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {conversionFunnel.map((segment, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div 
                              className="h-3 w-3 rounded-full" 
                              style={{ backgroundColor: COLORS[index] }}
                            />
                            <span className="font-semibold">{segment.segment}</span>
                          </div>
                          <span className="text-sm font-bold">{segment.count} leads</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="h-2 rounded-full" 
                            style={{ 
                              width: `${segment.percentage}%`,
                              backgroundColor: COLORS[index]
                            }}
                          />
                        </div>
                        <p className="text-xs text-muted-foreground">{segment.insight}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* VALUE & ROI INTELLIGENCE TAB */}
          <TabsContent value="value" className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold mb-2">Value & ROI Intelligence</h2>
              <p className="text-muted-foreground">What's the opportunity worth? Expected returns?</p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              <Card className="border-2 border-red-200 bg-red-50 dark:bg-red-950">
                <CardHeader>
                  <CardDescription>5% Recovery</CardDescription>
                  <CardTitle className="text-3xl text-red-600">
                    {formatCurrency(revenueOpp.total.recovery5pct)}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm">Conservative scenario</p>
                  <p className="text-xs text-muted-foreground mt-1">55-60 cars</p>
                </CardContent>
              </Card>

              <Card className="border-2 border-blue-200 bg-blue-50 dark:bg-blue-950">
                <CardHeader>
                  <CardDescription>10% Recovery</CardDescription>
                  <CardTitle className="text-3xl text-blue-600">
                    {formatCurrency(revenueOpp.total.recovery10pct)}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm">Realistic target</p>
                  <p className="text-xs text-muted-foreground mt-1">110-115 cars</p>
                </CardContent>
              </Card>

              <Card className="border-2 border-green-200 bg-green-50 dark:bg-green-950">
                <CardHeader>
                  <CardDescription>15% Recovery</CardDescription>
                  <CardTitle className="text-3xl text-green-600">
                    {formatCurrency(revenueOpp.total.recovery15pct)}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm">Optimistic goal</p>
                  <p className="text-xs text-muted-foreground mt-1">165-170 cars</p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Revenue Opportunity by Segment</CardTitle>
                <CardDescription>Expected returns by lead temperature</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {revenueOpp.segments.map((segment, index) => (
                    <div key={index} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold">{segment.name}</h4>
                        <span className="text-sm font-bold">{segment.leads} leads</span>
                      </div>
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <div className="text-muted-foreground">Total Value</div>
                          <div className="font-bold text-lg">{formatCurrency(segment.value)}</div>
                        </div>
                        <div>
                          <div className="text-muted-foreground">Conv. Rate</div>
                          <div className="font-bold text-lg">{(segment.conversionRate * 100).toFixed(0)}%</div>
                        </div>
                        <div>
                          <div className="text-muted-foreground">Expected Revenue</div>
                          <div className="font-bold text-lg text-green-600">
                            {formatCurrency(segment.expectedRevenue)}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* DATA QUALITY INTELLIGENCE TAB */}
          <TabsContent value="quality" className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold mb-2">Data Quality Intelligence</h2>
              <p className="text-muted-foreground">Can we reach our leads? What's missing?</p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              <Card>
                <CardHeader>
                  <CardTitle className="text-6xl font-bold text-center">
                    {dataQuality.overall.completeness.toFixed(0)}%
                  </CardTitle>
                  <CardDescription className="text-center">Complete Records Score</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center">
                    <div className="text-2xl font-bold">{dataQuality.overall.complete}</div>
                    <div className="text-sm text-muted-foreground">out of {dataQuality.overall.total} leads</div>
                  </div>
                </CardContent>
              </Card>

              <Card className={dataQuality.email.rate < 30 ? 'border-2 border-red-500' : ''}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <Mail className="h-8 w-8 text-red-600" />
                    {dataQuality.email.rate < 30 && <AlertCircle className="h-6 w-6 text-red-600" />}
                  </div>
                  <CardTitle className="text-4xl font-bold text-red-600 mt-2">
                    {dataQuality.email.rate.toFixed(1)}%
                  </CardTitle>
                  <CardDescription>Email Capture Rate</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>With Email:</span>
                      <span className="font-bold">{dataQuality.email.count}</span>
                    </div>
                    <div className="flex justify-between text-sm text-red-600">
                      <span>Missing:</span>
                      <span className="font-bold">{dataQuality.email.missing}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <Phone className="h-8 w-8 text-green-600" />
                  <CardTitle className="text-4xl font-bold text-green-600 mt-2">
                    {dataQuality.phone.rate.toFixed(0)}%
                  </CardTitle>
                  <CardDescription>Phone Number Capture</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>With Phone:</span>
                      <span className="font-bold">{dataQuality.phone.count}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Missing:</span>
                      <span className="font-bold">{dataQuality.phone.missing}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Channel Reachability</CardTitle>
                <CardDescription>How can we contact our leads?</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-4">
                    <h4 className="font-semibold">Recent Leads (0-30 days)</h4>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-950 rounded">
                        <div className="flex items-center gap-2">
                          <Mail className="h-4 w-4" />
                          <span>Email</span>
                        </div>
                        <span className="font-bold">{channelReach.recent.email} leads</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-950 rounded">
                        <div className="flex items-center gap-2">
                          <Phone className="h-4 w-4" />
                          <span>SMS</span>
                        </div>
                        <span className="font-bold">{channelReach.recent.sms} leads</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-purple-50 dark:bg-purple-950 rounded">
                        <div className="flex items-center gap-2">
                          <Phone className="h-4 w-4" />
                          <span>Call</span>
                        </div>
                        <span className="font-bold">{channelReach.recent.call} leads</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold">Older Leads (30+ days)</h4>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-950 rounded">
                        <div className="flex items-center gap-2">
                          <Mail className="h-4 w-4" />
                          <span>Email</span>
                        </div>
                        <span className="font-bold">{channelReach.old.email} leads</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-950 rounded">
                        <div className="flex items-center gap-2">
                          <Phone className="h-4 w-4" />
                          <span>SMS</span>
                        </div>
                        <span className="font-bold">{channelReach.old.sms} leads</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-purple-50 dark:bg-purple-950 rounded">
                        <div className="flex items-center gap-2">
                          <Phone className="h-4 w-4" />
                          <span>Call</span>
                        </div>
                        <span className="font-bold">{channelReach.old.call} leads</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* CAMPAIGN PLAYBOOK TAB */}
          <TabsContent value="campaigns" className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold mb-2">Campaign Playbook</h2>
              <p className="text-muted-foreground">Ready-to-launch win-back campaigns with expected ROI</p>
            </div>

            <div className="grid gap-6">
              {campaigns.map((campaign) => (
                <Card 
                  key={campaign.id}
                  className={`border-2 ${
                    campaign.priority === 'Critical' ? 'border-red-500 bg-red-50 dark:bg-red-950' :
                    campaign.priority === 'High' ? 'border-orange-500 bg-orange-50 dark:bg-orange-950' :
                    'border-blue-500 bg-blue-50 dark:bg-blue-950'
                  }`}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="inline-block px-3 py-1 rounded-full bg-white dark:bg-gray-900 text-sm font-bold mb-2">
                          {campaign.priority} Priority
                        </div>
                        <CardTitle className="text-2xl">{campaign.name}</CardTitle>
                        <CardDescription className="text-base mt-1">{campaign.segment}</CardDescription>
                      </div>
                      <Target className="h-10 w-10" />
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-4 gap-4">
                      <div className="p-3 bg-white dark:bg-gray-900 rounded-lg">
                        <div className="text-sm text-muted-foreground">Reach</div>
                        <div className="text-2xl font-bold">{campaign.reach}</div>
                        <div className="text-xs text-muted-foreground">leads</div>
                      </div>
                      <div className="p-3 bg-white dark:bg-gray-900 rounded-lg">
                        <div className="text-sm text-muted-foreground">Total Value</div>
                        <div className="text-2xl font-bold">{formatCurrency(campaign.estimatedValue)}</div>
                        <div className="text-xs text-muted-foreground">@ ₹5L avg</div>
                      </div>
                      <div className="p-3 bg-white dark:bg-gray-900 rounded-lg">
                        <div className="text-sm text-muted-foreground">Conv. Rate</div>
                        <div className="text-2xl font-bold">{(campaign.expectedConversion * 100).toFixed(0)}%</div>
                        <div className="text-xs text-muted-foreground">expected</div>
                      </div>
                      <div className="p-3 bg-white dark:bg-gray-900 rounded-lg">
                        <div className="text-sm text-muted-foreground">Expected Revenue</div>
                        <div className="text-2xl font-bold text-green-600">{formatCurrency(campaign.expectedRevenue)}</div>
                        <div className="text-xs text-muted-foreground">target</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-white dark:bg-gray-900 rounded-lg">
                        <div className="font-semibold mb-2">Channels</div>
                        <div className="flex flex-wrap gap-2">
                          {campaign.channels.map(channel => (
                            <span key={channel} className="px-2 py-1 bg-muted rounded text-sm">
                              {channel}
                            </span>
                          ))}
                        </div>
                        <div className="mt-2 text-sm text-muted-foreground">
                          Timeline: {campaign.timeline}
                        </div>
                      </div>

                      <div className="p-4 bg-white dark:bg-gray-900 rounded-lg">
                        <div className="font-semibold mb-2">Strategy</div>
                        <p className="text-sm text-muted-foreground">{campaign.strategy}</p>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors">
                        Launch Campaign
                      </button>
                      <button className="px-4 py-2 border rounded-lg font-semibold hover:bg-muted transition-colors">
                        View Templates
                      </button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="bg-gradient-to-r from-purple-500 to-blue-600 text-white">
              <CardHeader>
                <CardTitle className="text-2xl">Total Campaign Potential</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-6">
                  <div>
                    <div className="text-sm opacity-90">Total Reach</div>
                    <div className="text-4xl font-bold">
                      {campaigns.reduce((sum, c) => sum + c.reach, 0)} leads
                    </div>
                  </div>
                  <div>
                    <div className="text-sm opacity-90">Total Opportunity</div>
                    <div className="text-4xl font-bold">
                      {formatCurrency(campaigns.reduce((sum, c) => sum + c.estimatedValue, 0))}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm opacity-90">Expected Revenue</div>
                    <div className="text-4xl font-bold">
                      {formatCurrency(campaigns.reduce((sum, c) => sum + c.expectedRevenue, 0))}
                    </div>
                  </div>
        </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
