import React, { useState } from 'react';
import './OnlineLearning.css';
import { BrowserRouter, Link, Routes, Route } from 'react-router-dom';

// Image imports (adjust file names/paths as needed)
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
import intro5 from './img/intro5.jpg';
import intro6 from './img/intro6.jpg';
import intro7 from './img/intro7.jpg';
import intro8 from './img/intro8.jpg';
import intro9 from './img/intro9.jpg';
import home from './img/home-img-2.png';
import client1 from './img/client1.jpg';
import client2 from './img/client2.jpg';
import client3 from './img/client3.jpg';
import client4 from './img/client4.jpg';
import stu2 from './img/Stu2.webp';
import app from './img/app.png';


// Home Page Component
function Home() {
  return (
    <>
<div className='txt'>
        <div className='txt-content'>
          <p>SPECIAL DEAL FOR USERS</p>
          <h2>
            Be an expert <span className="highlight-blue"> with 1.2K + courses</span><br />
          available for <span className="highlight-green">free</span>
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
          <p>Achieve academic credentials and recognized as a professional.</p>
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

        {/* <div className="course-card">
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
        </div> */}
        <div className="course-card">
          <div className="course-card-img design-bg">
            <img src={intro3} alt="Teach Online Course" className="course-main-img intro4" />
            <span className="course-label">Design</span>
          </div>
          <div className="course-card-tags">
            <span className="course-tag expert">Expert</span>
            <span className="course-price">Only <span className="blue-price">$59</span> ph</span>
          </div>
          <h4>How To Sell In-Person Course With LearnPress</h4>
          <div className="course-card-info">
            <span>45 Students</span>
            <span>6 Lessons</span>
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
        
        <h2>CHOOSE YOUR <span className="highlight-blue">COURSE</span></h2>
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
      <div className="stats-num stats-purple">23.6K</div>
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
        "I recommend Future learn to anyone looking to learn and upskill...If you are in the job market, you might want to add a new skill or forge a new path."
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
        "Future Learn courses are always interesting and informative. They bring the classroom right to you and send you on a journey to explore new ideas and offer interesting topics."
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
  More than 60k students trust and study at EDUMA
</div>

{/* App promo section */}
<div className="mobileapp-section">
  <div className="mobileapp-content">
    <div className="mobileapp-smalltitle">Eduma Mobile App</div>
    <h2>
      Online learning is now in your<br />fingertips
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
     )
    };
// About Page Component
function About() {
  return (
    <div style={{ padding: '2rem', maxWidth: '900px', margin: 'auto' }}>
      <h1>Your gateway to <span style={{ color: '#1976d2' }}>limitless learning</span> possibilities</h1>
      <div style={{ display: 'flex', gap: '2rem', marginTop: '2rem' }}>
        <div style={{ flex: 1, border: '1px solid #eee', borderRadius: '1rem', padding: '1.5rem' }}>
          <p>
            Our platform is designed to empower individuals like you to embark on a journey of knowledge discovery and skill mastery.
            With a diverse range of courses spanning technology, business, arts, and humanities, we cater to learners of all interests and expertise levels.
            We blend innovative tech, expert educators, and a supportive community to help you reach your highest potential.
          </p>
        </div>
        <div style={{ flex: 1, border: '1px solid #eee', borderRadius: '1rem', padding: '1.5rem' }}>
          <p>
            Explore new passions, expand your horizons, or deepen your existing skills.
            Eduma offers accessible, flexible online learning tailored to your needs.
            Join our vibrant community and discover the convenience and flexibility of modern education.
          </p>
        </div>
      </div>
      <section style={{ marginTop: '2rem' }}>
        <h2>Our Story</h2>
        <p>
          Inspired by the power of education, our platform began with a vision to make quality learning accessible to all.
          From our humble roots, we've grown into a global learning hub supporting thousands of diverse learners.
        </p>
        <h2>Our Mission & Values</h2>
        <ul>
          <li>Curated curriculum by leading experts.</li>
          <li>Flexible, self-paced courses and interactive content.</li>
          <li>Innovative technologies for engaging education.</li>
          <li>Commitment to integrity, inclusivity, and community.</li>
        </ul>
        <h2>Join Us</h2>
        <p>
          Whether you're upskilling, changing careers, or pursuing passion projects, we welcome learners from all backgrounds.
          Join us to unlock your full potential in a dynamic online environment!
        </p>
      </section>
    </div>
  );
}

