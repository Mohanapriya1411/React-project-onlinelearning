import React from 'react';
import './Mynew.css';
import img from "./img/i1.jpg";
import img1 from "./img/p1.jpg";
import img2 from "./img/p2.jpg";

const Mytask = () => {
  return (
    <div>
      <nav className="navbar">
        <div className="logo">PHOZOGY</div>
        <ul>
          <li><a href="#">Home</a></li>
          <li><a href="#">About</a></li>
          <li><a href="#">Services</a></li>
          <li><a href="#">Prices</a></li>
          <li><a href="#">Portfolio</a></li>
          <li><a href="#">Blog</a></li>
          <li><a href="#">Contact</a></li>
        </ul>
      </nav>

      <header className="hero a">
        <div className="hero-content">
          <center>
            <h1>PHOTOGRAPHY STUDIO
              <span style={{ fontSize: '18px', color: 'white' }}>
                Photography is a love affair with life.” “My photography is the result of being there at the right moment.
                The picture that you took with your camera is the imagination you want to create with reality.
              </span>
            </h1>
           
          </center>
        </div>
      </header>

      <section className="services b">
        <div className="service-card">
          <img src={img} alt="Shooting" />
          <h2>Shooting</h2>
          <p>
            A camera is a device that takes pictures (photographs). It uses film or electronics to make a picture
            of something. It is a tool of photography. A lens makes the image that the film or electronics "sees".
          </p>
        </div>
        <div className="service-card">
          <img src={img1} alt="Videos" />
          <h2>Videos</h2>
          <p>
            “What makes a photograph a strange invention is that its primary raw materials are light and time.”
            “Photography is a love affair with life.” “My photography is the result of being there at the right moment.”
            “The picture that you took with your camera is the imagination you want to create with reality.”.
          </p>
        </div>
        <div className="service-card">
          <img src={img2} alt="Editing" />
          <h2>Editing</h2>
          <p>
            High-quality photo and video editing to enhance your memories beautifully. The whole point of taking
            pictures is so that you don't have to explain things with words," is attributed to Harold Hayes. "In
            photography, the smallest thing can be a great subject," noted Paul Strand.
          </p>
        </div>
      </section>
    
    </div>
  );
};

export default Mytask;
