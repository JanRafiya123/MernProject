import React, { useState } from 'react';
import { toast } from 'react-toastify';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e) => {
  e.preventDefault();

  toast.success('Message sent successfully!');

  // Reset form
  setFormData({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
};
  
return (
    <section className="contact spad">
      <div className="container">
        <div className="row">
          {/* Contact Info */}
          <div className="col-lg-6">
            <div className="map">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d211427.3456363469!2d74.64194010836209!3d34.10660844055131!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38e1855686e3c5ef%3A0x66244b7cc1e305c6!2sSrinagar!5e0!3m2!1sen!2sin!4v1755097870168!5m2!1sen!2sin"
          height="500"
          style={{ border: 0 }}
          allowFullScreen=""
          aria-hidden="false"
          tabIndex="0"
          title="Google Map"
        ></iframe>
        <div className="map-inside">
          <i className="icon_pin"></i>
          <div className="inside-widget">
            <h4>Contact Information</h4>
              <ul>
                <li><strong>Address:</strong> Srinagar, Jammu & Kashmir, India</li>
                <li><strong>Phone:</strong> +91 98765 43210</li>
                <li><strong>Email:</strong> Hello@organicKashmir.com</li>
              </ul>
          </div>
        </div>
      </div>
          </div>
         
          {/* Contact Form */}
          <div className="col-lg-6">
            <div className="contact__form">
              <h4>Contact Us</h4>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    className="form-control"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    className="form-control"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <input
                    type="text"
                    name="subject"
                    placeholder="Subject"
                    className="form-control"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <textarea
                    name="message"
                    rows="5"
                    placeholder="Your Message"
                    className="form-control"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>
                <button type="submit" className="site-btn mt-2">Send Message</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