// Contact Page Component
function Contact() {
  const [form, setForm] = useState({ name: '', email: '', question: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: '', email: '', question: '' });
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: '2rem 1rem', maxWidth: '1100px', margin: 'auto' }}>
      <div style={{ flex: 1, marginRight: '2rem' }}>
        <h1>Your perspective is invaluable to us.<br />We eagerly await your input.</h1>
        <h3>We're Here To Help!</h3>
        <h2>Got questions or feedback?</h2>
        <p>
          Our dedicated support team is available to assist you with any inquiries or concerns you may have.
          We strive to provide prompt and helpful assistance to ensure your learning experience is seamless and enjoyable.
        </p>
        <div style={{ margin: '2rem 0' }}>
          <p><span role="img" aria-label="phone">📞</span> <strong>Call us directly?</strong><br />+1 234 567 8910</p>
          <p><span role="img" aria-label="location">📍</span> <strong>Address</strong><br />Howard Street, San Francisco</p>
          <p><span role="img" aria-label="mail">✉️</span> <strong>Email</strong><br />contact@eduma.com</p>
        </div>
      </div>
      <div style={{ flex: 1, background: '#f6f8fb', borderRadius: '1rem', padding: '2rem', minWidth: 350 }}>
        <h3>Get in touch</h3>
        {submitted ? (
          <p>Thank you for reaching out! We will get back to you soon.</p>
        ) : (
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '1rem' }}>
              <input
                name="name"
                type="text"
                placeholder="Name *"
                value={form.name}
                onChange={handleChange}
                required
                style={{ width: '100%', padding: '0.75rem', borderRadius: 6, border: '1px solid #ddd' }}
              />
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <input
                name="email"
                type="email"
                placeholder="Email *"
                value={form.email}
                onChange={handleChange}
                required
                style={{ width: '100%', padding: '0.75rem', borderRadius: 6, border: '1px solid #ddd' }}
              />
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <textarea
                name="question"
                placeholder="Question *"
                value={form.question}
                onChange={handleChange}
                required
                rows={4}
                style={{ width: '100%', padding: '0.75rem', borderRadius: 6, border: '1px solid #ddd' }}
              />
            </div>
            <button type="submit" style={{
              background: '#1976d2', color: '#fff', border: 'none', borderRadius: 6, padding: '0.75rem 1.5rem', cursor: 'pointer'
            }}>
              Send
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

const categories = [
  { name: "Photography", count: 13 },
  { name: "IT", count: 15 },
  { name: "Developer", count: 13 },
  { name: "Marketing", count: 13 },
  { name: "Health", count: 13 },
  { name: "Teaching Online", count: 14 },
  { name: "Technology", count: 3 },
  { name: "Business", count: 10 },
  { name: "Design", count: 12 }
];

const levels = [
  { name: "All Levels", count: 17 },
  { name: "Beginner", count: 1 },
  { name: "Intermediate", count: 1 },
  { name: "Expert", count: 1 }
];

const prices = [
  { name: "Free", count: 3 },
  { name: "Paid", count: 17 }
];

