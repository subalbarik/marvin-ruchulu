import "../style/footer.css";
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube, FaWhatsapp } from "react-icons/fa";

const Footer = () => {
  const scrollTo = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };
  return (
    <footer className="main-footer pt-5 pb-3">
      <div className="container">
        <div className="row">

          {/* About */}
          <div className="col-md-3 mb-4">
            <h5>About Us</h5>
            <hr />
            <p>
              We are dedicated to providing high-quality products crafted with care
              and tradition. Explore our selection of pickles, sweets, snacks,
              and spices made with authentic ingredients.
            </p>
          </div>

          {/* Categories */}
          <div className="col-md-3 mb-4">
            <h5>Categories</h5>
            <hr />
            <ul className="footer-list">
              <li onClick={() => scrollTo("pickles")}>Veg Pickles</li>
              <li onClick={() => scrollTo("pickles")}>Non Veg Pickles</li>
              <li onClick={() => scrollTo("sweets")}>Sweets</li>
              <li onClick={() => scrollTo("snacks")}>Snacks</li>
              <li onClick={() => scrollTo("spices")}>Spices</li>
              <li onClick={() => scrollTo("podis")}>Podis</li>
              <li onClick={() => scrollTo("combos")}>Combos</li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="col-md-3 mb-4">
            <h5>Quick Links</h5>
            <hr />
            <ul className="footer-list">
              <li>Wishlist</li>
              <li>About Us</li>
              <li>Privacy Policy</li>
              <li>Terms & Conditions</li>
              <li>Shipping Policy</li>
              <li>Refund Policy</li>
            </ul>
            <span className="fssai">FSSAI: 13625002000249</span>
          </div>

          {/* Contact */}
          <div className="col-md-3 mb-4">
            <h5>Contact Us</h5>
            <hr />
            <p>
              H-NO:105/1, Vill: Desharajpalle,<br />
              Mdl: Kamalapur, Dist: Hanamkonda,<br />
              Telangana, Pincode: 505101
            </p>
            <p>Phone: (+91) 958 958 11 33</p>
            <p>Email: support@marvinruchulu.com</p>
          </div>

        </div>

        {/* Bottom */}
        <div className="footer-bottom d-flex justify-content-between align-items-center mt-4 pt-3">
          <p className="mb-0">
            © 2026 MAARVIN NETWORKS PRIVATE LIMITED. All Rights Reserved.
          </p>

          <div className="social-icons">
            <FaFacebookF />
            <FaTwitter />
            <FaInstagram />
            <FaYoutube />
            <FaWhatsapp />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;