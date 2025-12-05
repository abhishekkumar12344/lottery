import React from 'react'
import './Contact.css'

const Contact = () => (
  <section className="container page contact-page" data-aos="fade-up">
    <h2>Contact Us</h2>
    <p>Email: support@luckify.com</p>
    <p>Phone: +91 12345 67890</p>
    <p>Address: 123 Lottery Lane, Mumbai, India</p>
    <iframe 
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.123456789!2d72.8777!3d19.0760!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c63c0f0!2sMumbai!5e0!3m2!1sen!2sin!4v1600000000000" 
      width="100%" height="300" style={{border:0}} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
    ></iframe>
  </section>
)

export default Contact
