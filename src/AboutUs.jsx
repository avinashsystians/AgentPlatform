import './AboutUs.css';

export default function AboutUs() {
  return (
    <section className="about-us-section">
      <div className="about-us-container">
        <h2 className="about-us-heading">About AgentPlatform</h2>

        <div className="about-us-content">
          <div className="mission-card">
            <h3 className="section-title">Our Mission</h3>
            <p className="section-text">
              To empower organizations and individuals by providing a modern,
              intelligent platform where autonomous agents work seamlessly together
              to solve complex problems and drive innovation.
            </p>
          </div>

          <div className="what-we-do-card">
            <h3 className="section-title">What We Do</h3>
            <p className="section-text">
              AgentPlatform is a comprehensive ecosystem designed to orchestrate,
              manage, and deploy intelligent agents that automate workflows and
              accelerate decision-making across your organization.
            </p>
          </div>

          <div className="benefits-card">
            <h3 className="section-title">Key Benefits</h3>
            <ul className="benefits-list">
              <li>Seamless agent orchestration and coordination</li>
              <li>Enterprise-grade automation and reliability</li>
              <li>Intuitive interface for easy deployment</li>
              <li>Scalable infrastructure for any organization size</li>
              <li>Real-time monitoring and insights</li>
            </ul>
          </div>

          <div className="features-card">
            <h3 className="section-title">Platform Features</h3>
            <ul className="features-list">
              <li>Multi-agent collaboration framework</li>
              <li>Advanced workflow automation</li>
              <li>Comprehensive API ecosystem</li>
              <li>Built-in security and compliance</li>
              <li>Detailed analytics and reporting</li>
            </ul>
          </div>
        </div>

        <div className="about-us-footer-text">
          <p>
            Join thousands of organizations that are transforming their operations
            with AgentPlatform. Experience the future of automation today.
          </p>
        </div>
      </div>
    </section>
  );
}
