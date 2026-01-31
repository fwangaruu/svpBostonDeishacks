/**
 * Nonprofit Executive Dashboard — Config
 * Replace this object or load your own JSON to power the dashboard for any org.
 * Schema: { organization: { name, mission, meta }, categories: { [id]: { label, period, kpis, insights, ...chartData } } }
 * Category ids: donations | expenses | programs | cashflow | engagement (omit any you don't have).
 * Chart data keys per category (all optional): see README.
 */
window.DashboardConfig = {
  organization: {
    name: "SVP Boston",
    mission: "XXX",
    meta: [
      "Budget: $1.85M",
      "X FT staff · X Industry Leaders · ~150 volunteers",
      "Greater Boston",
    ],
  },
  categories: {
    donations: {
      label: "Donations",
      period: "Last 12 months",
      kpis: [
        { label: "Total donations:", value: " $1,245,000", raw: 1245000 },
        { label: "YoY growth:", value: " 8%", raw: 0.08, format: "percent", positive: true },
        // { label: "QoQ growth", value: "-11%", raw: -0.11, format: "percent", positive: false },
        { label: "Avg donation:", value: " $92", raw: 92 },
        // { label: "Median donation", value: "$45", raw: 45 },
        { label: "Recurring donors:", value: " 21%", raw: 0.21, format: "percent" },
        { label: "Donor retention:", value: " 56%", raw: 0.56, format: "percent" },
        { label: "New donors:", value: " 480", raw: 480 },
        // { label: "Top 5 concentration", value: "39%", raw: 0.39, format: "percent" },
      ],
      fundingMix: { grant: 47, individual: 41, corporate: 12 },
      // growthRates: { labels: ["YoY growth", "QoQ growth"], values: [8, -11] },
      insights: {
        summary: "Donations totaled $1.245M over the last 12 months, up 8% year-over-year but down 11% quarter-over-quarter.",
        key_risk: "Revenue shortfall relative to budget combined with negative quarterly trend and high donor concentration.",
        recommended_action: "Launch a focused campaign to convert one-time donors to monthly giving.",
        impact_estimate: "Raising recurring donor share from 21% to ~25% could add an estimated $40K–60K in predictable annual revenue.",
        confidence_level: "high",
      },
    },
    expenses: {
      label: "Expenses",
      period: "Last 12 months",
      kpis: [
        { label: "Total expenses", value: "$1,732,000", raw: 1732000 },
        { label: "YoY growth", value: "14%", raw: 0.14, format: "percent", positive: false },
        { label: "Program share", value: "68%", raw: 0.68, format: "percent" },
        { label: "Admin share", value: "19%", raw: 0.19, format: "percent" },
        { label: "Fundraising share", value: "13%", raw: 0.13, format: "percent" },
        { label: "Cost per beneficiary", value: "$2,140", raw: 2140 },
        { label: "Fixed costs", value: "62%", raw: 0.62, format: "percent" },
        { label: "Top 3 vendor concentration", value: "44%", raw: 0.44, format: "percent" },
      ],
      allocation: { program: 68, admin: 19, fundraising: 13 },
      categories: [
        { name: "Staff salaries & benefits", value: 812000 },
        { name: "Program materials", value: 276000 },
        { name: "Facility & utilities", value: 198000 },
        { name: "Technology & software", value: 96000 },
        { name: "Marketing & outreach", value: 74000 },
      ],
      insights: {
        summary: "Total expenses were $1.732M, up 14% year-over-year. Program 68%, administrative 19%, fundraising 13%.",
        key_risk: "Expenses exceed donations; 62% fixed-cost base limits ability to reduce spending quickly.",
        recommended_action: "Build a 12-month cash flow and expense plan and pre-identify 3–5 specific cuts to trigger if renewals slip.",
        impact_estimate: "A 5–8% reduction in discretionary spending could extend runway by ~0.5–1 month.",
        confidence_level: "high",
      },
    },
    programs: {
      label: "Programs & Impact",
      period: "Academic Year 2023–2024",
      kpis: [
        { label: "Students served", value: "810", raw: 810 },
        { label: "YoY participant growth", value: "19%", raw: 0.19, format: "percent", positive: true },
        { label: "Completion rate", value: "84%", raw: 0.84, format: "percent" },
        { label: "Cost per student", value: "$2,138", raw: 2138 },
        { label: "Utilization rate", value: "87%", raw: 0.87, format: "percent" },
        { label: "Waitlist", value: "140", raw: 140 },
        { label: "College applications", value: "520", raw: 520 },
        { label: "College acceptance rate", value: "64%", raw: 0.64, format: "percent" },
      ],
      outcomes: [
        { name: "Improved academic performance", value: 71 },
        { name: "On track for graduation", value: 78 },
        { name: "College acceptance rate", value: 64 },
      ],
      utilization: [
        { name: "High School College Readiness", value: 95 },
        { name: "After-School Tutoring", value: 88 },
        { name: "Middle School Summer Enrichment", value: 72 },
      ],
      insights: {
        summary: "810 students served, 84% completion, 71% improved performance, 64% college acceptance. Waitlist 140.",
        key_risk: "Demand exceeds capacity while in structural deficit; expanding without revenue worsens cash position.",
        recommended_action: "Pilot a lower-cost version of underutilized programming to serve 30–50 from waitlist.",
        impact_estimate: "Serving 30–50 more students at reduced unit cost could improve utilization and reduce waitlist.",
        confidence_level: "medium-high",
      },
    },
    cashflow: {
      label: "Cash Flow & Runway",
      period: "Last 6 months",
      kpis: [
        { label: "Avg monthly inflow", value: "$142,000", raw: 142000 },
        { label: "Avg monthly outflow", value: "$157,000", raw: 157000 },
        { label: "Net monthly cash flow", value: "-$15,000", raw: -15000, positive: false },
        { label: "Cash reserves", value: "$382,000", raw: 382000 },
        { label: "Months of runway", value: "2.4", raw: 2.4, positive: false },
        { label: "Restricted funds", value: "36%", raw: 0.36, format: "percent" },
      ],
      monthlyFlow: [
        { month: "Oct", inflow: 145, outflow: 158 },
        { month: "Nov", inflow: 182, outflow: 162 },
        { month: "Dec", inflow: 198, outflow: 165 },
        { month: "Jan", inflow: 128, outflow: 155 },
        { month: "Feb", inflow: 118, outflow: 152 },
        { month: "Mar", inflow: 135, outflow: 160 },
      ],
      obligations: [
        { name: "Staff payroll (monthly)", value: 92 },
        { name: "Facility lease (quarterly)", value: 48 },
        { name: "Program materials (90 days)", value: 67 },
      ],
      insights: {
        summary: "Net burn $15K/month; reserves $382K (~2.4 months runway). 36% restricted.",
        key_risk: "Runway below 3–6 months; delayed Q4 renewals could threaten payroll and leases.",
        recommended_action: "Secure a $100K–$150K bridge (line of credit or donor-backed) for May–August and grant timing.",
        impact_estimate: "Bridge could add ~0.6–1.0 months runway and prevent disruption if grants are 4–8 weeks late.",
        confidence_level: "high",
      },
    },
    engagement: {
      label: "Donor Engagement",
      period: "Last 12 months",
      kpis: [
        { label: "Active donors", value: "1,860", raw: 1860 },
        { label: "Donor retention", value: "56%", raw: 0.56, format: "percent" },
        { label: "Recurring donor growth", value: "17%", raw: 0.17, format: "percent", positive: true },
        { label: "Lapsed donors", value: "420", raw: 420, positive: false },
        { label: "Email open rate", value: "29%", raw: 0.29, format: "percent" },
        { label: "Email CTR", value: "4.2%", raw: 0.042, format: "percent" },
        { label: "Touchpoints per donor", value: "3.6", raw: 3.6 },
        { label: "Volunteer-to-donor conversion", value: "24%", raw: 0.24, format: "percent" },
      ],
      channels: [
        { name: "Email", value: 72 },
        { name: "Events", value: 58 },
        { name: "Direct mail", value: 41 },
        { name: "Social media", value: 28 },
      ],
      retentionData: { retained: 56, lapsed: 44 },
      insights: {
        summary: "1,860 active donors, 56% retention; 420 lapsed vs 480 new. Email strongest, social weakest.",
        key_risk: "Lapsed donors nearly offset new; without better retention, net growth will stall.",
        recommended_action: "Implement a second-gift track: impact message + low-ask within 30 days of first gift.",
        impact_estimate: "10-point improvement in 6-month retention could retain ~40–50 more donors per cohort.",
        confidence_level: "medium-high",
      },
    },
  },
};
