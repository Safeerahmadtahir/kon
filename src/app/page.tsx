const HomePage = () => {
  return (
    <div className="fade-in">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-vintage-cream to-vintage-beige">
        <div className="container mx-auto px-6 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Hero Content */}
            <div className="slide-up">
              <h1 className="text-5xl lg:text-7xl font-bold text-vintage-darkBrown mb-6 leading-tight">
                Timeless
                <span className="block text-vintage-golden">Elegance</span>
              </h1>
              <p className="text-xl text-vintage-brown mb-8 leading-relaxed">
                Discover the perfect blend of modern functionality and vintage charm. 
                Our carefully crafted designs bring warmth and character to every space.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="btn-vintage">
                  Explore Collection
                </button>
                <button className="px-6 py-3 border-2 border-vintage-brown text-vintage-brown rounded-lg font-semibold hover:bg-vintage-brown hover:text-vintage-cream transition-all duration-300">
                  Learn More
                </button>
              </div>
            </div>

            {/* Hero Image */}
            <div className="slide-up">
              <div className="relative">
                <div className="hero-image bg-vintage-golden/20 rounded-2xl p-8 shadow-2xl">
                  <img 
                    src="/j.jpg" 
                    alt="Vintage Collection" 
                    className="w-full h-96 object-cover object-center rounded-xl"
                  />
                </div>
                {/* Decorative elements */}
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-vintage-orange/30 rounded-full blur-xl"></div>
                <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-vintage-golden/20 rounded-full blur-xl"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-vintage-beige/50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 slide-up">
            <h2 className="text-4xl font-bold text-vintage-darkBrown mb-4">Why Choose Vintage?</h2>
            <p className="text-xl text-vintage-brown max-w-2xl mx-auto">
              Experience the perfect harmony of traditional craftsmanship and contemporary design
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Timeless Design",
                description: "Classic aesthetics that never go out of style",
                icon: "🎨"
              },
              {
                title: "Quality Craftsmanship",
                description: "Meticulously crafted with attention to detail",
                icon: "⚒️"
              },
              {
                title: "Sustainable Materials",
                description: "Eco-friendly choices for a better tomorrow",
                icon: "🌿"
              }
            ].map((feature, index) => (
              <div key={index} className="card-vintage p-8 text-center slide-up hover:scale-105 transition-transform duration-300">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold text-vintage-darkBrown mb-4">{feature.title}</h3>
                <p className="text-vintage-brown">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;