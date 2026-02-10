export default function Hero() {
  return (
    <section className="pt-32 pb-20 bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Premium Kitchen Cabinets
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Transform your kitchen with our custom-designed, high-quality cabinets. 
              Expert craftsmanship meets modern design.
            </p>
            <button className="bg-secondary text-primary px-8 py-3 rounded-lg font-bold text-lg hover:bg-opacity-90 transition-all">
              Get Your Quote
            </button>
          </div>
          <div className="bg-gray-700 h-80 rounded-lg flex items-center justify-center">
            <span className="text-gray-500 text-lg">Hero Image</span>
          </div>
        </div>
      </div>
    </section>
  )
}
