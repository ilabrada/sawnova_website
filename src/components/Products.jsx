export default function Products() {
  const products = [
    {
      id: 1,
      name: 'Modern Minimalist',
      description: 'Clean lines and contemporary design for modern kitchens',
      image: 'Product 1'
    },
    {
      id: 2,
      name: 'Classic Oak',
      description: 'Timeless oak cabinets with traditional craftsmanship',
      image: 'Product 2'
    },
    {
      id: 3,
      name: 'Luxury White',
      description: 'Elegant white finish with premium hardware',
      image: 'Product 3'
    },
    {
      id: 4,
      name: 'Rustic Grey',
      description: 'Warm grey tones with rustic character and charm',
      image: 'Product 4'
    },
    {
      id: 5,
      name: 'Dark Walnut',
      description: 'Sophisticated dark walnut finish for bold statements',
      image: 'Product 5'
    },
    {
      id: 6,
      name: 'Light Maple',
      description: 'Bright and airy natural maple for open spaces',
      image: 'Product 6'
    }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center text-primary mb-12">Our Products</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.id} className="rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-gray-300 h-48 flex items-center justify-center">
                <span className="text-gray-600 text-lg">{product.image}</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-primary mb-2">{product.name}</h3>
                <p className="text-gray-600 mb-4">{product.description}</p>
                <button className="w-full bg-secondary text-primary py-2 rounded font-semibold hover:bg-opacity-90 transition-all">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
