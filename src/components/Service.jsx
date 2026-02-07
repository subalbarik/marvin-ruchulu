import "../style/service.css";

const Footer = () => {
  return (
    <div className="footer-service py-4">
      <div className="container">
        <div className="row text-center text-md-start align-items-center">

          {/* Free Shipping */}
          <div className="col-md-3 col-6 mb-3">
            <div className="d-flex align-items-center service-box">
              
              <img src="https://marvinruchulu.com/static/media/services-one.3871955abbc2663f38f9.webp" alt="" />
              <div className="ms-3">
                <h6 className="mb-1 fw-bold">Free Shipping</h6>
                <span>Based on Locations</span>
              </div>
            </div>
          </div>

          {/* Secure Payment */}
          <div className="col-md-3 col-6 mb-3">
            <div className="d-flex align-items-center service-box">
              <img src="https://marvinruchulu.com/static/media/services-two.f3fcbe9c8d3ebd35d247.webp" alt="" />
              <div className="ms-3">
                <h6 className="mb-1 fw-bold">Secure Payment</h6>
                <span>100% secure payment</span>
              </div>
            </div>
          </div>

          {/* Support */}
          <div className="col-md-3 col-6 mb-3">
            <div className="d-flex align-items-center service-box">
                <img src="https://marvinruchulu.com/static/media/services-three.16362842957e6bee9bd1.webp" alt="" />
              <div className="ms-3">
                <h6 className="mb-1 fw-bold">24/7 Support</h6>
                <span>Free Customer Service</span>
              </div>
            </div>
          </div>

          {/* Satisfaction */}
          <div className="col-md-3 col-6 mb-3">
            <div className="d-flex align-items-center service-box">
                <img src="https://marvinruchulu.com/static/media/services-four.7a001cb79f0f29b620c4.webp" alt="" />
              <div className="ms-3">
                <h6 className="mb-1 fw-bold">100% Satisfaction</h6>
                <span>Homemade Taste</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Footer;