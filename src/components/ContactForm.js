import "./ContactForm.css";
import { FaEnvelope, FaMapMarkerAlt, FaPhone, FaGithub, FaLinkedin, FaUser, FaRegEnvelope, FaCommentDots, FaPaperPlane, FaWhatsapp } from "react-icons/fa";
import ReCAPTCHA from "react-google-recaptcha";
import { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ContactForm = () => {
  const [captchaValue, setCaptchaValue] = useState(null);

  const handleCaptchaChange = (value) => {
    setCaptchaValue(value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!captchaValue) {
      toast.warning("Please verify that you are not a robot.");
      return;
    }

    const form = e.target;
    const data = {
      name: form.name.value,
      email: form.email.value,
      message: form.message.value,
      "g-recaptcha-response": captchaValue,
    };

    try {
      const response = await fetch("https://formspree.io/f/mojnebyr", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        toast.success("Message sent successfully!");
        form.reset();
        setCaptchaValue(null);
      } else {
        toast.error("Failed to send message. Try again.");
      }
    } catch (error) {
      console.error(error);
      toast.error("An error occurred. Try again later.");
    }
  };

  return (
    <section id="contact-section" className="contact-section">

      <ToastContainer position="top-right" autoClose={4000} hideProgressBar={false} newestOnTop closeOnClick pauseOnFocusLoss draggable pauseOnHover />

      <div className="contact-heading">
        <h2>Let's <span className="green-text">Connect</span></h2>
        <p className="contact-subtext">
          Interested in collaborating or exploring opportunities? I’m open to discussing how I can contribute to your team.
        </p>
      </div>

      <div className="contact-container">

        {/* Left Info */}
        <div className="contact-left">
          <h3>Get In Touch</h3>
          <p>If you’re looking for a dedicated developer to join your team or discuss potential projects, I’d be glad to connect!</p>

          <div className="info-box">
            <FaEnvelope className="info-icon" />
            <div>
              <small>Email</small>
              <p>baljeetkor6@gmail.com</p>
            </div>
          </div>

          <div className="info-box">
            <FaMapMarkerAlt className="info-icon" />
            <div>
              <small>Location</small>
              <p>Punjab, India</p>
            </div>
          </div>

          <div className="info-box">
            <FaPhone className="info-icon" />
            <div>
              <small>Phone</small>
              <p>+91-8283018784</p>
            </div>
          </div>

          <div className="follow-me">
            <p>Follow Me</p>
            <div className="social-icons">
              <a href="https://www.linkedin.com/in/baljeet-kaur-673203383" target="_blank" rel="noreferrer">
                <FaLinkedin size={22} />
              </a>
              <a href="https://github.com/baljeetkaur-prog" target="_blank" rel="noreferrer">
                <FaGithub size={22} />
              </a>
              <a href="https://wa.me/918283018784" target="_blank" rel="noreferrer">
                <FaWhatsapp size={22} />
              </a>
            </div>
          </div>
        </div>

        {/* Right Form */}
        <div className="contact-right">
          <h3>Send Message</h3>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <FaUser className="input-icon" />
              <input type="text" name="name" placeholder="Full Name" required />
            </div>

            <div className="form-group">
              <FaRegEnvelope className="input-icon" />
              <input type="email" name="email" placeholder="Email Address" required />
            </div>

            <div className="form-group">
              <FaCommentDots className="input-icon" />
              <textarea name="message" placeholder="Message" rows="5" required></textarea>
            </div>

            <div className="form-group">
              <ReCAPTCHA
                sitekey="6Leji2osAAAAANhAGSH1bCQ6Vc00GDhzAmO3gTfK"
                onChange={handleCaptchaChange}
              />
            </div>

            <button type="submit" className="btn send-btn">
              <FaPaperPlane /> Send Message
            </button>
          </form>
        </div>

      </div>

    </section>
  );
};

export default ContactForm;
