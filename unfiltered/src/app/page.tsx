import HeroSection from '@/components/app-components'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <HeroSection />
      
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900 dark:text-white">
            Welcome to the Unfiltered Development Hub
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-8">
            Navigate to our specialized tools and services using the menu above.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="p-6 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
              <h3 className="text-xl font-bold mb-4 text-green-600 dark:text-green-400">App Generator</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Generate custom applications with our intuitive app builder.
              </p>
            </div>
            <div className="p-6 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
              <h3 className="text-xl font-bold mb-4 text-emerald-600 dark:text-emerald-400">GIS Services</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Professional geospatial analysis and mapping services.
              </p>
            </div>
            <div className="p-6 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
              <h3 className="text-xl font-bold mb-4 text-green-600 dark:text-green-400">Consulting</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Expert consulting for digital transformation and growth.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
