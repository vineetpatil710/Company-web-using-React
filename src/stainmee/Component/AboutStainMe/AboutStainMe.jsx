import React, { useState, useEffect } from "react";
import "./AboutStainMe.css";

function AboutStainMe() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const slides = [
    { id: 1, img: "https://images.pexels.com/photos/3184416/pexels-photo-3184416.jpeg" ,color: "#FF5733", text: "Building Partnerships That Inspire Growth" },
    { id: 2, img: "https://images.pexels.com/photos/669610/pexels-photo-669610.jpeg",color: "#33C1FF", text: "Turning Data into Insightful Decisions." },
    { id: 3, img: "https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg",color: "#28A745", text: "Welcome to the Digital Workspace." },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 5000);

    return () => clearInterval(interval);
  }, [currentIndex]);

  const handleNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === slides.length - 1 ? 0 : prevIndex + 1
    );
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? slides.length - 1 : prevIndex - 1
    );
  };

  return (
    <div className="carousel-container">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`slide ${index === currentIndex ? "active" : ""}`}
//           style={{ backgroundColor: slide.color }}

>           
             <img  className="AboutImage" src={slide.img} alt="About Image" />
          <div className="slide-text">{slide.text}</div>
        </div>
      ))}

      {/* Left Arrow Button */}
      <button className="arrow-button left" onClick={handlePrev}>
        ‹
      </button>

      {/* Right Arrow Button */}
      <button className="arrow-button right" onClick={handleNext}>
        ›
      </button>
    </div>
  );
}

export default AboutStainMe;