const courses = [
  {
    title: "Introduction LearnPress – LMS plugin",
    level: "All levels",
    price: "$55",
    students: 32,
    lessons: 0,
    category: "Business",
    img: intro1,
  },
  {
    title: "Create an LMS Website with LearnPress",
    level: "All levels",
    price: "$40",
    students: 14,
    lessons: 0,
    category: "Business",
    img: intro2,
  },
  {
    title: "How To Sell In-Person Course With LearnPress",
    level: "All levels",
    price: "Free",
    students: 70,
    lessons: 0,
    category: "Business",
    img: intro3,
  },
  {
    title: "How To Teach An Online Course",
    level: "All levels",
    price: "$69",
    students: 54,
    lessons: 0,
    category: "Business",
    img: intro4,
  },
  {
    title: "CourseThe Complete Online Teaching Masterclass",
    level: "All levels",
    price: "$50",
    students: 47,
    lessons: 0,
    category: "Business",
    img: intro5,
  },
  {
    title: "Online Course Creation Secrets",
    level: "All levels",
    price: "$39",
    students: 49,
    lessons: 0,
    category: "Design",
    img: intro6,
  }, {
    title: "Launch Your Own Online School and Increase Your Profits",
    level: "All levels",
    price: "$39",
    students: 42,
    lessons: 0,
    category: "Design",
    img: intro7,
  }, {
    title: "How To Teach Online Courses Effectively",
    level: "All levels",
    price: "$39",
    students: 58,
    lessons: 0,
    category: "Design",
    img: intro8,
  }, {
    title: "Instructional Design for Learning and Development",
    level: "All levels",
    price: "$39",
    students: 63,
    lessons: 0,
    category: "Design",
    img: intro9,
  }
  // Add other courses as needed
];

