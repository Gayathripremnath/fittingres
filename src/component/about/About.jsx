import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className='about'>
      <h1 className='heading'>
        ABOUT <span>US</span>
      </h1>

      <div className='row'>
        <div className='vid-cont'>
          <video 
            src="https://videos.pexels.com/video-files/6716616/6716616-sd_640_360_30fps.mp4" 
            loop 
            muted 
            autoPlay
          />
          <h3>VELORA</h3>
        </div>

        <div className='content'>
          <h3 className='choose'>WHY CHOOSE US?</h3>
          <p>
            At Velora, we believe that every dress tells a story. Whether you're dressing for a special occasion or everyday elegance, our curated collection offers timeless, stylish dresses crafted with quality fabrics and attention to detail.
          </p></div>
        <div className='conte1'>
          <h3 className='our'>OUR MISSION</h3>
          <p>
            To empower women with elegant and comfortable dresses that enhance their confidence and celebrate their individuality.
          </p>

          <h3 className='our'>OUR VISION</h3>
          <p>
            To be a leading destination for fashion-forward dress lovers who seek a blend of classic styles and contemporary trends.
          </p>

          <h3 className='our'>OUR VALUES</h3>
          <ul className='our-l'>
            <li>Quality Craftsmanship: We prioritize superior fabric and finishing in every dress.</li>
            <li>Customer Delight: Providing exceptional shopping experiences is our passion.</li>
            <li>Inclusivity: Fashion that embraces all shapes, sizes, and styles.</li>
            <li>Sustainability: Committed to ethical sourcing and environmentally-friendly practices.</li>
          </ul>
            </div>
        </div>
      
      </div>
  );
};

export default About;
