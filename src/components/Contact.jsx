import React from "react";
import { motion } from "framer-motion";
import "./Contact.css";
import { FaEnvelope, FaLinkedin, FaGithub, FaMapMarkerAlt } from "react-icons/fa";
import avatarPic from "../assets/avatar.webp";

const SOCIALS = [
  { label: "GitHub", href: "https://github.com/NavneetKishanS", Icon: FaGithub },
  { label: "LinkedIn", href: "https://linkedin.com/in/navneet-kishan-s", Icon: FaLinkedin },
];

export default function Contact() {
  return (
    <section id="contact" className="contact-section">
      <h2 className="section-title">
        Contact
      </h2>

      <motion.div
        className="contact-card"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <div className="contact-main">
          <p className="contact-tagline">Get in touch about research, projects or collaboration.</p>

          <ul className="contact-details">
            <li className="contact-item">
              <FaEnvelope className="contact-icon" aria-hidden="true" />
              <a href="mailto:navneetkishan54@gmail.com">navneetkishan54@gmail.com</a>
            </li>
            <li className="contact-item">
              <FaMapMarkerAlt className="contact-icon" aria-hidden="true" />
              <span>Erlangen, Bavaria, Germany</span>
            </li>
          </ul>

          <div className="contact-links">
            {SOCIALS.map(({ label, href, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="contact-social">
                <Icon aria-hidden="true" />
                {label}
              </a>
            ))}
          </div>
        </div>

        <div className="contact-portrait">
          {/* decorative: the name is right below */}
          <div className="contact-portrait-art">
            <img src={avatarPic} alt="" loading="lazy" />
          </div>
          <h3 className="contact-name">Navneet Kishan Srinivasan</h3>
        </div>
      </motion.div>
    </section>
  );
}
