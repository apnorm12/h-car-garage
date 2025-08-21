export function ReviewsSection() {
  const reviews = [
    {
      id: 1,
      name: 'Mike Johnson',
      initial: 'M',
      timeAgo: '2 weeks ago',
      text: 'Excellent service and honest pricing. The team at H-Car Garage fixed my brake issues quickly and professionally. Highly recommend!'
    },
    {
      id: 2,
      name: 'Sarah Chen',
      initial: 'S',
      timeAgo: '1 month ago',
      text: 'Great experience! They diagnosed my engine light issue accurately and fixed it at a fair price. Very professional staff.'
    },
    {
      id: 3,
      name: 'Robert Martinez',
      initial: 'R',
      timeAgo: '3 weeks ago',
      text: 'Been coming here for years. Always reliable, trustworthy service. They take good care of my car and explain everything clearly.'
    },
  ];

  return (
    <section id="reviews" className="section-padding bg-white" data-testid="reviews-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-automotive-blue mb-4" data-testid="reviews-title">
            Customer Reviews
          </h2>
          <p className="text-lg text-gray-600" data-testid="reviews-subtitle">
            See what our satisfied customers are saying about our services
          </p>
          <div className="flex justify-center items-center mt-4">
            <div className="flex text-yellow-400 text-2xl" data-testid="star-rating">
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
            </div>
            <span className="ml-2 text-gray-600 font-medium" data-testid="rating-text">5.0 Google Rating</span>
          </div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div key={review.id} className="bg-gray-50 p-6 rounded-lg shadow-sm" data-testid={`review-card-${review.id}`}>
              <div className="flex text-yellow-400 mb-3" data-testid={`review-stars-${review.id}`}>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
              </div>
              <p className="text-gray-700 mb-4" data-testid={`review-text-${review.id}`}>
                "{review.text}"
              </p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-automotive-blue rounded-full flex items-center justify-center text-white font-semibold">
                  {review.initial}
                </div>
                <div className="ml-3">
                  <p className="font-semibold text-gray-900" data-testid={`review-name-${review.id}`}>
                    {review.name}
                  </p>
                  <p className="text-sm text-gray-500" data-testid={`review-time-${review.id}`}>
                    {review.timeAgo}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a 
            href="https://www.google.com/maps/place/H-Car+Garage+Inc/@32.8045265,-117.2536999" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center bg-automotive-blue hover:bg-blue-800 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200"
            data-testid="view-google-reviews-button"
          >
            <i className="fab fa-google mr-2"></i>
            View All Google Reviews
          </a>
        </div>
      </div>
    </section>
  );
}
