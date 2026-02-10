export default function Services() {
  const services = [
    {
      icon: '📐',
      title: 'Custom Design',
      description: 'Personalized design consultation to match your style and needs'
    },
    {
      icon: '🛠️',
      title: 'Installation',
      description: 'Professional installation by our experienced team'
    },
    {
      icon: '🔧',
      title: 'Maintenance',
      description: 'Ongoing support and maintenance services'
    },
    {
      icon: '💡',
      title: 'Renovation',
      description: 'Complete kitchen renovation from concept to completion'
    },
    {
      icon: '🎨',
      title: 'Color Selection',
      description: 'Expert guidance on colors and finishes'
    },
    {
      icon: '💰',
      title: 'Flexible Pricing',
      description: 'Options for every budget'
    }
  ]

  return (
    <section className="py-20 bg-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center text-primary mb-12">Our Services</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow text-center"
            >
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold text-primary mb-3">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
