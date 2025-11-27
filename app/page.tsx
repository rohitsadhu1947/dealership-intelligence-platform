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
  CheckCircle,
  ArrowRight,
  Activity,
  BarChart3,
  FileText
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

// Redesigned Business Question Card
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
  const getGradient = () => {
    if (trend === 'up' || trend === 'good') return 'from-emerald-500 to-teal-600'
    if (trend === 'down' || trend === 'bad') return 'from-rose-500 to-pink-600'
    return 'from-blue-500 to-indigo-600'
  }

  const getBgColor = () => {
    if (trend === 'up' || trend === 'good') return 'bg-emerald-50 dark:bg-emerald-950'
    if (trend === 'down' || trend === 'bad') return 'bg-rose-50 dark:bg-rose-950'
    return 'bg-blue-50 dark:bg-blue-950'
  }

  return (
    <Card className="group relative overflow-hidden hover:shadow-2xl transition-all duration-300 border-2">
      {/* Gradient Header */}
      <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${getGradient()}`} />
      
      <CardHeader className="pb-4 pt-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <CardTitle className="text-lg font-bold text-gray-900 dark:text-gray-100 leading-tight">
              {question}
            </CardTitle>
          </div>
          <div className={`rounded-xl bg-gradient-to-br ${getGradient()} p-3 shadow-lg`}>
            <div className="text-white">{icon}</div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4 pb-6">
        {/* Big Metric */}
        <div>
          <div className={`text-5xl font-black bg-gradient-to-br ${getGradient()} bg-clip-text text-transparent`}>
            {metric}
          </div>
          <p className="text-base text-gray-600 dark:text-gray-400 mt-2 font-medium">
            {answer}
          </p>
        </div>

        {/* Insight Box */}
        <div className={`${getBgColor()} rounded-xl p-4 border-2 border-gray-200 dark:border-gray-700`}>
          <p className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-1">
            💡 Key Insight
          </p>
          <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
            {insight}
          </p>
        </div>

        {/* Action Box */}
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950 dark:to-orange-950 rounded-xl p-4 border-2 border-amber-200 dark:border-amber-800">
          <div className="flex items-start gap-3">
            <div className="rounded-full bg-amber-500 p-1.5 mt-0.5">
              <Zap className="h-3.5 w-3.5 text-white" />
            </div>
            <div className="flex-1">
              <p className="text-xs font-bold text-amber-900 dark:text-amber-100 mb-1">
                ACTION REQUIRED
              </p>
              <p className="text-sm text-amber-800 dark:text-amber-200 font-medium">
                {action}
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

// Metric Card Component
interface MetricCardProps {
  title: string
  value: string
  subtitle?: string
  icon: React.ReactNode
  trend?: 'up' | 'down' | 'neutral'
  trendValue?: string
  color?: 'blue' | 'green' | 'red' | 'purple'
}

function MetricCard({ title, value, subtitle, icon, trend, trendValue, color = 'blue' }: MetricCardProps) {
  const colorClasses = {
    blue: 'from-blue-500 to-indigo-600',
    green: 'from-emerald-500 to-teal-600',
    red: 'from-rose-500 to-pink-600',
    purple: 'from-purple-500 to-indigo-600'
  }

  return (
    <Card className="relative overflow-hidden hover:shadow-xl transition-all duration-300 border-2">
      <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${colorClasses[color]}`} />
      
      <CardHeader className="pb-2 pt-5">
        <div className="flex items-center justify-between">
          <CardDescription className="text-sm font-semibold text-gray-600 dark:text-gray-400">
            {title}
          </CardDescription>
          <div className={`rounded-lg bg-gradient-to-br ${colorClasses[color]} p-2`}>
            <div className="text-white">{icon}</div>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="pb-5">
        <div className="text-4xl font-black text-gray-900 dark:text-gray-100">
          {value}
        </div>
        {subtitle && (
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1.5 font-medium">
            {subtitle}
          </p>
        )}
        {trend && trendValue && (
          <div className="flex items-center gap-1.5 mt-2">
            {trend === 'up' ? (
              <TrendingUp className="h-4 w-4 text-emerald-500" />
            ) : trend === 'down' ? (
              <TrendingDown className="h-4 w-4 text-rose-500" />
            ) : null}
            <span className={`text-sm font-bold ${
              trend === 'up' ? 'text-emerald-600' : 
              trend === 'down' ? 'text-rose-600' : 
              'text-gray-600'
            }`}>
              {trendValue}
            </span>
          </div>
        )}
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
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 dark:from-gray-950 dark:via-blue-950 dark:to-indigo-950">
      {/* Premium Header */}
      <header className="border-b-2 border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl sticky top-0 z-50 shadow-lg">
        <div className="mx-auto max-w-[1800px] px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-black bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Dealership Intelligence
              </h1>
              <p className="text-base text-gray-600 dark:text-gray-400 mt-1.5 font-medium">
                Lost Leads Analysis & Revenue Recovery Platform
              </p>
            </div>
            
            {/* Quick Stats in Header */}
            <div className="flex items-center gap-6">
              <div className="text-right">
                <div className="text-sm font-semibold text-gray-500 dark:text-gray-400">Total Lost Leads</div>
                <div className="text-3xl font-black text-gray-900 dark:text-gray-100">1,109</div>
              </div>
              <div className="h-14 w-px bg-gradient-to-b from-transparent via-gray-300 to-transparent" />
              <div className="text-right">
                <div className="text-sm font-semibold text-gray-500 dark:text-gray-400">Revenue Opportunity</div>
                <div className="text-3xl font-black bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  ₹55.5Cr
                </div>
              </div>
              <div className="h-14 w-px bg-gradient-to-b from-transparent via-gray-300 to-transparent" />
              <div className="text-right">
                <div className="text-sm font-semibold text-gray-500 dark:text-gray-400">10% Recovery Target</div>
                <div className="text-3xl font-black bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  ₹5.5Cr
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1800px] px-8 py-10">
        <Tabs defaultValue="executive" className="space-y-8">
          {/* Beautiful Tab Navigation */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-2 shadow-xl border-2 border-gray-200 dark:border-gray-800">
            <TabsList className="grid w-full grid-cols-6 gap-2 bg-transparent p-0">
              <TabsTrigger 
                value="executive"
                className="data-[state=active]:bg-gradient-to-br data-[state=active]:from-blue-500 data-[state=active]:to-indigo-600 data-[state=active]:text-white data-[state=active]:shadow-lg rounded-xl py-3 font-bold transition-all duration-200"
              >
                📊 Executive
              </TabsTrigger>
              <TabsTrigger 
                value="growth"
                className="data-[state=active]:bg-gradient-to-br data-[state=active]:from-emerald-500 data-[state=active]:to-teal-600 data-[state=active]:text-white data-[state=active]:shadow-lg rounded-xl py-3 font-bold transition-all duration-200"
              >
                📈 Growth
              </TabsTrigger>
              <TabsTrigger 
                value="conversion"
                className="data-[state=active]:bg-gradient-to-br data-[state=active]:from-orange-500 data-[state=active]:to-red-600 data-[state=active]:text-white data-[state=active]:shadow-lg rounded-xl py-3 font-bold transition-all duration-200"
              >
                ⚡ Conversion
              </TabsTrigger>
              <TabsTrigger 
                value="value"
                className="data-[state=active]:bg-gradient-to-br data-[state=active]:from-purple-500 data-[state=active]:to-pink-600 data-[state=active]:text-white data-[state=active]:shadow-lg rounded-xl py-3 font-bold transition-all duration-200"
              >
                💰 Value & ROI
              </TabsTrigger>
              <TabsTrigger 
                value="quality"
                className="data-[state=active]:bg-gradient-to-br data-[state=active]:from-amber-500 data-[state=active]:to-orange-600 data-[state=active]:text-white data-[state=active]:shadow-lg rounded-xl py-3 font-bold transition-all duration-200"
              >
                🎯 Data Quality
              </TabsTrigger>
              <TabsTrigger 
                value="campaigns"
                className="data-[state=active]:bg-gradient-to-br data-[state=active]:from-rose-500 data-[state=active]:to-pink-600 data-[state=active]:text-white data-[state=active]:shadow-lg rounded-xl py-3 font-bold transition-all duration-200"
              >
                🚀 Campaigns
              </TabsTrigger>
            </TabsList>
          </div>

          {/* EXECUTIVE TAB */}
          <TabsContent value="executive" className="space-y-8 mt-8">
            {/* Section Header */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-white shadow-2xl">
              <h2 className="text-3xl font-black mb-3">Key Business Questions</h2>
              <p className="text-lg text-blue-100 font-medium">
                Critical insights that require immediate executive attention
              </p>
            </div>

            {/* Question Cards Grid */}
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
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
                    q.category === 'growth' ? <TrendingUp className="h-6 w-6" /> :
                    q.category === 'conversion' ? <Clock className="h-6 w-6" /> :
                    q.category === 'value' ? <DollarSign className="h-6 w-6" /> :
                    q.category === 'quality' ? <Mail className="h-6 w-6" /> :
                    q.category === 'channel' ? <Phone className="h-6 w-6" /> :
                    <Calendar className="h-6 w-6" />
                  }
                />
              ))}
            </div>

            {/* Summary Metrics */}
            <div className="grid gap-6 md:grid-cols-4">
              <MetricCard
                title="Total Lost Leads"
                value={formatNumber(revenueOpp.total.leads)}
                subtitle="Apr 2021 - Apr 2023"
                icon={<Users className="h-5 w-5" />}
                color="blue"
              />
              <MetricCard
                title="Total Opportunity"
                value={formatCurrency(revenueOpp.total.value)}
                subtitle="@ ₹5L avg per car"
                icon={<DollarSign className="h-5 w-5" />}
                color="green"
              />
              <MetricCard
                title="10% Recovery Target"
                value={formatCurrency(revenueOpp.total.recovery10pct)}
                subtitle="Conservative estimate"
                icon={<Target className="h-5 w-5" />}
                color="purple"
              />
              <MetricCard
                title="Email Reach"
                value={`${dataQuality.email.rate.toFixed(1)}%`}
                subtitle="Critical gap to fix"
                icon={<Mail className="h-5 w-5" />}
                color="red"
              />
            </div>
          </TabsContent>

          {/* GROWTH INTELLIGENCE TAB */}
          <TabsContent value="growth" className="space-y-8 mt-8">
            <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl p-8 text-white shadow-2xl">
              <h2 className="text-3xl font-black mb-3">Lead Growth Intelligence</h2>
              <p className="text-lg text-emerald-100 font-medium">
                Are we growing? What's driving the trend?
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
              <Card className="border-2 shadow-xl">
                <CardHeader className="pb-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-2xl font-bold">Monthly Lead Trend</CardTitle>
                      <CardDescription className="text-base mt-2">
                        {growthTrend.isGrowing ? '📈 Growing' : '📉 Declining'} {Math.abs(growthTrend.growthRate).toFixed(1)}% in recent 3 months
                      </CardDescription>
                    </div>
                    <Activity className="h-10 w-10 text-emerald-500" />
                  </div>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={350}>
                    <LineChart data={growthTrend.trend.slice(-12)}>
                      <defs>
                        <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis dataKey="month" stroke="#6b7280" style={{ fontSize: '12px', fontWeight: 600 }} />
                      <YAxis stroke="#6b7280" style={{ fontSize: '12px', fontWeight: 600 }} />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'white', 
                          border: '2px solid #10b981',
                          borderRadius: '12px',
                          padding: '12px',
                          fontWeight: 600
                        }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="count" 
                        stroke="#10b981" 
                        strokeWidth={4}
                        dot={{ fill: '#10b981', strokeWidth: 2, r: 6 }}
                        activeDot={{ r: 8 }}
                        name="Lost Leads"
                        fill="url(#colorLeads)"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="border-2 shadow-xl">
                <CardHeader className="pb-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-2xl font-bold">Seasonality Pattern</CardTitle>
                      <CardDescription className="text-base mt-2">
                        Q3 is peak season - plan accordingly
                      </CardDescription>
                    </div>
                    <BarChart3 className="h-10 w-10 text-blue-500" />
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={seasonality}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis dataKey="quarter" stroke="#6b7280" style={{ fontSize: '12px', fontWeight: 600 }} />
                      <YAxis stroke="#6b7280" style={{ fontSize: '12px', fontWeight: 600 }} />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'white', 
                          border: '2px solid #3b82f6',
                          borderRadius: '12px',
                          padding: '12px',
                          fontWeight: 600
                        }}
                      />
                      <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                        {seasonality.map((entry, index) => (
                          <Cell 
                            key={`cell-${index}`} 
                            fill={entry.quarter === 'Q3' ? '#ef4444' : '#10b981'} 
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                  
                  <div className="grid grid-cols-4 gap-3">
                    {seasonality.map((q) => (
                      <div 
                        key={q.quarter} 
                        className={`p-4 rounded-xl text-center ${
                          q.quarter === 'Q3' 
                            ? 'bg-gradient-to-br from-red-500 to-pink-600 text-white shadow-lg'
                            : 'bg-gray-100 dark:bg-gray-800'
                        }`}
                      >
                        <div className="text-sm font-bold opacity-90">{q.quarter}</div>
                        <div className="text-3xl font-black mt-1">{q.percentage.toFixed(0)}%</div>
                        <div className="text-xs mt-1 opacity-75">{q.count} leads</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="border-2 shadow-xl">
              <CardHeader>
                <CardTitle className="text-2xl font-bold">Day of Week Pattern</CardTitle>
                <CardDescription className="text-base">
                  Tuesday-Friday accounts for 69% of all enquiries
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={timingPatterns} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis type="number" stroke="#6b7280" style={{ fontSize: '12px', fontWeight: 600 }} />
                    <YAxis dataKey="day" type="category" width={120} stroke="#6b7280" style={{ fontSize: '14px', fontWeight: 600 }} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'white', 
                        border: '2px solid #3b82f6',
                        borderRadius: '12px',
                        padding: '12px',
                        fontWeight: 600
                      }}
                    />
                    <Bar dataKey="count" fill="#3b82f6" radius={[0, 8, 8, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          {/* CONVERSION TAB */}
          <TabsContent value="conversion" className="space-y-8 mt-8">
            <div className="bg-gradient-to-r from-orange-600 to-red-600 rounded-2xl p-8 text-white shadow-2xl">
              <h2 className="text-3xl font-black mb-3">Conversion Intelligence</h2>
              <p className="text-lg text-orange-100 font-medium">
                How fast are we losing leads? Where's the critical leakage?
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
              <Card className="border-2 shadow-xl">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold">Lost Lead Speed Analysis</CardTitle>
                  <CardDescription className="text-base">
                    Days from enquiry to marking as lost
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={350}>
                    <BarChart data={conversionFunnel}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis dataKey="segment" stroke="#6b7280" style={{ fontSize: '11px', fontWeight: 600 }} />
                      <YAxis stroke="#6b7280" style={{ fontSize: '12px', fontWeight: 600 }} />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'white', 
                          border: '2px solid #f59e0b',
                          borderRadius: '12px',
                          padding: '12px',
                          fontWeight: 600
                        }}
                      />
                      <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                        {conversionFunnel.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index]} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="border-2 shadow-xl">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold">Conversion Funnel Breakdown</CardTitle>
                  <CardDescription className="text-base">
                    Lead distribution by urgency level
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-5">
                    {conversionFunnel.map((segment, index) => (
                      <div key={index} className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div 
                              className="h-4 w-4 rounded-full shadow-lg" 
                              style={{ backgroundColor: COLORS[index] }}
                            />
                            <span className="font-bold text-base">{segment.segment}</span>
                          </div>
                          <span className="text-lg font-black">{segment.count} leads</span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden shadow-inner">
                          <div 
                            className="h-3 rounded-full shadow-lg transition-all duration-500" 
                            style={{ 
                              width: `${segment.percentage}%`,
                              backgroundColor: COLORS[index]
                            }}
                          />
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400 font-medium pl-7">
                          {segment.insight}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* VALUE & ROI TAB */}
          <TabsContent value="value" className="space-y-8 mt-8">
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8 text-white shadow-2xl">
              <h2 className="text-3xl font-black mb-3">Value & ROI Intelligence</h2>
              <p className="text-lg text-purple-100 font-medium">
                What's the opportunity worth? What are the expected returns?
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              <Card className="border-4 border-rose-300 bg-gradient-to-br from-rose-50 to-pink-50 dark:from-rose-950 dark:to-pink-950 shadow-2xl hover:shadow-3xl transition-shadow">
                <CardHeader className="pb-4">
                  <CardDescription className="text-sm font-bold text-rose-600">Conservative Scenario</CardDescription>
                  <CardTitle className="text-5xl font-black bg-gradient-to-br from-rose-600 to-pink-600 bg-clip-text text-transparent mt-2">
                    {formatCurrency(revenueOpp.total.recovery5pct)}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-lg font-bold text-gray-700 dark:text-gray-300">5% Recovery</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 font-medium">55-60 cars</p>
                </CardContent>
              </Card>

              <Card className="border-4 border-blue-300 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-950 shadow-2xl hover:shadow-3xl transition-shadow">
                <CardHeader className="pb-4">
                  <CardDescription className="text-sm font-bold text-blue-600">Realistic Target</CardDescription>
                  <CardTitle className="text-5xl font-black bg-gradient-to-br from-blue-600 to-indigo-600 bg-clip-text text-transparent mt-2">
                    {formatCurrency(revenueOpp.total.recovery10pct)}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-lg font-bold text-gray-700 dark:text-gray-300">10% Recovery</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 font-medium">110-115 cars</p>
                </CardContent>
              </Card>

              <Card className="border-4 border-emerald-300 bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950 dark:to-teal-950 shadow-2xl hover:shadow-3xl transition-shadow">
                <CardHeader className="pb-4">
                  <CardDescription className="text-sm font-bold text-emerald-600">Optimistic Goal</CardDescription>
                  <CardTitle className="text-5xl font-black bg-gradient-to-br from-emerald-600 to-teal-600 bg-clip-text text-transparent mt-2">
                    {formatCurrency(revenueOpp.total.recovery15pct)}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-lg font-bold text-gray-700 dark:text-gray-300">15% Recovery</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 font-medium">165-170 cars</p>
                </CardContent>
              </Card>
            </div>

            <Card className="border-2 shadow-xl">
              <CardHeader>
                <CardTitle className="text-2xl font-bold">Revenue Opportunity by Segment</CardTitle>
                <CardDescription className="text-base">
                  Expected conversion rates and returns by lead temperature
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-5">
                  {revenueOpp.segments.map((segment, index) => (
                    <div key={index} className="p-6 border-2 rounded-2xl bg-gradient-to-br from-white to-gray-50 dark:from-gray-900 dark:to-gray-800 shadow-lg hover:shadow-xl transition-all">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="font-bold text-lg">{segment.name}</h4>
                        <span className="text-base font-black bg-gray-100 dark:bg-gray-800 px-4 py-2 rounded-lg">
                          {segment.leads} leads
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-6">
                        <div>
                          <div className="text-sm text-gray-600 dark:text-gray-400 font-semibold">Total Value</div>
                          <div className="font-black text-2xl mt-1">{formatCurrency(segment.value)}</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-600 dark:text-gray-400 font-semibold">Conv. Rate</div>
                          <div className="font-black text-2xl mt-1 text-blue-600">{(segment.conversionRate * 100).toFixed(0)}%</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-600 dark:text-gray-400 font-semibold">Expected Revenue</div>
                          <div className="font-black text-2xl mt-1 text-emerald-600">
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

          {/* DATA QUALITY TAB */}
          <TabsContent value="quality" className="space-y-8 mt-8">
            <div className="bg-gradient-to-r from-amber-600 to-orange-600 rounded-2xl p-8 text-white shadow-2xl">
              <h2 className="text-3xl font-black mb-3">Data Quality Intelligence</h2>
              <p className="text-lg text-amber-100 font-medium">
                Can we reach our leads? What's missing from our data?
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              <Card className="border-2 shadow-xl">
                <CardHeader className="text-center pb-4">
                  <div className="mx-auto w-32 h-32 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-2xl mb-4">
                    <span className="text-5xl font-black text-white">
                      {dataQuality.overall.completeness.toFixed(0)}%
                    </span>
                  </div>
                  <CardTitle className="text-xl font-bold">Complete Records Score</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="text-3xl font-black">{dataQuality.overall.complete}</div>
                  <div className="text-base text-gray-600 dark:text-gray-400 font-medium">
                    out of {dataQuality.overall.total} leads
                  </div>
                </CardContent>
              </Card>

              <Card className={`border-4 ${dataQuality.email.rate < 30 ? 'border-red-500 shadow-2xl shadow-red-500/20' : 'border-2'}`}>
                <CardHeader>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-red-500 to-pink-600 flex items-center justify-center shadow-xl">
                      <Mail className="h-8 w-8 text-white" />
                    </div>
                    {dataQuality.email.rate < 30 && (
                      <div className="animate-pulse">
                        <AlertCircle className="h-8 w-8 text-red-600" />
                      </div>
                    )}
                  </div>
                  <CardTitle className="text-6xl font-black text-red-600">
                    {dataQuality.email.rate.toFixed(1)}%
                  </CardTitle>
                  <CardDescription className="text-base font-bold mt-2">Email Capture Rate</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between p-3 bg-green-50 dark:bg-green-950 rounded-xl">
                    <span className="font-semibold">With Email:</span>
                    <span className="font-black">{dataQuality.email.count}</span>
                  </div>
                  <div className="flex justify-between p-3 bg-red-50 dark:bg-red-950 rounded-xl">
                    <span className="font-semibold text-red-700 dark:text-red-400">Missing:</span>
                    <span className="font-black text-red-700 dark:text-red-400">{dataQuality.email.missing}</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 shadow-xl">
                <CardHeader>
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-xl mb-4">
                    <Phone className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-6xl font-black text-emerald-600">
                    {dataQuality.phone.rate.toFixed(0)}%
                  </CardTitle>
                  <CardDescription className="text-base font-bold mt-2">Phone Number Capture</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between p-3 bg-green-50 dark:bg-green-950 rounded-xl">
                    <span className="font-semibold">With Phone:</span>
                    <span className="font-black">{dataQuality.phone.count}</span>
                  </div>
                  <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-900 rounded-xl">
                    <span className="font-semibold">Missing:</span>
                    <span className="font-black">{dataQuality.phone.missing}</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="border-2 shadow-xl">
              <CardHeader>
                <CardTitle className="text-2xl font-bold">Channel Reachability Matrix</CardTitle>
                <CardDescription className="text-base">
                  How can we contact leads across different channels?
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-8 md:grid-cols-2">
                  <div className="space-y-4">
                    <h4 className="font-bold text-xl mb-4 flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                      Recent Leads (0-30 days)
                    </h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-4 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950 dark:to-emerald-950 rounded-xl border-2 border-green-200 dark:border-green-800">
                        <div className="flex items-center gap-3">
                          <Mail className="h-5 w-5 text-green-600" />
                          <span className="font-bold">Email</span>
                        </div>
                        <span className="font-black text-xl">{channelReach.recent.email}</span>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-950 rounded-xl border-2 border-blue-200 dark:border-blue-800">
                        <div className="flex items-center gap-3">
                          <Phone className="h-5 w-5 text-blue-600" />
                          <span className="font-bold">SMS/WhatsApp</span>
                        </div>
                        <span className="font-black text-xl">{channelReach.recent.sms}</span>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950 dark:to-pink-950 rounded-xl border-2 border-purple-200 dark:border-purple-800">
                        <div className="flex items-center gap-3">
                          <Phone className="h-5 w-5 text-purple-600" />
                          <span className="font-bold">Call</span>
                        </div>
                        <span className="font-black text-xl">{channelReach.recent.call}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-bold text-xl mb-4 flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-gray-400" />
                      Older Leads (30+ days)
                    </h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-4 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950 dark:to-emerald-950 rounded-xl border-2 border-green-200 dark:border-green-800 opacity-75">
                        <div className="flex items-center gap-3">
                          <Mail className="h-5 w-5 text-green-600" />
                          <span className="font-bold">Email</span>
                        </div>
                        <span className="font-black text-xl">{channelReach.old.email}</span>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-950 rounded-xl border-2 border-blue-200 dark:border-blue-800 opacity-75">
                        <div className="flex items-center gap-3">
                          <Phone className="h-5 w-5 text-blue-600" />
                          <span className="font-bold">SMS/WhatsApp</span>
                        </div>
                        <span className="font-black text-xl">{channelReach.old.sms}</span>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950 dark:to-pink-950 rounded-xl border-2 border-purple-200 dark:border-purple-800 opacity-75">
                        <div className="flex items-center gap-3">
                          <Phone className="h-5 w-5 text-purple-600" />
                          <span className="font-bold">Call</span>
                        </div>
                        <span className="font-black text-xl">{channelReach.old.call}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* CAMPAIGN PLAYBOOK TAB */}
          <TabsContent value="campaigns" className="space-y-8 mt-8">
            <div className="bg-gradient-to-r from-rose-600 to-pink-600 rounded-2xl p-8 text-white shadow-2xl">
              <h2 className="text-3xl font-black mb-3">Campaign Playbook</h2>
              <p className="text-lg text-rose-100 font-medium">
                Ready-to-launch win-back campaigns with detailed ROI projections
              </p>
            </div>

            <div className="grid gap-8">
              {campaigns.map((campaign) => {
                const gradients = {
                  'Critical': 'from-red-500 to-rose-600',
                  'High': 'from-orange-500 to-amber-600',
                  'Medium': 'from-blue-500 to-indigo-600'
                }
                const bgColors = {
                  'Critical': 'from-red-50 to-rose-50 dark:from-red-950 dark:to-rose-950 border-red-300',
                  'High': 'from-orange-50 to-amber-50 dark:from-orange-950 dark:to-amber-950 border-orange-300',
                  'Medium': 'from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-950 border-blue-300'
                }
                
                return (
                  <Card 
                    key={campaign.id}
                    className={`border-4 bg-gradient-to-br ${bgColors[campaign.priority as keyof typeof bgColors]} shadow-2xl hover:shadow-3xl transition-all`}
                  >
                    <CardHeader className="pb-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className={`inline-block px-4 py-2 rounded-xl bg-gradient-to-r ${gradients[campaign.priority as keyof typeof gradients]} text-white text-sm font-black mb-4 shadow-lg`}>
                            {campaign.priority} Priority
                          </div>
                          <CardTitle className="text-3xl font-black">{campaign.name}</CardTitle>
                          <CardDescription className="text-lg mt-2 font-medium">{campaign.segment}</CardDescription>
                        </div>
                        <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${gradients[campaign.priority as keyof typeof gradients]} flex items-center justify-center shadow-xl`}>
                          <Target className="h-8 w-8 text-white" />
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="grid grid-cols-4 gap-4">
                        <div className="p-5 bg-white dark:bg-gray-900 rounded-2xl shadow-lg">
                          <div className="text-sm text-gray-600 dark:text-gray-400 font-semibold">Reach</div>
                          <div className="text-4xl font-black mt-1">{campaign.reach}</div>
                          <div className="text-xs text-gray-500 mt-1">leads</div>
                        </div>
                        <div className="p-5 bg-white dark:bg-gray-900 rounded-2xl shadow-lg">
                          <div className="text-sm text-gray-600 dark:text-gray-400 font-semibold">Total Value</div>
                          <div className="text-4xl font-black mt-1">{formatCurrency(campaign.estimatedValue)}</div>
                          <div className="text-xs text-gray-500 mt-1">@ ₹5L avg</div>
                        </div>
                        <div className="p-5 bg-white dark:bg-gray-900 rounded-2xl shadow-lg">
                          <div className="text-sm text-gray-600 dark:text-gray-400 font-semibold">Conv. Rate</div>
                          <div className="text-4xl font-black text-blue-600 mt-1">{(campaign.expectedConversion * 100).toFixed(0)}%</div>
                          <div className="text-xs text-gray-500 mt-1">expected</div>
                        </div>
                        <div className="p-5 bg-white dark:bg-gray-900 rounded-2xl shadow-lg border-2 border-emerald-300">
                          <div className="text-sm text-emerald-600 font-semibold">Revenue Target</div>
                          <div className="text-4xl font-black text-emerald-600 mt-1">{formatCurrency(campaign.expectedRevenue)}</div>
                          <div className="text-xs text-emerald-600 mt-1">potential</div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-6">
                        <div className="p-6 bg-white dark:bg-gray-900 rounded-2xl shadow-lg">
                          <div className="font-bold text-lg mb-3 flex items-center gap-2">
                            <Phone className="h-5 w-5 text-blue-600" />
                            Channels
                          </div>
                          <div className="flex flex-wrap gap-2 mb-4">
                            {campaign.channels.map(channel => (
                              <span key={channel} className="px-4 py-2 bg-gradient-to-r from-blue-100 to-indigo-100 dark:from-blue-900 dark:to-indigo-900 rounded-lg text-sm font-bold border-2 border-blue-200 dark:border-blue-800">
                                {channel}
                              </span>
                            ))}
                          </div>
                          <div className="flex items-center gap-2 text-sm font-semibold text-gray-600 dark:text-gray-400">
                            <Clock className="h-4 w-4" />
                            Timeline: <span className="text-gray-900 dark:text-gray-100">{campaign.timeline}</span>
                          </div>
                        </div>

                        <div className="p-6 bg-white dark:bg-gray-900 rounded-2xl shadow-lg">
                          <div className="font-bold text-lg mb-3 flex items-center gap-2">
                            <Zap className="h-5 w-5 text-amber-600" />
                            Strategy
                          </div>
                          <p className="text-base font-medium text-gray-700 dark:text-gray-300">{campaign.strategy}</p>
                        </div>
                      </div>

                      <div className="flex gap-4">
                        <button className="flex-1 px-6 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-xl font-black text-lg hover:shadow-2xl hover:scale-105 transition-all flex items-center justify-center gap-2">
                          <Zap className="h-5 w-5" />
                          Launch Campaign
                        </button>
                        <button className="px-6 py-4 border-2 border-gray-300 dark:border-gray-700 rounded-xl font-bold hover:bg-gray-100 dark:hover:bg-gray-800 transition-all flex items-center gap-2">
                          <FileText className="h-5 w-5" />
                          View Templates
                        </button>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            <Card className="border-4 border-purple-300 bg-gradient-to-br from-purple-600 via-pink-600 to-rose-600 text-white shadow-2xl">
              <CardHeader>
                <CardTitle className="text-3xl font-black">Total Campaign Potential</CardTitle>
                <CardDescription className="text-purple-100 text-lg">
                  Combined opportunity across all campaigns
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-8">
                  <div className="p-6 bg-white/10 backdrop-blur-sm rounded-2xl">
                    <div className="text-sm opacity-90 font-semibold mb-2">Total Reach</div>
                    <div className="text-5xl font-black">
                      {campaigns.reduce((sum, c) => sum + c.reach, 0)} leads
                    </div>
                  </div>
                  <div className="p-6 bg-white/10 backdrop-blur-sm rounded-2xl">
                    <div className="text-sm opacity-90 font-semibold mb-2">Total Opportunity</div>
                    <div className="text-5xl font-black">
                      {formatCurrency(campaigns.reduce((sum, c) => sum + c.estimatedValue, 0))}
                    </div>
                  </div>
                  <div className="p-6 bg-white/10 backdrop-blur-sm rounded-2xl border-2 border-white/30">
                    <div className="text-sm opacity-90 font-semibold mb-2">Expected Revenue</div>
                    <div className="text-5xl font-black">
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
