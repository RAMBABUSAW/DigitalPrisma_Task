import { FiCheck } from "react-icons/fi";
import "./About.css";

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">
        <div className="about-left">
          <p className="section-label">ABOUT DIGITAL PRISMA</p>

          <h2>
            We Build Digital Solutions That Help
            <span> Businesses Grow</span>
          </h2>

          <p className="about-text">
            Digital Prisma helps businesses improve their online presence
            through website development, digital marketing and creative
            solutions. We focus on understanding the business first and then
            building a solution around its goals.
          </p>

          <div className="about-features">
            <div>
              <FiCheck />
              <span>Business-focused approach</span>
            </div>

            <div>
              <FiCheck />
              <span>Creative and practical solutions</span>
            </div>

            <div>
              <FiCheck />
              <span>Support throughout the project</span>
            </div>
          </div>
        </div>

        <div className="about-card">
          <p>WHY CHOOSE US</p>

          <h3>Ideas That Create Real Digital Value</h3>

          <p className="card-text">
            From planning to development and marketing, we work on solutions
            that are useful, responsive and focused on the client's needs.
          </p>

          <div className="about-stats">
            <div>
              <strong>Web</strong>
              <span>Development</span>
            </div>

            <div>
              <strong>SEO</strong>
              <span>Marketing</span>
            </div>

            <div>
              <strong>App</strong>
              <span>Development</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
