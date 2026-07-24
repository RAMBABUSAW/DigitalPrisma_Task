import { Link } from "react-router-dom";
import { FiArrowRight, FiCheckCircle } from "react-icons/fi";
import Navbar from "../components/Navbar";
import heroImage from "../assets/hero.png";
import About from "../components/About";
import ServicesSection from "../components/ServicesSection";
import QuoteSection from "../components/QuoteSection";
import Footer from "../components/Footer";
import "./Home.css";

function Home() {
  return (
    <>
      <Navbar />

      <main>
        <section className="hero">
          <div className="hero-container">
            <div className="hero-content">
              <p className="hero-tag">DIGITAL SOLUTIONS FOR YOUR BUSINESS</p>

              <h1>
                Grow Your Business With
                <span> Digital Prisma</span>
              </h1>

              <p className="hero-description">
                We help businesses build a strong digital presence through
                creative websites, digital marketing and result-driven
                strategies.
              </p>

              <div className="hero-buttons">
                <Link to="/services" className="primary-btn">
                  Explore Services
                  <FiArrowRight />
                </Link>

                <a href="#contact" className="secondary-btn">
                  Get a Quote
                </a>
              </div>

              <div className="hero-points">
                <p>
                  <FiCheckCircle />
                  Creative Solutions
                </p>

                <p>
                  <FiCheckCircle />
                  Result Focused
                </p>

                <p>
                  <FiCheckCircle />
                  Reliable Support
                </p>
              </div>
            </div>

            <div className="hero-image">
              <img src={heroImage} alt="Digital marketing services" />
            </div>
          </div>
        </section>
        <About />
        <ServicesSection />
        <QuoteSection />
      </main>
      <Footer />
    </>
  );
}

export default Home;
