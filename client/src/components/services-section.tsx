import tireIcon from '@assets/image_1755752681627.png';
import exhaustIcon from '@assets/image_1755752782092.png';

export function ServicesSection() {
  const specializedServices = [
    {
      icon: 'fas fa-stop-circle',
      title: 'Brake Services',
      description: 'Complete brake repair and maintenance including pads, rotors, and fluid replacement.'
    },
    {
      icon: 'custom-tire',
      title: 'Tire Services',
      description: 'Tire installation, balancing, rotation, and alignment services.'
    },
    {
      icon: 'fas fa-snowflake',
      title: 'Air Conditioning Repair',
      description: 'AC system diagnosis, repair, and refrigerant recharge services.'
    },
    {
      icon: 'fas fa-search-plus',
      title: 'Check Engine Light Diagnostics',
      description: 'Advanced diagnostic tools to identify and resolve engine issues.'
    },
  ];

  const generalServices = [
    {
      icon: 'fas fa-oil-can',
      title: 'Oil Change',
      description: 'Quick and professional oil changes with quality filters.'
    },
    {
      icon: 'fas fa-car',
      title: 'Engine Repair',
      description: 'Complete engine diagnostics and repair services.'
    },
    {
      icon: 'custom-exhaust',
      title: 'Exhaust Repair',
      description: 'Exhaust system inspection, repair, and replacement.'
    },
    {
      icon: 'fas fa-thermometer-half',
      title: 'Radiator Repair',
      description: 'Cooling system maintenance and radiator services.'
    },
    {
      icon: 'fas fa-exchange-alt',
      title: 'Transmission Repair',
      description: 'Transmission diagnostics, repair, and maintenance.'
    },
  ];

  return (
    <section id="services" className="section-padding bg-gray-50" data-testid="services-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-automotive-blue mb-4" data-testid="services-title">
            Our Services
          </h2>
          <p className="text-lg text-gray-600" data-testid="services-subtitle">
            Comprehensive automotive repair and maintenance services
          </p>
        </div>

        {/* Specialized Services Section */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold text-automotive-blue mb-8 text-center" data-testid="specialized-services-title">
            Specialized Services
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {specializedServices.map((service, index) => (
              <div 
                key={index} 
                className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200"
                data-testid={`specialized-service-${index}`}
              >
                <div className="text-automotive-orange text-3xl mb-4">
                  {service.icon === 'custom-tire' ? (
                    <img src={tireIcon} alt="Tire icon" className="w-8 h-8" />
                  ) : service.icon === 'custom-exhaust' ? (
                    <img src={exhaustIcon} alt="Exhaust icon" className="w-8 h-8" />
                  ) : (
                    <i className={service.icon}></i>
                  )}
                </div>
                <h4 className="text-lg font-semibold text-automotive-blue mb-2" data-testid={`specialized-service-title-${index}`}>
                  {service.title}
                </h4>
                <p className="text-gray-600" data-testid={`specialized-service-description-${index}`}>
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* General Services Section */}
        <div>
          <h3 className="text-2xl font-semibold text-automotive-blue mb-8 text-center" data-testid="general-services-title">
            General Maintenance & Repairs
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            {generalServices.map((service, index) => (
              <div 
                key={index} 
                className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200"
                data-testid={`general-service-${index}`}
              >
                <div className="text-automotive-orange text-3xl mb-4">
                  {service.icon === 'custom-tire' ? (
                    <img src={tireIcon} alt="Tire icon" className="w-8 h-8" />
                  ) : service.icon === 'custom-exhaust' ? (
                    <img src={exhaustIcon} alt="Exhaust icon" className="w-8 h-8" />
                  ) : (
                    <i className={service.icon}></i>
                  )}
                </div>
                <h4 className="text-lg font-semibold text-automotive-blue mb-2" data-testid={`general-service-title-${index}`}>
                  {service.title}
                </h4>
                <p className="text-gray-600" data-testid={`general-service-description-${index}`}>
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
