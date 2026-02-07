import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaWhatsapp,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

export default function TopBar() {
  return (
    <div className="bg-dark text-white py-2 ">
      {" "}
      <div className="container d-flex justify-content-between">
        {" "}
        <div>
          {" "}
          <span className="me-3">
            <FaPhoneAlt className="me-1" /> +91 9589581133
          </span>{" "}
          <span>
            <FaEnvelope className="me-1" /> support@marvinruchulu.com
          </span>{" "}
        </div>{" "}
        <div>
          <FaFacebook
            className="text-white bg-primary rounded-circle p-2 mx-1"
            size={32}
          />
          <FaTwitter
            className="text-white bg-info rounded-circle p-2 mx-1"
            size={32}
          />
          <FaInstagram
            className="text-white rounded-circle p-2 mx-1"
            style={{ background: "#E4405F" }}
            size={32}
          />
          <FaYoutube
            className="text-white bg-danger rounded-circle p-2 mx-1"
            size={32}
          />
          <FaWhatsapp
            className="text-white rounded-circle p-2 mx-1"
            style={{ background: "#25D366" }}
            size={32}
          />
        </div>{" "}
      </div>{" "}
    </div>
  );
}
