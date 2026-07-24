import { useState } from "react";
import { FiMail, FiPhone, FiMapPin } from "react-icons/fi";
import "./QuoteSection.css";

function QuoteSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "",
    message: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    alert("Thank you! Your request has been submitted.");

    setFormData({
      name: "",
      email: "",
      service: "",
      message: "",
    });
  };

  return (
    <section className="quote-section" id="quote">
      <div className="quote-container">
        <div className="quote-info">
          <p className="section-label">GET IN TOUCH</p>

          <h2>
            Have A Project In Mind?
            <span> Let's Talk</span>
          </h2>

          <p className="quote-description">
            Tell us a little about your project and the service you are looking
            for. We will get back to you with the right solution.
          </p>

          <div className="contact-details" id="contact">
            <div>
              <FiMail />
              <span>
                <strong>Email</strong>
                <small>Contact our team</small>
              </span>
            </div>

            <div>
              <FiPhone />
              <span>
                <strong>Phone</strong>
                <small>Speak with our team</small>
              </span>
            </div>

            <div>
              <FiMapPin />
              <span>
                <strong>Location</strong>
                <small>India</small>
              </span>
            </div>
          </div>
        </div>

        <form className="quote-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Your Name</label>
            <input
              id="name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="service">Service</label>

            <select
              id="service"
              name="service"
              value={formData.service}
              onChange={handleChange}
              required
            >
              <option value="">Select a service</option>
              <option value="seo">SEO</option>
              <option value="web-development">Website Development</option>
              <option value="digital-marketing">Digital Marketing</option>
              <option value="app-development">App Development</option>
              <option value="graphic-design">Graphic Design</option>
              <option value="social-media">Social Media Marketing</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="message">Project Details</label>

            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us about your project..."
              rows="5"
              required
            />
          </div>

          <button type="submit" className="submit-btn">
            Send Request
          </button>
        </form>
      </div>
    </section>
  );
}

export default QuoteSection;
