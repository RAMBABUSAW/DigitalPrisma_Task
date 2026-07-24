import { Link } from "react-router-dom";
import { FiArrowRight, FiCheck } from "react-icons/fi";
import Navbar from "../components/Navbar";
import servicesData from "../data/servicesData";
import Footer from "../components/Footer";
import "./Services.css";

function Services() {
  return (
    <>
      <Navbar />

      <main>
        <section className="services-hero">
          <div className="services-hero-content">
            <p>WHAT WE DO</p>

            <h1>
              Digital Services Built For
              <span> Business Growth</span>
            </h1>

            <p className="services-hero-text">
              From building your online presence to reaching the right audience,
              we provide practical digital solutions based on your business
              needs.
            </p>
          </div>
        </section>

        <section className="services-list">
          <div className="services-page-container">
            <div className="services-title">
              <p className="small-title">OUR SERVICES</p>
              <h2>Everything You Need To Grow Online</h2>
              <p>
                Choose the right digital service for your business and let us
                help you turn your ideas into useful digital experiences.
              </p>
            </div>

            <div className="services-page-grid">
              {servicesData.map((service) => {
                const Icon = service.icon;

                return (
                  <div className="service-detail-card" key={service.id}>
                    <div className="detail-icon">
                      <Icon />
                    </div>

                    <h3>{service.title}</h3>

                    <p>{service.description}</p>

                    <div className="service-benefit">
                      <FiCheck />
                      <span>Business focused solution</span>
                    </div>

                    <Link to="/#quote" className="service-quote">
                      Get a Quote
                      <FiArrowRight />
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="service-cta">
          <div className="service-cta-content">
            <div>
              <p>HAVE A PROJECT IN MIND?</p>

              <h2>Let's Build Something That Works For Your Business</h2>

              <span>
                Tell us what you need and we will help you find the right
                digital solution.
              </span>
            </div>

            <Link to="/#quote" className="cta-button">
              Start Your Project
              <FiArrowRight />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default Services;
