import "./Contact.css";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { useRef } from "react";

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_vcwvbm2",
        "template_8lfhmrp",
        form.current,
        "qRsyr_8gpg2wEqGKZ"
      )
      .then(() => {
        alert("Message sent successfully!");
        form.current.reset();
      })
      .catch((error) => {
        console.log(error);
        alert("Failed to send message.");
      });
  };

  return (
    <motion.section
  id="contact"
  className="contact"
  initial={{ opacity: 0, y: 100 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.8 }}
>
      <h2>Let's Work Together</h2>

      <p>
        Have a project in mind or just want to say hello? I'd love to hear from you.
      </p>

      <form
  className="contact-form"
  ref={form}
  onSubmit={sendEmail}
>
        <input type="text" name="from_name" placeholder="Your Name" required/>

        <input type="email" name="from_email" placeholder="Your Email" required />
        
        <input type="text" name="subject" placeholder="Subject" required />

        <textarea
        name= "message"
          rows="6"
          placeholder="Your Message"
          required
        ></textarea>

        <button type="submit">Send Message 🚀</button>
      </form>
    </motion.section>
  );
};

export default Contact;