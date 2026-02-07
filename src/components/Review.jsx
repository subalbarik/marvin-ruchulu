import "../style/review.css";
import { FaStar, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useState } from "react";

const reviews = [
  {
    name: "Ganesh Koudagani",
    text: "I ordered tomato pickle. The taste is too good, and I've never seen that kind of tomato pickle completely different and awesome."
  },
  {
    name: "Priya Sharma",
    text: "The mango pickle reminded me of my grandmother's recipe. Perfect spice and freshness. Highly recommended!"
  },
  {
    name: "Rohit Verma",
    text: "Packaging was excellent and delivery on time. Taste feels very authentic and homemade."
  },
  {
    name: "Anjali Rao",
    text: "Best pickle brand I have tried online. Not oily, perfect balance of salt and spice."
  }
];

const Review = () => {
  const [index, setIndex] = useState(0);

  const next = () => {
    setIndex((prev) => (prev + 1) % reviews.length);
  };

  const prev = () => {
    setIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };
  return (
    <div className="testimonial-section py-4">
      <div className="container">
        <div className="row align-items-center">

          {/* Left Content */}
          <div className="col-md-6 mb-4">
            <h2 className="fw-bold mb-3">What Our Customers Say About Us</h2>
            <p className="text-muted">
              Our customers are at the heart of everything we do, and their feedback
              inspires us to keep delivering the best. From the authentic taste of our
              pickles to the reliable and timely delivery, they appreciate the quality
              and care we put into every product.
            </p>
            <p className="text-muted">
              Don’t just take our word for it — hear directly from those who enjoy the
              flavor of tradition with every order.
            </p>

            <button className="btn google-btn mt-3">
              <img
                src='data:image/jpeg;base64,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'
                alt="Google"
                width="60"
                className="me-2"
              />
              Write review in Google
            </button>
          </div>

          {/* Right Review Card */}
          <div className="col-md-6">
            <div className="review-slider">

              

              <div className="testimonial-card">
                <h5 className="fw-bold">{reviews[index].name}</h5>

                <div className="text-warning mb-2">
                  <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
                </div>

                <hr />

                <p className="text-muted">
                  {reviews[index].text}
                </p>
              </div>
              <div className="d-flex justify-content-center">
              <button className="arrow left" style={{border:"none"}} onClick={prev}>
                <FaChevronLeft />
              </button>
              <div className="dots" style={{padding:"3px"}}>
              {reviews.map((_, i) => (
                <span
                  key={i}
                  className={i === index ? "dot active" : "dot"}
                  onClick={() => setIndex(i)}
                />
              ))}
            </div>
              <button className="arrow right"style={{border:"none"}} onClick={next}>
                <FaChevronRight />
              </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Review;