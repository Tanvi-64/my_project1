

import logo1 from '../assets/logo1.png';

function Navbar() {
  return (
    <header className="header">
      <a href="#Home" className="logo"><img src={logo1} alt="logo"/><br/><b>SNAPSOFTS</b><br/><h5>Technology Pvt.Ltd.</h5></a>
      <i className='bx bx-menu' id="menu-icon"></i>

      <nav className="navbar">
        <ul>
          <li><a href="#Home">Home</a></li>
          <li><a href="#About">About Us</a></li>

          <li className="dropdown">
            <a href="#service">Services <span className="arrow">⮟</span></a>
            <ul className="dropdownmenu">
              <li><a href="#">Design Support & Development</a></li>
              <li><a href="#">Engineering Services</a></li>
              <li><a href="#">Electronics Manufacturing Services</a></li>
              <li><a href="#">Supply Chain & Procurement Services</a></li>
              <li><a href="#">Aftermarket & Post-Sales Services</a></li>
              <li><a href="#">Testing & Certification</a></li>
            </ul>
          </li>

          <li className="dropdown">
            <a href="#industries">Industries <span className="arrow">⮟</span></a>
            <ul className="dropdownmenu">
              <li><a href="#">Automative & EV</a></li>
              <li><a href="#">IOT,Embedded & AI</a></li>
              <li><a href="#">Industrial Automation & Power Electronics</a></li>
              <li><a href="#">Aerospace & Defence</a></li>
              <li><a href="#">Healthcare & Medical</a></li>
              <li><a href="#">Railways & Transportation</a></li>
              <li><a href="#">Green Energy</a></li>
              <li><a href="#">Communication & Networking</a></li>
              <li><a href="#">Consumer Electronics</a></li>
              <li><a href="#">Smart Security & Surveillance</a></li>
            </ul>
          </li>

          <li><a href="#sustainability">Sustainability</a></li>
          <li><a href="#careers">Careers</a></li>
          <li><a href="#contact">Contact Us</a></li>

        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
