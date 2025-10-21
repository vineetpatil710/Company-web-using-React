import React from "react";
import "./MeetTheTeem.css";

function MeetTheTeem() {
  return (
   <>
    <h1 className="OurMission_TITLE">Meet The Teem</h1>
      <div className="team-boxes">
        <div className="team-box">
          <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1974" />
          <h3>Vineet Patil</h3>
          <p>CEO & Founder</p>
        </div>
        <div className="team-box">
          <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687" />
          <h3>John Doe</h3>
          <p>Chief Technology Officer</p>
        </div>
        <div className="team-box">
          <img src="https://images.unsplash.com/photo-1522556189639-b150ed9c4330?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687" />
          <h3>Jane Smith</h3>
          <p>Head of Operations</p>
        </div>
      </div>
 </>
  );
}

export default MeetTheTeem;
