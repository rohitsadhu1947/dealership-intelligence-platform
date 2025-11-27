# 🚗 Dealership & Insurance Analytics Platform

## Overview

A powerful analytics dashboard built for India's largest car dealerships and insurance brokerages to unlock the value of their **lost leads data**. This platform transforms overlooked data into actionable insights and revenue opportunities.

## 🎯 The Problem

Despite having premium brand showrooms across India and a massive client base, most dealerships sit on a **data treasure trove** without extracting value:

- **1,109+ lost leads** representing ₹55Cr+ in potential revenue
- Average **47 days** to mark a lead as lost - plenty of time for competitors to capture them
- Only **16%** email capture rate - limiting digital marketing opportunities
- No systematic win-back campaigns or lead recovery strategies

## 💡 The Solution

This platform provides:

### 1. **Executive Dashboard**
- Real-time KPIs: Total lost leads, potential revenue, conversion metrics
- Monthly trend analysis to identify seasonal patterns
- Lead segmentation by time-to-lost (Hot, Warm, Cold, Frozen)
- Email capture rate tracking

### 2. **Actionable Insights**
Automated analysis that identifies:
- Critical data quality issues (low email capture)
- Follow-up timing optimization opportunities
- High-value untapped revenue pools
- Fast-moving leads being lost to competitors

### 3. **Win-Back Campaign Engine**
Prioritized opportunities with:
- **High Priority**: Recent leads (0-30 days) - ₹27.5Cr potential
- **Medium Priority**: Warm leads (31-60 days) - ₹16Cr potential  
- **Low Priority**: Cold leads (60+ days) - ₹11.5Cr potential
- Specific action plans for each segment

### 4. **Temporal Analysis**
- Yearly and quarterly breakdowns
- Monthly lost lead trends
- Email capture rate over time
- Velocity metrics (MoM changes)

### 5. **Detailed Segmentation**
Deep dive into each segment with:
- Count and percentage of total
- Average days to lost
- Estimated value
- Recommended strategies

## 🏗️ Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **UI Components**: Radix UI
- **Data Processing**: Python (pandas, xlsxreader)

## 📊 Key Features

### Data Processing
- Automated Excel to JSON conversion
- Date parsing and temporal analysis
- Lead segmentation by time periods
- Email capture rate calculation

### Analytics Engine
- Lead velocity metrics
- Monthly, quarterly, yearly trends
- Segment-based analysis
- Win-back opportunity scoring

### Beautiful UI/UX
- Modern gradient design
- Responsive layouts
- Interactive charts and visualizations
- Color-coded priority indicators
- Actionable insight cards

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or pnpm
- Python 3.8+ (for data processing)

### Installation

```bash
# Clone the repository
cd dealership-analytics

# Install dependencies
npm install

# Process your Excel data (place Excel files in project root)
python3 process_data.py

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

### Data Format

Place your Excel files in the project root with the following columns:
- **Enquiry Number**: Unique identifier
- **Enquiry Date**: Date of initial enquiry
- **Name**: Customer name
- **Phone Number**: Contact number
- **E-mail ID**: Email (if captured)
- **Lost Date**: Date marked as lost

## 📈 Business Impact

### Immediate Opportunities
1. **₹5.5Cr+ Quick Wins**: 10% conversion on high-priority segments
2. **3x Email Capture**: Improve from 16% to 50%+ with form changes
3. **50% Faster Follow-up**: Reduce avg days from 47 to 24

### Long-term Value
- Systematic lead recovery process
- Data-driven sales optimization  
- Competitive intelligence from lost patterns
- Customer lifecycle understanding

## 🎨 Design Philosophy

Inspired by modern MIS dashboards with focus on:
- **Clarity**: Information hierarchy that guides decision-making
- **Actionability**: Every insight comes with recommended actions
- **Beauty**: Gradients, cards, and visual polish that makes data engaging
- **Performance**: Fast load times, optimized builds

## 📁 Project Structure

```
dealership-analytics/
├── app/
│   ├── page.tsx           # Main dashboard
│   ├── layout.tsx         # App layout
│   └── globals.css        # Global styles
├── components/
│   └── ui/                # Reusable UI components
│       ├── card.tsx
│       ├── button.tsx
│       └── tabs.tsx
├── lib/
│   ├── analytics.ts       # Analytics engine
│   ├── types.ts           # TypeScript types
│   ├── utils.ts           # Utility functions
│   └── leads-data.json    # Processed data
└── public/                # Static assets
```

## 🔮 Future Enhancements

- [ ] Real-time data sync from CRM
- [ ] Automated campaign launch integration
- [ ] SMS/WhatsApp campaign templates
- [ ] A/B testing for win-back strategies
- [ ] Predictive lead scoring with ML
- [ ] Multi-location comparison views
- [ ] Sales rep performance tracking
- [ ] Integration with marketing automation tools

## 🤝 Contributing

This project was built as a proof-of-concept for demonstrating the value hidden in lost leads data. For production use:

1. Connect to your actual CRM/database
2. Add authentication and authorization
3. Implement real campaign launch capabilities
4. Add more granular filtering and drill-downs
5. Create scheduled report generation

## 📝 License

This project is proprietary and built for demonstration purposes.

## 🙏 Acknowledgments

- UI/UX inspiration from modern MIS dashboards
- Data visualization patterns from leading analytics platforms
- Component design from shadcn/ui

## 📧 Contact

For questions about implementing this for your dealership:
- Focus on quick wins: Email capture and hot lead follow-up
- Start with one high-priority segment
- Measure everything: Track conversions from win-back campaigns
- Iterate based on data

---

**Remember**: Every lost lead is a customer who showed interest. Even a 5-10% recovery rate can add crores to your top line! 🎯
