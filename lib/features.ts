// /lib/features.ts

export interface Feature {
  id: number
  icon: string
  title: string
  subtitle: string
  description: string
  stat: string
  size: 'large' | 'medium' | 'small'
}

export const FEATURES: Feature[] = [
  {
    id: 0,
    icon: 'cog-8-tooth',
    title: 'Automation Engine',
    subtitle: 'Self-configuring pipeline orchestration',
    description:
      "NeuralFlow's core runtime automatically discovers, connects, and optimizes your data pipelines using reinforcement learning. Zero-config. Maximum throughput.",
    stat: '10x faster',
    size: 'large',
  },
  {
    id: 1,
    icon: 'chart-pie',
    title: 'Predictive Analytics',
    subtitle: 'AI-powered business intelligence',
    description:
      'Real-time analytics with predictive modeling. Spot revenue opportunities before they happen with our multi-variate trend engine.',
    stat: '94% accuracy',
    size: 'small',
  },
  {
    id: 2,
    icon: 'arrow-path',
    title: 'Self-Healing Pipelines',
    subtitle: 'Autonomous error recovery',
    description:
      'When a node fails, NeuralFlow reroutes in milliseconds. Adaptive retry logic with exponential backoff keeps your data flowing 24/7.',
    stat: '99.99% uptime',
    size: 'small',
  },
  {
    id: 3,
    icon: 'link-solid',
    title: 'Universal API Layer',
    subtitle: '300+ native integrations',
    description:
      'Connect any data source via our RESTful API mesh. Native connectors for Salesforce, Stripe, BigQuery, Snowflake, and 296 more.',
    stat: '300+ connectors',
    size: 'medium',
  },
  {
    id: 4,
    icon: 'arrow-trending-up',
    title: 'Revenue Intelligence',
    subtitle: 'From raw data to dollar impact',
    description:
      'Correlate automation efficiency directly to revenue KPIs. Our attribution engine tracks how every pipeline decision affects your bottom line.',
    stat: '$2.4M avg ROI',
    size: 'medium',
  },
  {
    id: 5,
    icon: 'cube-16-solid',
    title: 'Edge Infrastructure',
    subtitle: 'Global, low-latency compute',
    description:
      'Deploy pipelines to 40+ edge regions. Sub-10ms data processing at the source. Built on a distributed compute fabric with zero single points of failure.',
    stat: '<10ms latency',
    size: 'large',
  },
]
