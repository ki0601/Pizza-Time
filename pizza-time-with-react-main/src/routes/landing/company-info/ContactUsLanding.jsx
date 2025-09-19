import "./company-info.css";
import { motion } from "framer-motion";
import PizzaOne from "../../../assets/images/contact-us/image-one-parallax.webp";

const ContactUsLanding = () => {
  return (
    <section
      className="homepage__company-info flex-container flex-row txt-white"
      aria-describedby="contact-title">
      <h2 id="contact-title" className="visually-hidden">
        Contact us
      </h2>
      <motion.img
        initial={{ opacity: 0, right: 100 }}
        whileInView={{ opacity: 0.8, right: 300 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 2 }}
        src={PizzaOne}
        alt=""
        aria-hidden="true"
        className="parallax company-info__img"
        loading="lazy"
      />
      <motion.img
        initial={{ opacity: 0, right: 100 }}
        whileInView={{ opacity: 0.8, right: 200 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 2 }}
        src={PizzaOne}
        alt=""
        aria-hidden="true"
        className="parallax company-info__img"
        loading="lazy"
      />
      <motion.img
        initial={{ opacity: 0, right: 50 }}
        whileInView={{ opacity: 0.8, right: 100 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 2 }}
        src={PizzaOne}
        alt=""
        aria-hidden="true"
        className="parallax company-info__img"
        loading="lazy"
      />
      <address className="company-info__details">
        <ul>
          <li>
            <h3>
              <a href="Phone No:9409744089">9409744089</a>
            </h3>
            <p>Contact us if you have any questions</p>
          </li>
          
          <li>
            <h3>Open Monday-Sunday</h3>
            <p>
              <time dateTime="10:00">10:00</time>am -{" "}
              <time dateTime="9:00">9:00</time>pm
            </p>
          </li>
        </ul>
      </address>
    </section>
  );
};

export default ContactUsLanding;
