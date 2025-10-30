import React, { useState } from 'react';
import './Newweb.css'; // Ensure this matches your CSS filename
import MyImage from './img/banner-learning.png';
import img1 from './img/partner-05.png';
import img2 from './img/partner-03.png';
import img3 from './img/partner-01.png';
import img4 from './img/Yahoo.png';
import img5 from './img/Monday.png';
import intro1 from './img/intro1.png';
import intro2 from './img/intro2.png';
import intro3 from './img/intro3.jpg';
import intro4 from './img/intro4.jpg';
import home from'./img/home-img-2.png'
import client1 from'./img/client1.jpg'
import client2 from'./img/client2.jpg'
import client3 from'./img/client3.jpg'
import client4 from'./img/client4.jpg'
import stu1 from'./img/stu1.webp';
import stu2 from'./img/Stu2.webp';
import stu3 from'./img/stu3.webp';
import app from'./img/app.png';


const Navbar = () => {
  const [open, setOpen] = useState('');

  const courses = [
    'Course Grid Layout 1',
    'Course Grid Layout 2',
    'Course Grid Layout More',
    'Course Grid Infinite Scroll',
    'Course List Layout'
  ];
  const pages = [
    'Gallery',
    'Events',
    'Policy',
    'Maintenance',
    'Our Instructor'
  ];

  return (
    <>
      <nav className="navbar">
        <div className="logo">OnlineLearning</div>
        <a href="#" className="nav1">Home</a>
        <div className="dropdown" onMouseEnter={() => setOpen('pages')} onMouseLeave={() => setOpen('')}>
          <button className="dropdown-btn">Pages ▼</button>
          {open === 'pages' && (
            <div className="dropdown-content">
              {pages.map((item, idx) => (
                <a key={idx} href="#" className="dropdown-item">{item}</a>
              ))}
            </div>
          )}
        </div>
        <div className="dropdown" onMouseEnter={() => setOpen('courses')} onMouseLeave={() => setOpen('')}>
          <button className="dropdown-btn">Courses ▼</button>
          {open === 'courses' && (
            <div className="dropdown-content">
              {courses.map((item, idx) => (
                <a key={idx} href="#" className="dropdown-item">{item}</a>
              ))}
            </div>
          )}
        </div>
        <a href="#" className="nav1">Elements</a>
        <a href="#" className="nav1">Blog</a>
        <a href="#" className="nav1">Backend Demo</a>
        <button className="login-btn">Login</button>
      </nav>

      <div className='txt'>
        <div className='txt-content'>
          <p>SPECIAL DEAL FOR USERS</p>
          <h2>
            Enjoy over <span className="highlight-blue">1,2K courses</span><br />
            for creatives for <span className="highlight-green">free</span>
          </h2>
          <button className="login-btn">Explore Course Package</button>
        </div>
        <div className='txt-image'>
          <img src={MyImage} alt="Banner" />
        </div>
      </div>

      <div className="rating-card running-box">
        <div className="rating-score">4.85</div>
        <div>
          <div className="rating-title">Average Rating</div>
          <div className="rating-reviews">183,406 Learner reviews</div>
        </div>
      </div>

      <div className='txt0'>
        <div className='txt1'>
          <h3>Short courses</h3>
          <p>Acquire new abilities at your own pace with our flexible online courses.</p>
        </div>
        <div className='txt1'>
          <h3>ExpertTracks</h3>
          <p>Elevate your expertise with a curated series of specialized courses.</p>
        </div>
        <div className='txt1'>
          <h3>Microcredentials</h3>
          <p>Achieve recognized professional or academic credentials.</p>
        </div>
      </div>

      <div className="partners">
        <div className="partners-headline">
          <h3>Learn with our <span className="partners-blue">Partners</span></h3>
        </div>
        <div className="partners-logos">
          <img src={img1} alt="Walmart" />
          <img src={img2} alt="Invision" />
          <img src={img3} alt="Logitech" />
          <img src={img4} alt="Yahoo" />
          <img src={img5} alt="Monday" />
        </div>
      </div>

      <div className="partners-explore-row">
        <button className="explore-btn">Explore</button>
        <span>Learn with 200+ world-class institutions and educators</span>
      </div>

      <div className="courses-headline">
        <span>OUR COURSES</span>
        <h2>Explore top <span className="highlight-blue">courses</span></h2>
      </div>

      <div className="courses-section">
        <div className="course-card">
          <div className="course-card-img health-bg">
            <img src={intro1} alt="Introduction LearnPress" className="course-main-img intro1" />
            <span className="course-label">Health</span>
          </div>
          <div className="course-card-tags">
            <span className="course-tag beginner">Beginner</span>
            <span className="course-tag free">Free</span>
          </div>
          <h4>Introduction LearnPress – LMS plugin</h4>
          <div className="course-card-info">
            <span>295 Students</span>
            <span>15 Lessons</span>
          </div>
        </div>

        <div className="course-card">
          <div className="course-card-img gray-bg">
            <img src={intro2} alt="Create LMS Website" className="course-main-img intro2" />
            <span className="course-label">IT</span>
          </div>
          <div className="course-card-tags">
            <span className="course-tag intermediate">Intermediate</span>
            <span className="course-tag free">Free</span>
          </div>
          <h4>Create an LMS Website with LearnPress</h4>
          <div className="course-card-info">
            <span>72 Students</span>
            <span>14 Lessons</span>
          </div>
        </div>

        <div className="course-card">
          <div className="course-card-img dark-bg">
            <img src={intro3} alt="Sell In-Person Course" className="course-main-img intro3" />
            <span className="course-label">Design</span>
          </div>
          <div className="course-card-tags">
            <span className="course-tag private">Private 1-1</span>
            <span className="course-tag">All levels</span>
            <span className="course-price">From <span className="blue-price">$39</span> incl. tax</span>
          </div>
          <h4>How To Sell In-Person Course With LearnPress</h4>
          <div className="course-card-info">
            <span>In-Person workshop, Edinburgh</span>
            <span>8 Students</span>
            <span>11 Lessons</span>
          </div>
        </div>

        <div className="course-card">
          <div className="course-card-img design-bg">
            <img src={intro4} alt="Teach Online Course" className="course-main-img intro4" />
            <span className="course-label">Design</span>
          </div>
          <div className="course-card-tags">
            <span className="course-tag expert">Expert</span>
            <span className="course-price">Only <span className="blue-price">$69</span> ph</span>
          </div>
          <h4>How To Teach An Online Course</h4>
          <div className="course-card-info">
            <span>32 Students</span>
            <span>0 Lessons</span>
          </div>
        </div>
      </div>

      <div className="categories-section">
        <span className="categories-subtitle">CHOOSE FROM ANY THESE</span>
        <h2>Courses <span className="highlight-blue">categories</span></h2>
        <div className="categories-list">
          <span className="category-chip">Business</span>
          <span className="category-chip">Design</span>
          <span className="category-chip">Developer</span>
          <span className="category-chip">Health</span>
          <span className="category-chip">IT</span>
          <span className="category-chip">Marketing</span>
          <span className="category-chip">Photography</span>
          <span className="category-chip">Teaching Online</span>
          <span className="category-chip">Technology</span>
        </div>
      </div>

      <div className="packages-section">
        <span className="packages-subtitle">OUR PACKAGE</span>
        <h2>Explore top <span className="highlight-blue">packages</span></h2>
        <div className="packages-list">
          <div className="package-card">
            <div className="package-visual package-blue"></div>
            <div className="package-meta-row">
              <span className="package-meta package-meta-qty">3 Courses Included</span>
            </div>
            <div className="package-description">
              Master Your Mindset: Unleashing the Power Within
            </div>
          </div>
          <div className="package-card">
            <div className="package-visual package-blue1"></div>
            <div className="package-meta-row">
              <span className="package-meta package-meta-qty">4 Courses Included</span>
            </div>
            <div className="package-description">
              From Zero to Hero: The Ultimate Entrepreneurial Blueprint
            </div>
          </div>
          <div className="package-card">
            <div className="package-visual package-green">
              <div className="package-author"></div>
            </div>
            <div className="package-meta-row">
              <span className="package-meta package-meta-qty">5 Courses Included</span>
            </div>
            <div className="package-description">
              Holistic Wellness: Nourish Your Body, Mind, and Soul
            </div>
          </div>
        </div>
      </div>
      <div className="premium-hero-section">
  <div className="premium-hero-left">
    <div className="premium-hero-subtitle">PREMIUM LEARNING</div>
    <h1 className="premium-hero-title">
      State of the art e-Learning<br />
      <span className="premium-hero-highlight">Experience</span>
    </h1>
    <div className="premium-hero-cards">
      <div className="premium-hero-card premium-hero-card-active">
        <div className="premium-hero-card-head">
          <strong>Learn at your own pace</strong>
          <span className="premium-card-toggle">–</span>
        </div>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
        </p>
      </div>
      <div className="premium-hero-card">
        <div className="premium-hero-card-head">
          <strong>Learn from the best professionals</strong>
          <span className="premium-card-toggle">+</span>
        </div>
      </div>
      <div className="premium-hero-card">
        <div className="premium-hero-card-head">
          <strong>Share knowledge and ideas</strong>
          <span className="premium-card-toggle">+</span>
        </div>
      </div>
    </div>
  </div>
  <div className="premium-hero-right">
    <img src={home}alt="eLearning Hero" className="premium-hero-img" />
    {/* Add decorative blue dots with CSS or as a background SVG, or add extra markup if needed */}
  </div>
</div>
<div className="stats-section">
  <div className="stats-cards">
    <div className="stats-card">
      <div className="stats-num stats-green">58.6K</div>
      <div className="stats-label">Student enrolled</div>
    </div>
    <div className="stats-card">
      <div className="stats-num stats-blue">38.6K</div>
      <div className="stats-label">Class completed</div>
    </div>
    <div className="stats-card">
      <div className="stats-num stats-yellow">98.9%</div>
      <div className="stats-label">Satisfaction rate</div>
    </div>
    <div className="stats-card">
      <div className="stats-num stats-purple">236K</div>
      <div className="stats-label">Top instructors</div>
    </div>
  </div>
</div>

<div className="instructor-portfolio-grid">
  {/* Card 1 */}
  <div className="instructor-portfolio-card">
    <img src={client1} alt="Instructor Name" />
    <div className="instructor-portfolio-details">
      <div>
        <span className="instructor-portfolio-stats">0 Students</span>
        <span className="instructor-portfolio-stats">0 Courses</span>
      </div>
      <button className="portfolio-btn">View Portfolio</button>
    </div>
  </div>
  {/* Repeat Card 2-4 as needed */}
  <div className="instructor-portfolio-card">
    <img src={client2} alt="Instructor Name" />
    <div className="instructor-portfolio-details">
      <div>
        <span className="instructor-portfolio-stats">0 Students</span>
        <span className="instructor-portfolio-stats">0 Courses</span>
      </div>
      <button className="portfolio-btn">View Portfolio</button>
    </div>
  </div>
  <div className="instructor-portfolio-card">
    <img src={client3} alt="Instructor Name" />
    <div className="instructor-portfolio-details">
      <div>
        <span className="instructor-portfolio-stats">0 Students</span>
        <span className="instructor-portfolio-stats">0 Courses</span>
      </div>
      <button className="portfolio-btn">View Portfolio</button>
    </div>
  </div>
  <div className="instructor-portfolio-card">
    <img src={client4} alt="Instructor Name" />
    <div className="instructor-portfolio-details">
      <div>
        <span className="instructor-portfolio-stats">0 Students</span>
        <span className="instructor-portfolio-stats">0 Courses</span>
      </div>
      <button className="portfolio-btn">View Portfolio</button>
    </div>
  </div>
</div>
<div className="testimonials-section">
  <div className="testimonials-title">
    <div className="testimonials-subtitle">STUDENTS SAY</div>
    <h2>
      <span className="testimonials-blue">Satisfaction</span> is always present
    </h2>
  </div>
  <div className="testimonials-grid">
    {/* Testimonial 1 */}
    <div className="testimonial-card">
      <div className="testimonial-header">
        <img src={stu2} alt="Student" className="testimonial-avatar" />
        <div>
          <div className="testimonial-name">Pensive-Tesla</div>
          <div className="testimonial-role">1,2k Student</div>
        </div>
      </div>
      <div className="testimonial-body">
        Very interesting course. I loved the calmness over it all. I learned a lot about the use of colors. Green is never just green and white is never just white. Thank you!
      </div>
      <div className="testimonial-rating">
        <span>★★★★★</span>
      </div>
    </div>
    {/* Testimonial 2 */}
    <div className="testimonial-card">
      <div className="testimonial-header">
        <img src={stu2} alt="Student" className="testimonial-avatar" />
        <div>
          <div className="testimonial-name">Pensive-Tesla</div>
          <div className="testimonial-role">1,2k Student</div>
        </div>
      </div>
      <div className="testimonial-body">
        "I recommend Futurelearn to anyone looking to learn and upskill...If you are in the job market, you might want to add a new skill or forge a new path."
      </div>
      <div className="testimonial-rating">
        <span>★★★★★</span>
      </div>
    </div>
    {/* Testimonial 3 */}
    <div className="testimonial-card">
      <div className="testimonial-header">
        <img src={stu2} alt="Student" className="testimonial-avatar" />
        <div>
          <div className="testimonial-name">Pensive-Tesla</div>
          <div className="testimonial-role">1,2k Student</div>
        </div>
      </div>
      <div className="testimonial-body">
        "FutureLearn courses are always interesting and informative. They bring the classroom right to you and send you on a journey to explore new ideas and offer interesting topics."
      </div>
      <div className="testimonial-rating">
        <span>★★★★★</span>
      </div>
    </div>
  </div>
</div>
{/* Trust badge + caption row */}
<div className="mobileapp-trust-row">
  <span className="mobileapp-trust-badge">Trust</span>
  More than 10,000 students trust and study at EDUMA
</div>

{/* App promo section */}
<div className="mobileapp-section">
  <div className="mobileapp-content">
    <div className="mobileapp-smalltitle">Eduma Mobile App</div>
    <h2>
      Online learning now in your<br />fingertips
    </h2>
    <div className="store-buttons">
      <a href="#" className="store-btn appstore">
        <img src="appstore.png" alt="App Store" />
        Download on the App Store
      </a>
      <a href="#" className="store-btn googleplay">
        <img src="googleplay.png" alt="Google Play" />
        Get it on Google Play
      </a>
    </div>
  </div>
  <div className="mobileapp-phone">
    <img src={app} alt="Eduma App" />
    {/* Add decorative background as a styled div or SVG if needed */}
  </div>
</div>
<div className="footer-newsletter">
  <h2>Sign up to receive our latest updates</h2>
  <form className="footer-newsletter-form">
    <input type="email" placeholder="Your email here" />
    <button type="submit">Subscribe</button>
  </form>
</div>
<div className="footer-main">
  <div className="footer-cols">
    {/* Column 1: Contact */}
    <div className="footer-col">
      <h4>Get in touch</h4>
      <div className="footer-contact">
        <div className="footer-contact-item">
          <span className="footer-icon">📞</span>
          <div>
            <div className="footer-contact-title">Call us directly?</div>
            <div className="footer-contact-value">+1 234 567 8910</div>
          </div>
        </div>
        <div className="footer-contact-item">
          <span className="footer-icon">📍</span>
          <div>
            <div className="footer-contact-title">Address</div>
            <div className="footer-contact-value">Howard Street, San Francisco</div>
          </div>
        </div>
        <div className="footer-contact-item">
          <span className="footer-icon">✉️</span>
          <div>
            <div className="footer-contact-title">Email</div>
            <div className="footer-contact-value">contact@eduma.com</div>
          </div>
        </div>
      </div>
    </div>
    {/* Column 2: Help */}
    <div className="footer-col">
      <h4>Need some help?</h4>
      <ul>
        <li>FAQs</li>
        <li>Contact</li>
      </ul>
    </div>
    {/* Column 3: Popular subjects */}
    <div className="footer-col">
      <h4>Popular subjects</h4>
      <ul>
        <li>Developer</li>
        <li>Marketing</li>
        <li>Business</li>
        <li>Design</li>
      </ul>
    </div>
    {/* Column 4: Social */}
    <div className="footer-col">
      <h4>Need some help?</h4>
      <div className="footer-social">
        <div>
          <span className="footer-social-icon"><i class="fa-brands fa-youtube"></i></span> Youtube <span className="footer-social-sub">2,3M Subcribe</span>
        </div>
        <div>
          <span className="footer-social-icon"><i class="fa-brands fa-facebook"></i></span> Facebook <span className="footer-social-sub">2,3M Subcribe</span>
        </div>
        <div>
          <span className="footer-social-icon"><i class="fa-brands fa-instagram"></i></span> Instagram <span className="footer-social-sub">2,3M Subcribe</span>
        </div>
        <div>
          <span className="footer-social-icon"><i class="fa-brands fa-x-twitter"></i></span> Twitter <span className="footer-social-sub">2,3M Subcribe</span>
        </div>
      </div>
    </div>
  </div>
</div>
<div className="footer-bottom">
  <span className="footer-logo">EDUMA</span>
  <a href="#">Terms of use</a>
  <a href="#">Privacy policy</a>
  <a href="#">Cookies policy</a>
  <span>© 2025 Eduma. All rights reserved.</span>
  {/* Right-side: language/currency pickers (not functional here) */}
  <select className="footer-select"><option>English</option></select>
  <select className="footer-select"><option>USD</option></select>
</div>

    </>
  );
};

export default Navbar;
