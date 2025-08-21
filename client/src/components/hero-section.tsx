export function HeroSection() {
  return (
    <section id="home" className="hero-bg text-white section-padding mt-16" data-testid="hero-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6" data-testid="hero-title">
            Professional Auto Repair Services
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto" data-testid="hero-subtitle">
            Trusted automotive repair and maintenance services in San Diego. Expert technicians, quality parts, and honest pricing.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <a 
              href="tel:858-270-0808" 
              className="bg-automotive-orange hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-200 flex items-center"
              data-testid="call-now-button"
            >
              <i className="fas fa-phone mr-2"></i>
              Call Now: (858) 270-0808
            </a>
            <button 
              onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
              className="border-2 border-white text-white hover:bg-white hover:text-automotive-blue px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200"
              data-testid="view-services-button"
            >
              View Services
            </button>
          </div>
          <div className="text-lg">
            <p className="mb-2" data-testid="hero-address">
              <i className="fas fa-map-marker-alt mr-2"></i>4927 Cass Street, San Diego, CA 92109
            </p>
            <p data-testid="hero-tagline">
              <i className="fas fa-clock mr-2"></i>Professional Service Since 1995
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
