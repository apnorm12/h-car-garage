export function ReviewsSection() {
  return (
    <section id="reviews" className="section-padding bg-white" data-testid="reviews-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-automotive-blue mb-4" data-testid="reviews-title">
            Customer Reviews
          </h2>
          <p className="text-lg text-gray-600 mb-8" data-testid="reviews-subtitle">
            Over 25 years of Honda and Acura specialist service in San Diego
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-50 p-8 rounded-lg text-center">
            <div className="mb-6">
              <i className="fab fa-google text-6xl text-blue-600 mb-4"></i>
              <h3 className="text-2xl font-semibold text-automotive-blue mb-4" data-testid="google-reviews-title">
                Read Our Customer Reviews
              </h3>
              <p className="text-gray-700 mb-6" data-testid="reviews-description">
                See what our Honda and Acura customers are saying about our specialized repair services. 
                With over 25 years of experience, we've built our reputation on quality workmanship and customer satisfaction.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="https://www.google.com/maps/place/H-Car+Garage+Inc/@32.8045265,-117.2536999" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-automotive-blue hover:bg-blue-800 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200"
                data-testid="view-google-reviews-button"
              >
                <i className="fab fa-google mr-2"></i>
                View Google Reviews
              </a>
              
              <a 
                href="http://www.yelp.com/biz/h-car-garage-inc-san-diego" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-automotive-orange hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200"
                data-testid="view-yelp-reviews-button"
              >
                <i className="fab fa-yelp mr-2"></i>
                View Yelp Reviews
              </a>
            </div>
          </div>
        </div>
        
        <div className="text-center mt-12">
          <p className="text-lg text-gray-600 font-medium" data-testid="experience-text">
            <i className="fas fa-award text-automotive-orange mr-2"></i>
            Proudly serving Honda and Acura owners since 1999
          </p>
        </div>
      </div>
    </section>
  );
}
