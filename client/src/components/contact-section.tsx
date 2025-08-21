export function ContactSection() {
  const contactInfo = [
    {
      icon: 'fas fa-phone',
      title: 'Phone',
      content: (
        <a href="tel:858-270-0808" className="text-automotive-blue hover:underline" data-testid="contact-phone-link">
          (858) 270-0808
        </a>
      )
    },
    {
      icon: 'fas fa-map-marker-alt',
      title: 'Address',
      content: (
        <div data-testid="contact-address">
          <p className="text-gray-600">4927 Cass Street</p>
          <p className="text-gray-600">San Diego, CA 92109</p>
        </div>
      )
    },
    {
      icon: 'fab fa-yelp',
      title: 'Find Us On',
      content: (
        <a 
          href="http://www.yelp.com/biz/h-car-garage-inc-san-diego" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-automotive-blue hover:underline"
          data-testid="yelp-link"
        >
          Yelp Reviews
        </a>
      )
    },
  ];

  const directions = [
    'From Interstate 5, take Exit 23 toward Balboa Ave/Garnet Ave',
    'Merge onto Mission Bay Dr',
    'Turn Right (from North) or Left (from South) at Garnet Ave',
    'Slight Right to stay on Garnet Ave',
    'Turn Right at Cass St',
    'We will be on your right. Look for our blue sign',
  ];

  return (
    <section id="contact" className="section-padding bg-white" data-testid="contact-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-automotive-blue mb-4" data-testid="contact-title">
            Contact Us
          </h2>
          <p className="text-lg text-gray-600" data-testid="contact-subtitle">
            Get in touch for all your automotive repair needs
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-automotive-blue mb-6" data-testid="contact-info-title">
                Contact Information
              </h3>
              <div className="space-y-4">
                {contactInfo.map((item, index) => (
                  <div key={index} className="flex items-center" data-testid={`contact-item-${index}`}>
                    <div className="w-12 h-12 bg-automotive-blue rounded-full flex items-center justify-center mr-4">
                      <i className={`${item.icon} text-white`}></i>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900" data-testid={`contact-item-title-${index}`}>
                        {item.title}
                      </p>
                      <div data-testid={`contact-item-content-${index}`}>
                        {item.content}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Directions */}
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-automotive-blue mb-4" data-testid="directions-title">
                Driving Directions
              </h3>
              <div className="space-y-2 text-sm text-gray-700">
                {directions.map((direction, index) => (
                  <p key={index} data-testid={`direction-${index}`}>
                    • {direction}
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* Google Maps */}
          <div className="bg-gray-100 rounded-lg overflow-hidden shadow-lg" style={{ height: '450px' }}>
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3349.8469487234386!2d-117.25589992397!3d32.80452658097!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80dc0191bbd310cf%3A0xf93da8d54b237325!2sH-Car%20Garage%20Inc!5e0!3m2!1sen!2sus!4v1703123456789!5m2!1sen!2sus"
              width="100%" 
              height="450" 
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="H-Car Garage Inc Location"
              data-testid="google-maps-iframe"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