function Course() {
  return (
    <div style={{ display: 'flex', margin: '20px' }}>
      {/* Sidebar - Categories and Filters */}
      <aside style={{ minWidth: '240px', paddingRight: '40px' }}>
        <h2>Categories</h2>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {categories.map(cat => (
            <li key={cat.name} style={{ marginBottom: 8 }}>
              <input type="checkbox" /> {cat.name} <span style={{ color: "#999" }}>({cat.count})</span>
            </li>
          ))}
        </ul>
        <h3 style={{ marginTop: 24 }}>Price</h3>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {prices.map(price => (
            <li key={price.name} style={{ marginBottom: 8 }}>
              <input type="checkbox" /> {price.name} <span style={{ color: "#999" }}>({price.count})</span>
            </li>
          ))}
        </ul>
        <h3 style={{ marginTop: 24 }}>Levels</h3>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {levels.map(level => (
            <li key={level.name} style={{ marginBottom: 8 }}>
              <input type="checkbox" /> {level.name} <span style={{ color: "#999" }}>({level.count})</span>
            </li>
          ))}
        </ul>
        <div style={{ marginTop: 16 }}>
          <button style={{
            background: "#228be6",
            color: "#fff",
            border: "none",
            padding: "7px 30px",
            marginRight: 10,
            borderRadius: "4px"
          }}>Apply</button>
          <button style={{
            background: "#fff",
            color: "#000",
            border: "1px solid #ccc",
            padding: "7px 25px",
            borderRadius: "4px"
          }}>Reset</button>
        </div>
      </aside>
      {/* Main Courses Listing */}
      <main style={{ flex: 1 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '18px' }}>
          {courses.map((course, idx) => (
            <div key={idx} style={{
              width: "310px",
              border: "1px solid #eee",
              borderRadius: "12px",
              padding: "14px",
              background: "#fff"
            }}>
              <img
                src={course.img}
                alt={course.title}
                style={{
                  width: "100%",
                  height: "140px",
                  objectFit: "cover",
                  borderRadius: "8px"
                }}
              />
              <div style={{ margin: '10px 0 0 0' }}>
                <span style={{
                  padding: '3px 10px',
                  background: '#eef',
                  borderRadius: '8px',
                  fontSize: '0.8em',
                  marginRight: '8px'
                }}>{course.level}</span>
                <span style={{
                  color: '#43a047',
                  fontWeight: 'bold',
                  fontSize: '0.9em'
                }}>{course.price}</span>
                <span style={{
                  float: 'right',
                  padding: '2px 8px',
                  background: '#f5f5f5',
                  borderRadius: '8px',
                  fontSize: '0.8em'
                }}>{course.category}</span>
              </div>
              <h3 style={{ fontSize: "1.02em", margin: "9px 0" }}>{course.title}</h3>
              <div style={{ fontSize: "0.88em", color: "#444" }}>
                <span>{course.students} Students</span> | <span>{course.lessons} Lessons</span>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}



function Pages() {
  return (
    <div style={{ maxWidth: "950px", margin: "auto", padding: '2.5rem 1rem' }}>
      <div style={{ textAlign: "center", marginBottom: "1.2rem", color: "#6d7587" }}>POLICY</div>
      <h1 style={{ textAlign: "center", fontSize: "2.7rem", fontWeight: "700", marginBottom: "2rem" }}>
        Content Guidelines & Community Standards
      </h1>
      <p style={{ textAlign: "center", fontSize: "1.13rem", color: "#444", marginBottom: "2.7rem", maxWidth: 800, margin: "auto" }}>
        Welcome to [Online Education Website]! Our platform is committed to providing a safe, inclusive, and enriching learning environment for all users. To ensure the quality and integrity of our content, we have established the following content policy guidelines:
      </p>
      <ol style={{ marginLeft: "0", color: "#222", fontSize: "1.12rem" }}>
        <li style={{ marginBottom: "1.3rem" }}>
          <strong>Prohibited Content:</strong>
          <ul>
            <li><strong>Hate Speech and Discrimination:</strong> Content that promotes hatred, discrimination, or violence against individuals or groups based on race, ethnicity, religion, gender, sexual orientation, disability, or other protected characteristics is strictly prohibited.</li>
            <li><strong>Illegal or Harmful Activities:</strong> Content that promotes illegal activities, violence, self-harm, or harm to others is not allowed on our platform.</li>
            <li><strong>Inappropriate or Offensive Material:</strong> Content that is sexually explicit, obscene, or otherwise inappropriate for our educational community is prohibited.</li>
          </ul>
        </li>
        <li style={{ marginBottom: "1.3rem" }}>
          <strong>Copyright and Intellectual Property:</strong>
          <ul>
            <li><strong>Respect for Copyright:</strong> Users must respect copyright laws and intellectual property rights. Posting or sharing copyrighted material without proper authorization is not permitted.</li>
            <li><strong>Original Content:</strong> Users are encouraged to create and share original content or properly attribute sources when sharing third-party content.</li>
          </ul>
        </li>
        <li style={{ marginBottom: "1.3rem" }}>
          <strong>Academic Integrity:</strong>
          <ul>
            <li><strong>Plagiarism and Cheating:</strong> Academic dishonesty, including plagiarism, cheating, or the unauthorized use of materials or information, is strictly prohibited.</li>
            <li><strong>Credible Sources:</strong> Users should use credible sources and cite references when presenting academic work or research.</li>
          </ul>
        </li>
        <li style={{ marginBottom: "1.3rem" }}>
          <strong>User Conduct:</strong>
          <ul>
            <li><strong>Respectful Behavior:</strong> Users are expected to engage with others in a respectful and courteous manner. Harassment, bullying, or disruptive behavior will not be tolerated.</li>
            <li><strong>Compliance with Policies:</strong> Users must comply with all platform policies and guidelines, including our Terms of Service and Privacy Policy.</li>
          </ul>
        </li>
        <li style={{ marginBottom: "1.3rem" }}>
          <strong>Reporting Violations:</strong>
          <p>If you encounter content that violates our content policy guidelines, please report it to our moderation team immediately. We take all reports seriously and will take appropriate action, which may include removing the offending content and/or suspending or terminating user accounts.</p>
        </li>
        <li style={{ marginBottom: "1.3rem" }}>
          <strong>Enforcement:</strong>
          <p>Violations of our content policy may result in disciplinary action, including warnings, account suspension, or termination, depending on the severity of the offense.</p>
        </li>
        <li style={{ marginBottom: "1.3rem" }}>
          <strong>Contact Us:</strong>
          <p>
            If you have any questions or concerns about our content policy or believe that your content has been removed in error, please contact our support team for assistance.<br />
            <br />
            Thank you for being part of our educational community and helping us maintain a positive and constructive learning environment!
          </p>
        </li>
      </ol>
    </div>
  );
}
function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simple validation
    if (!form.email.includes('@')) {
      setError('Please enter a valid email.');
      return;
    }
    if (form.password.length < 5) {
      setError('Password must be at least 5 characters.');
      return;
    }
    setSubmitted(true);
    // Call backend API here if needed
  };

  return (
    <div className="login-page" style={{
      display: 'flex', justifyContent: 'center', alignItems: 'center',
      minHeight: '100vh', background: '#f6f6f9'
    }}>
      <form className="login-form" onSubmit={handleSubmit} style={{
        background: '#fff', borderRadius: 14, boxShadow: '0 4px 14px rgba(0,0,0,0.07)',
        minWidth: 340, padding: '2.2rem', display: 'flex', flexDirection: 'column', gap: 17
      }}>
        <h2 style={{ textAlign: 'center', marginBottom: 10, color: '#1976d2', fontWeight: 700 }}>
          Login to Online Learning
        </h2>
        {error && <div style={{
          background: '#ffe1e1', color: '#d81b60', padding: '0.6rem 1rem', borderRadius: 8,
          fontWeight: 500, marginBottom: 7, textAlign: 'center'
        }}>{error}</div>}
        {submitted && <div style={{ color: '#388e3c', textAlign: 'center' }}>Login successful!</div>}
        <label>
          Email
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter your email"
            style={{
              width: '100%', padding: '0.7rem 1rem', fontSize: 16,
              borderRadius: 8, border: '1px solid #dde7ef', marginTop: 4
            }}
            required
          />
        </label>
        <label>
          Password
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Enter password"
            style={{
              width: '100%', padding: '0.7rem 1rem', fontSize: 16,
              borderRadius: 8, border: '1px solid #dde7ef', marginTop: 4
            }}
            required
          />
        </label>
        <button type="submit" style={{
          background: '#1976d2', color: '#fff', border: 'none', borderRadius: 8,
          padding: '0.85rem 1rem', fontWeight: 600, fontSize: 16, marginTop: 12, cursor: 'pointer'
        }}>Log In</button>
        <div style={{ textAlign: 'center', marginTop: 11, fontSize: 14 }}>
          <a href="#forgot" style={{ color: '#1976d2', textDecoration: 'underline' }}>
            Forgot password?
          </a>
        </div>
        <div style={{ textAlign: 'center', fontSize: 13, marginTop: 2 }}>
          Don't have an account?
          <a href="#signup" style={{ color: '#1976d2', marginLeft: 6 }}>Sign up</a>
        </div>
      </form>
    </div>
  );
}

const navStyle = {
  padding: "1rem",
  background: "#f6f0f0",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  boxShadow: "0 2px 8px rgba(0,0,0,0.07)",
  fontFamily: "Segoe UI, Arial, sans-serif"
};
const logoStyle = {
  fontSize: "1.6rem",
  fontWeight: 700,
  color: "#1976d2",
  letterSpacing: "1px",
  marginRight: "2rem"
};
const linkStyle = {
  marginRight: "1.4rem",
  textDecoration: "none",
  color: "#333",
  fontSize: "1rem",
  fontWeight: 500,
  padding: "0.4rem 0.8rem",
  borderRadius: "8px",
  transition: "background 0.2s"
};
const linkActiveStyle = {
  background: "#e3eafc",
  color: "#1976d2"
};
function Buy() {
  return (
    <i class="fa-regular fa-cart-shopping"></i>
  )
}
// Main App Component with Router
function App() {
  return (
    <BrowserRouter>
    
      <nav style={navStyle}>
      <div style={logoStyle}>Online Learning</div>
      <div style={{ display: "flex", alignItems: "center" }}>
        <Link to="/" style={linkStyle}>Home</Link>
        <Link to="/course" style={linkStyle}>Course</Link>
        <Link to="/pages" style={linkStyle}>Pages</Link>
     
        <Link to="/about" style={linkStyle}>About</Link>
        <Link to="/contact" style={linkStyle}>Contact</Link>
        <Link to="/login" style={linkStyle}>Login</Link>
        <Link to="/buy" style={linkStyle}><i class="fa-solid fa-cart-shopping"></i></Link>

      </div>
    </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/course" element={<Course />} />
        <Route path="/pages" element={<Pages/>} />
        <Route path="/buy" element={<Buy/>} />
        <Route path="/login" element={<Login/>} />
        
       
      </Routes>
      
    </BrowserRouter>
  );
}

export default App;
