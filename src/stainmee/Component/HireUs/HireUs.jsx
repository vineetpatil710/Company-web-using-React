import "./HireUs.css"
import React from "react";
function HireUs(){
const handleScrollTop = () => {
  const targetElement = document.getElementById("targetElement");
  if (!targetElement) return;

  const startY = window.pageYOffset;
  const targetY = targetElement.getBoundingClientRect().top + startY-35;
  const distance = targetY - startY;
  const duration = 1000; // 1 second
  let startTime = null;

  const step = (timestamp) => {
    if (!startTime) startTime = timestamp;
    const elapsed = timestamp - startTime;
    const progress = Math.min(elapsed / duration, 1);

    window.scrollTo(0, startY + distance * progress);

    if (elapsed < duration) {
      requestAnimationFrame(step);
    }
  };

  requestAnimationFrame(step);
};

return(
<>
<button       onClick={handleScrollTop} id="scrollButton">Hire Us</button>
 <div  id="targetElement" className="contact-container">
      <h1 className="form-title">Hire Us</h1>
      <form>
        <div className="form-group">
          <label htmlFor="name">Name:</label><br />
          <input
            type="text"
            id="name"
            name="name"
            required
            placeholder="Enter your name"
          />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email:</label><br />
          <input
            type="email"
            id="email"  
            required
            placeholder="Enter your email"
            pattern='^[a-zA-Z0-9.]+@gmail\.[a-zA-z]+$'
          />
        </div>
        <div className="form-group">
          <label htmlFor="phone">Phone Number:</label><br />
          <input
            type="tel"
            id="phone"
            name="phone"
            pattern="[0-9]{10}"
            required
            placeholder="Enter your phone number"
          />
        </div>
        <div className="form-group">
          <label htmlFor="contactInfo">Contact Info:</label><br />
          <textarea
            id="contactInfo"
            name="contactInfo"
            required
            placeholder="Enter contact details..."
            rows="4"
          ></textarea>
        </div>
        <button type="submit" className="submit-btn">Submit</button>
      </form>
    </div>

</>
)
}
export default HireUs