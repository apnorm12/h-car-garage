export function Footer() {
  return (
    <footer className="bg-automotive-gray text-white py-8" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h3 className="text-xl font-bold mb-2" data-testid="footer-title">
            H-Car Garage Inc
          </h3>
          <p className="mb-4" data-testid="footer-subtitle">
            Professional Auto Repair Services in San Diego
          </p>
          <div className="flex justify-center space-x-6 mb-4">
            <a 
              href="tel:858-270-0808" 
              className="text-automotive-orange hover:text-orange-400"
              data-testid="footer-phone-link"
            >
              <i className="fas fa-phone text-xl"></i>
            </a>
            <a 
              href="http://www.yelp.com/biz/h-car-garage-inc-san-diego" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-automotive-orange hover:text-orange-400"
              data-testid="footer-yelp-link"
            >
              <i className="fab fa-yelp text-xl"></i>
            </a>
            <a 
              href="https://www.google.com/maps/place/H-Car+Garage+Inc/@32.8045265,-117.2536999" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-automotive-orange hover:text-orange-400"
              data-testid="footer-google-link"
            >
              <i className="fab fa-google text-xl"></i>
            </a>
          </div>
          <p className="text-sm text-gray-300" data-testid="footer-copyright">
            © 2024 H-Car Garage Inc. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
