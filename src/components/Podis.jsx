import { podis } from "../data/podis";
import { useState } from "react";
import { FaHeart, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "../style/product.css";
import "../style/podis.css"

export default function Podis({ title, desc }) {
  const weights = ["250g", "500g", "1kg"];

  const [startIndex, setStartIndex] = useState(0);

  const perView = 4;

  const maxIndex = podis.length - perView;

  const visible = podis.slice(startIndex, startIndex + perView);

  return (
    <div className="podis">
    <div className="container py-5">
      <div className="row align-items-center mb-3 ">
        {/* LEFT TEXT */}
        <div className="col-md-9">
          <h3 className="mb-4 text-light">{title}</h3>

          {desc && <p className="text-light mb-0">{desc}</p>}
        </div>

        {/* RIGHT BUTTON */}
        <div className="col-md-3 text-md-end mt-2 mt-md-0">
          <button className="btn btn-yellow text-light" >Explore All →</button>
        </div>
      </div>

      {/* podis */}
      <div className="row ">
        {visible.map((p) => (
          <div className="col-md-3" key={p.id}>
            <ProductCard product={p} weights={weights} />
          </div>
        ))}
      </div>

      {/* SLIDING ARROW + DOTS */}
      <div className="d-flex justify-content-center align-items-center gap-3 mt-3">
        {/* PREVIOUS */}
        <button
          className="arrow-btn text-light"
          disabled={startIndex === 0}
          onClick={() => setStartIndex((i) => i - 1)}
        >
          <FaChevronLeft />
        </button>

        {/* DOTS BASED ON POSSIBLE POSITIONS */}
        {Array.from({ length: maxIndex + 1 }).map((_, i) => (
          <span
            key={i}
            className={`dot ${startIndex === i ? "active-dot" : ""}`}
          ></span>
        ))}

        {/* NEXT */}
        <button
          className="arrow-btn text-light"
          disabled={startIndex === maxIndex}
          onClick={() => setStartIndex((i) => i + 1)}
        >
          <FaChevronRight />
        </button>
      </div>
    </div>
    </div>
  );
}

function ProductCard({ product, weights }) {
  const [selected, setSelected] = useState("250g");
  const [liked, setLiked] = useState(false);

  return (
    <div className="product-card p-3 bg-light">
      <img src={product.image} className="w-100 product-img" />

      <h6 className="mt-2">{product.name}</h6>

      {/* WEIGHT BUTTONS */}
      <div className="d-flex gap-2 my-2">
        {weights.map((w) => (
          <button
            key={w}
            className={`weight-btn ${selected === w ? "active" : ""}`}
            onClick={() => setSelected(w)}
          >
            {w}
          </button>
        ))}
      </div>

      <p>
        Starts From:
        <span className="text-danger fw-bold ms-1">
          ₹{product.price[selected]}
        </span>
      </p>

      {/* CART + WISHLIST */}
      <div className="d-flex gap-2">
        <button className="btn btn-danger flex-grow-1">Add to Cart</button>

        <button
          className="btn btn-outline-danger"
          onClick={() => setLiked(!liked)}
        >
          <FaHeart className={liked ? "text-success" : "#a37777"} />
        </button>
      </div>
    </div>
  );
}
