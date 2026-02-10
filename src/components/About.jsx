export default function About() {
  const features = [
    {
      title: 'Quality Materials',
      description: 'We use premium woods and hardware for durability and aesthetics.'
    },
    {
      title: 'Custom Design',
      description: 'Every cabinet is tailored to your kitchen\'s unique dimensions and style.'
    },
    {
      title: 'Expert Installation',
      description: 'Our skilled team ensures perfect installation with minimal disruption.'
    }
  ]

  return (
    <section className="py-20 bg-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center text-primary mb-12">About Us</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16 items-center">
          <div className="bg-gray-400 h-80 rounded-lg flex items-center justify-center">
            <span className="text-gray-600 text-lg">About Image</span>
          </div>
          <div>
            <p className="text-lg text-gray-700 mb-6">
              With over 20 years of experience in the kitchen cabinet industry, we pride ourselves 
              on delivering exceptional quality and customer service.
            </p>
            <p className="text-lg text-gray-700">
              Our team of expert craftsmen works closely with you to bring your vision to life, 
              creating kitchens that are both beautiful and functional.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-xl font-bold text-primary mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
