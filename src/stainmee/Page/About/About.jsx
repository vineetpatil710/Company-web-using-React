// import React, { useState, useEffect } from "react";
import "./About.css";
import  AboutStainMe from "../../Component/AboutStainMe/AboutStainMe.jsx"
import  OurMission from "../../Component/OurMission/OurMission.jsx"
import  OurVision from "../../Component/OurVision/OurVision.jsx"
import  CoreValue from "../../Component/CoreValue/CoreValue.jsx"
import  WhyChooseUs from "../../Component/WhyChooseUs/WhyChooseUs.jsx"
import  MeetTheTeem from "../../Component/MeetTheTeem/MeetTheTeem.jsx"
import  WhatWeOffer from "../../Component/WhatWeOffer/WhatWeOffer.jsx"



function About() {
  return (
    <div  className="About_Components">
    <AboutStainMe/>
    <OurMission/>
    <OurVision/>
    <CoreValue/>
    <WhyChooseUs/>
    <MeetTheTeem/>
    <WhatWeOffer/>
    </div>
  );
}

export default About;
