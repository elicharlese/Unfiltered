import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description: 'Cookie Policy for Unfiltered Consulting',
}

export default function CookiesPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-bold mb-8">Cookie Policy</h1>
        <div className="prose prose-invert max-w-none">
          <p className="text-muted-foreground mb-4">
            Last updated: {new Date().toLocaleDateString()}
          </p>
          <h2 className="text-2xl font-semibold mt-8 mb-4">1. What Are Cookies</h2>
          <p className="text-muted-foreground mb-4">
            Cookies are small text files stored on your device when you visit our website. They help us provide and improve our services.
          </p>
          <h2 className="text-2xl font-semibold mt-8 mb-4">2. How We Use Cookies</h2>
          <p className="text-muted-foreground mb-4">
            We use cookies to understand how you use our website, to remember your preferences, and to provide a better user experience.
          </p>
          <h2 className="text-2xl font-semibold mt-8 mb-4">3. Types of Cookies We Use</h2>
          <ul className="text-muted-foreground mb-4 list-disc list-inside">
            <li><strong>Essential:</strong> Necessary for the website to function properly</li>
            <li><strong>Analytics:</strong> Help us understand how visitors interact with our site</li>
            <li><strong>Preferences:</strong> Remember your settings and preferences</li>
          </ul>
          <h2 className="text-2xl font-semibold mt-8 mb-4">4. Managing Cookies</h2>
          <p className="text-muted-foreground mb-4">
            You can control and manage cookies through your browser settings. However, disabling cookies may impact your experience on our website.
          </p>
          <h2 className="text-2xl font-semibold mt-8 mb-4">5. Contact Us</h2>
          <p className="text-muted-foreground mb-4">
            For questions about this Cookie Policy, contact us at contact@unfilteredconsulting.com.
          </p>
        </div>
      </div>
    </div>
  )
}