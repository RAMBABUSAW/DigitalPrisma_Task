import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import servicesData from "../data/servicesData";
import "./ServicesSection.css";

function ServicesSection() {
  return (
    <section className="services-section">
      <div className="services-container">

        <div className="services-heading">
          <div>
            <p className="section-label">OUR SERVICES</p>

            <h2>
              Solutions For Your
              <span> Digital Growth</span>
            </h2>
          </div>

          <p className="services-intro">
            We provide digital services that help businesses build their
            presence, reach more customers and grow online.
          </p>
        </div>

        <div className="services-grid">
          {servicesData.map((service) => {
            const Icon = service.icon;

            return (
              <div className="service-card" key={service.id}>

                <div className="service-icon">
                  <Icon />
                </div>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <Link to="/services" className="service-link">
                  Learn More
                  <FiArrowRight />
                </Link>

              </div>
            );
          })}
        </div>

        <div className="all-services">
          <Link to="/services" className="primary-btn">
            View All Services
            <FiArrowRight />
          </Link>
        </div>

      </div>
    </section>
  );
}

export default ServicesSection;