import "./Home.css"
import Banner from "../../Component/Banner/Banner.jsx"
import Our_Services from "../../Component/Our_Services/Our_Services.jsx"
import AboutUs_WhyChooseUS from "../../Component/AboutUs_WhyChooseUS/AboutUs_WhyChooseUS.jsx"

import HireUs from "../../Component/HireUs/HireUs.jsx"
import OurWork from "../../Component/Our_Work/OurWork.jsx"

function HOME(){
return(
    <><Banner/>
    <Our_Services/>
    <AboutUs_WhyChooseUS/>
    <OurWork/>
    <HireUs/>
    </>                          
)
}



export default HOME