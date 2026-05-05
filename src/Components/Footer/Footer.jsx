import React from 'react';
import Facebook from "../../assets/Facebook.png"; 
import Instragram from "../../assets/Instagram.png"; 
import Twitter from "../../assets/Twitter.png"; 

const Footer = () => {
    return (
       <footer className="footer sm:footer-horizontal bg-black text-slate-400 p-10">
  <aside>
   <h2 className='text-3xl font-bold'>DigiTools</h2>
    <p >
      
      <br />
      Premium digital tools for creators,<br></br> professionals, and businesses. Work smarter <br /> with our suite of powerful tools
    </p>
  </aside>
  <nav>
    <h6 className="footer-title">Products</h6>
    <a className="link link-hover">Features</a>
    <a className="link link-hover">Pricing</a>
    <a className="link link-hover">Templated</a>
    <a className="link link-hover">Intigration</a>
  </nav>
  <nav>
    <h6 className="footer-title">Company</h6>
    <a className="link link-hover">About </a>
    <a className="link link-hover">Blog</a>
    <a className="link link-hover">Creers</a>
    <a className="link link-hover">Press kit</a>
  </nav>
  <nav>
    <h6 className="footer-title">Resources</h6>
    <a className="link link-hover">Documnetation</a>
    <a className="link link-hover">Help center</a>
    <a className="link link-hover">Community</a>
    <a className="link link-hover">Contact</a>
  </nav>
  <div>
    <h4 className='text-2xl'>Social Links</h4>
    <div className='flex '>
      <img src={Facebook} alt="/fb" />
    <img src={Instragram} alt="/fb" />
    <img src={Twitter} alt="/fb" />

    </div>
    

  </div>
</footer>
    );
};

export default Footer;