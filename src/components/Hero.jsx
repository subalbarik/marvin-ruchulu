import { useEffect, useState } from "react";

export default function Hero() {
  const slides = [
    "https://marvinruchulu.com/static/media/veg-pickle-combo-img.4b54cb3fa192a3dc642d.webp",
    "https://marvinruchulu.com/static/media/snacks-banner-combo.541dd7bc806a43edfb32.webp",
    "https://marvinruchulu.com/static/media/non-veg-combo.a59ddf895ebf7aeea844.webp",
    "https://marvinruchulu.com/static/media/snacks-banner-combo.541dd7bc806a43edfb32.webp"
  ];

  const [index, setIndex] = useState(0);

  // change slide every 3 seconds
  useEffect(() => {
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 8000);

    return () => clearInterval(t);
  }, [slides.length]);

  return (
    <div style={{marginTop:"150px"}}>
      <img
        src={slides[index]}
        alt="slide"
        style={{ width: "100%", height: "340px", objectFit: "cover" }}
      />
    </div>
  );
}
