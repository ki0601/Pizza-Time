import Visa from "../../assets/images/payment-methods/visa-icon.svg";
import MasterCard from "../../assets/images/payment-methods/mastercard-icon.svg";
import ApplePay from "../../assets/images/payment-methods/applepay-icon.svg";
import GooglePay from "../../assets/images/payment-methods/googlepay-icon.svg";

const FooterContact = () => {
  return (
    <section className="footer__contact flex-container flex-column">
      <h2>Have questions?</h2>
      <address>
        <p>
          <a href="Phone No:9409744089" aria-label="Call us at 9409744089">
            9409744089
          </a>
        </p>
        <p>
          <a
            href="mailto:parekhkishan6772@gmail.com"
            aria-label="Email us at pizza at pizzatime dot com">
            parekhkishan6772@gmail.com
          </a>
        </p>
        <p>
          <time dateTime="10:00">10:00am</time> -{" "}
          <time dateTime="9:00">9:00pm</time>
        </p>
      </address>
      <section className="footer__contact__payments">
        <h3>Accepted Payment Methods</h3>
        <ul className="footer__contact__payments-img">
          <li>
            <img
              width="50"
              height="50"
              src={Visa}
              alt="Visa credit or debit card accepted"
            />
          </li>
          <li>
            <img
              width="50"
              height="50"
              src={MasterCard}
              alt="Mastercard credit or debit card accepted"
            />
          </li>
          <li>
            <img
              width="50"
              height="50"
              src={ApplePay}
              alt="Apple Pay payment accepted"
            />
          </li>
          <li>
            <img
              width="50"
              height="50"
              className="googlepay"
              src={GooglePay}
              alt="Google Pay payment accepted"
            />
          </li>
        </ul>
      </section>
    </section>
  );
};
export default FooterContact;
