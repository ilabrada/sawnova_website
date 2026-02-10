export default function Portfolio() {
  const portfolioItems = [
    {
      id: 1,
      title: 'Modern Kitchen Renovation',
      client: 'Johnson Family',
      before: 'Before',
      after: 'After',
      description: 'Complete renovation with sleek modern cabinets'
    },
    {
      id: 2,
      title: 'Farmhouse Style Update',
      client: 'Smith Residence',
      before: 'Before',
      after: 'After',
      description: 'Classic farmhouse cabinets with open shelving'
    },
    {
      id: 3,
      title: 'Contemporary Design',
      client: 'Downtown Loft',
      before: 'Before',
      after: 'After',
      description: 'Minimalist cabinets for urban living'
    },
    {
      id: 4,
      title: 'Traditional Kitchen',
      client: 'Heritage Home',
      before: 'Before',
      after: 'After',
      description: 'Custom traditional cabinetry restoration'
    },
    {
      id: 5,
      title: 'Luxury Kitchen',
      client: 'Waterfront Estate',
      before: 'Before',
      after: 'After',
      description: 'High-end cabinets with premium finishes'
    },
    {
      id: 6,
      title: 'Compact Kitchen',
      client: 'City Apartment',
      before: 'Before',
      after: 'After',
      description: 'Space-saving smart cabinetry solutions'
    }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center text-primary mb-12">Portfolio</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioItems.map((item) => (
            <div key={item.id} className="rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <div className="grid grid-cols-2">
                <div className="bg-red-200 h-40 flex items-center justify-center border-r border-gray-300">
                  <span className="text-gray-600 text-center">
                    <div className="font-bold text-sm">{item.before}</div>
                  </span>
                </div>
                <div className="bg-green-200 h-40 flex items-center justify-center">
                  <span className="text-gray-600 text-center">
                    <div className="font-bold text-sm">{item.after}</div>
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-primary mb-1">{item.title}</h3>
                <p className="text-sm text-secondary mb-2">By {item.client}</p>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
