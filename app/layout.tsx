import type { Metadata } from 'next'
import { JetBrains_Mono, Inter } from 'next/font/google'
import './globals.css'

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
})

export const metadata: Metadata = {
  title: 'NeuralFlow — AI-Driven Data Automation Platform',
  description:
    'NeuralFlow automates your entire data pipeline with self-healing AI. 10x faster processing, 99.99% uptime, 300+ native integrations. Start free today.',
  keywords: [
    'AI data automation',
    'data pipeline automation',
    'machine learning platform',
    'ETL automation',
    'business intelligence AI',
  ],
  authors: [{ name: 'NeuralFlow' }],
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    url: 'https://neuralflow.vercel.app',
    title: 'NeuralFlow — AI-Driven Data Automation Platform',
    description:
      'Automate your entire data stack with self-healing AI pipelines. Join 5,000+ companies transforming their operations with NeuralFlow.',
    siteName: 'NeuralFlow',
    images: [
      {
        url: 'https://neuralflow.vercel.app/og-image.png',
        width: 1200,
        height: 630,
        alt: 'NeuralFlow AI Data Automation Platform Dashboard',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NeuralFlow — AI-Driven Data Automation Platform',
    description: 'Self-healing AI pipelines. 99.99% uptime. 300+ integrations.',
    images: ['https://neuralflow.vercel.app/og-image.png'],
  },
  alternates: {
    canonical: 'https://neuralflow.vercel.app',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${jetbrainsMono.variable} ${inter.variable}`}>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  )
}
