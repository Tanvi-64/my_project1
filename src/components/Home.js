import electronics1 from '../assets/electronics1.jpg';
import electronics2 from '../assets/electronics2.jpg';
import electronics3 from '../assets/electronics3.jpg';
import electronics4 from '../assets/electronics4.jpg';
import { useEffect, useState } from 'react';
function Home() {
    const [animate,setAnimate]= useState(false);
    useEffect(()=>{
        setAnimate(true);
    }, []);
    return(
      
        <div id="Home" className="home">
           <div className="bubbles">
        <div className="bubble"><img src={electronics1} alt="electronics1" /></div>
        <div className="bubble"><img src={electronics2} alt="electronics2" /></div>
        <div className="bubble"><img src={electronics3} alt="electronics3" /></div>
        <div className="bubble"><img src={electronics4} alt="electronics4" /></div>
      </div>  
        <h1>innovation Engineered.<br/>Integrated EMS for a smarter Tomorrow</h1>
        <div className="textcontainer">
        <p>SnapSofts Technology Private Limited delivers end to end EMS solutions with precision, flexibility and customer focus.<br/> From design support to production, our products support global supply chains across diverse industries. <br/>Leveraging the advancements in IoT, AI and smart manufacturing, we build intelligent solutions for a connected world. <br/>With a majority women workforce spanning from shop floor to the leadership, we champion diversity and inclusivity</p>
        </div>
       
        </div>
        

    );
}
export default Home;