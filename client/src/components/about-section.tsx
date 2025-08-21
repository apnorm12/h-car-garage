export function AboutSection() {
  const features = [
    { icon: "fas fa-tools", text: "Expert Technicians" },
    { icon: "fas fa-certificate", text: "Licensed & Insured" },
    { icon: "fas fa-handshake", text: "Honest Pricing" },
    { icon: "fas fa-clock", text: "Quick Service" },
  ];

  return (
    <section
      id="about"
      className="section-padding bg-gray-50"
      data-testid="about-section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2
            className="text-3xl md:text-4xl font-bold text-automotive-blue mb-4"
            data-testid="about-title"
          >
            About H-Car Garage
          </h2>
          <p
            className="text-lg text-gray-600 max-w-3xl mx-auto"
            data-testid="about-subtitle"
          >
            Your trusted automotive repair partner in San Diego, committed to
            excellence and customer satisfaction.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src="https://pixabay.com/get/g09c5005e3d0a763d7911594e9df6b4973514f3f272fdc15a37f8c908109ba4c0b208acfe38c83d15517938f5eb4ed146c8044ca761a9dea4037d7559a38c6d66_1280.jpg"
              alt="Professional auto repair shop interior"
              className="rounded-lg shadow-lg w-full h-auto"
              data-testid="about-image"
            />
          </div>
          <div className="space-y-6">
            <h3
              className="text-2xl font-semibold text-automotive-blue"
              data-testid="about-welcome-title"
            >
              Welcome to H-Car Garage
            </h3>
            <p
              className="text-gray-700 leading-relaxed"
              data-testid="about-description-1"
            >
              H-Car Garage has exclusively specialized in Hondas and Acuras for
              over 25 years. From basic service to all aspects of repair and
              maintenance, we pride ourselves in doing only the best workmanship
              available.
            </p>
            <p
              className="text-gray-700 leading-relaxed"
              data-testid="about-description-2"
            >
              Thanks for visiting our website. If you have any questions or need
              any service, please just give us a call. We're conveniently
              located in the heart of San Diego and pride ourselves on honest,
              reliable service at competitive prices.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center"
                  data-testid={`feature-${index}`}
                >
                  <i
                    className={`${feature.icon} text-automotive-orange mr-3 text-xl`}
                  ></i>
                  <span className="font-medium">{feature.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
