import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms of Service for Unfiltered Consulting',
}

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-bold mb-8">Terms of Service</h1>
        <div className="prose prose-invert max-w-none">
          <p className="text-muted-foreground mb-4">
            Last updated: {new Date().toLocaleDateString()}
          </p>
          <h2 className="text-2xl font-semibold mt-8 mb-4">1. Acceptance of Terms</h2>
          <p className="text-muted-foreground mb-4">
            By accessing or using Unfiltered Consulting's services, you agree to be bound by these Terms of Service.
          </p>
          <h2 className="text-2xl font-semibold mt-8 mb-4">2. Services</h2>
          <p className="text-muted-foreground mb-4">
            We provide digital consulting services, including but not limited to app development, dashboard analytics, GIS mapping, and data analytics.
          </p>
          <h2 className="text-2xl font-semibold mt-8 mb-4">3. User Obligations</h2>
          <p className="text-muted-foreground mb-4">
            You agree to use our services only for lawful purposes and in accordance with these Terms.
          </p>
          <h2 className="text-2xl font-semibold mt-8 mb-4">4. Contact Us</h2>
          <p className="text-muted-foreground mb-4">
            For questions about these Terms, contact us at contact@unfilteredconsulting.com.
          </p>
        </div>
      </div>
    </div>
  )
}