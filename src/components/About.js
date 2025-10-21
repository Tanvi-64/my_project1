import {useState} from "react";
function About() {
    const [showmore, setshowmore] = useState(false);
  return (
    <section id="About" className="about">
      <h1><b>About Us</b></h1>
       <div className="textcontainer1">
        <p>SnapSofts Technology Pvt.Ltd is a leading integrated Electronics Manufacturing Services company based in Pune, Maharashtra, established in 2008. We specialize in Printed Circuit Board Assemblies, Box Build Assemblies, Electromechanical Modules, and System Integration, offering flexible, end to end solutions that span the entire product lifecycle—from design support and development to procurement, manufacturing, testing, and final delivery.
        {showmore && (
            <span className="moretext">Our state-of-the-art facility in Pune is equipped with world-class assembly lines and advanced automation, enabling us to deliver global-quality products to a wide range of industries including Automotive and EV, Industrial, Defence and Aerospace, Railways, IoT, and Healthcare. We are embracing the future of manufacturing by integrating AI-driven quality systems and smart production techniques to enhance efficiency, traceability, and responsiveness. With a highly skilled and diverse workforce, including a majority women team across both leadership and operational levels, we place strong emphasis on inclusion, flexibility, and customer focus. We believe in building long-term partnerships with our customers, grounded in transparency, trust, and ethical business practices. Our commitment to excellence is reflected in our global certifications, including IATF 16949, ISO 9001, ISO 14001, and ISO 13485. At CEM Electromech, we are deeply committed to Environmental, Social, and Governance (ESG) principles. We prioritize energy efficiency, waste reduction, and responsible sourcing to minimize environmental impact, while actively engaging in community-focused CSR initiatives and maintaining transparent business practices across our value chain.</span>
        )}
        </p>

        <button 
          className="readmorebtn"
          onClick={() => setshowmore(!showmore)}
        >
            {showmore ? "Read Less" : "Read More"}

        </button>
        </div>
    </section>
  );
}

export default About;
