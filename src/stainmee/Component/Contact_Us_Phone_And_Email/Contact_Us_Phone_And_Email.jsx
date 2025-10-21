import "./Contact_Us_Phone_And_Email.css";

function Contact_Us_Phone_And_Email() {
  return (
    <>
      <h1 className="OurMission_TITLE">📞 Contact Us</h1>

      <div className="container">
        <div className="ContactUs">
         

          <p>
            We’d love to hear from you!<br />
            Whether you have a question, need a custom solution, or want to
            collaborate — our team is here to help.<br />
            Reach out to us and we’ll get back to you as soon as possible.
          </p>

          <p>
            📍 <strong>Address:</strong> 123 Innovation Street, Hubballi,
            Karnataka, India
          </p>

          <p>
            📧 <strong>Email:</strong>{" "}
            <a href="mailto:info@yourcompany.com">info@yourcompany.com</a>
          </p>

          <p>
            📞 <strong>Phone:</strong>{" "}
            <a href="tel:+919876543210">+91 98765 43210</a>
          </p>

          <p>
            🌐 <strong>Website:</strong>{" "}
            <a
              href="https://www.yourcompany.com"
              target="_blank"
              rel="noreferrer"
            >
              www.yourcompany.com
            </a>
          </p>

          <h3 style={{ color: "#333" }}>Let’s build something amazing together!</h3>
        </div>
      </div>
    </>
  );
}

export default Contact_Us_Phone_And_Email;
