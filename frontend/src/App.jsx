import React, { useEffect, useState, useRef, useCallback } from 'react';
import ChatWidget from './components/ChatWidget';
import './index.css';

const Counter = ({ target, duration = 2000, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const countRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (countRef.current) {
      observer.observe(countRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let start = 0;
    const end = parseFloat(target.replace(/,/g, ''));
    if (start === end) return;

    let totalMiliseconds = duration;
    let incrementTime = (totalMiliseconds / end) * 5;

    let timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [isVisible, target, duration]);

  const formatNumber = (num) => {
    if (target.includes('.')) return num.toFixed(1);
    return num.toLocaleString();
  };

  return <span ref={countRef}>{formatNumber(count)}{suffix}</span>;
};

const featureSlides = [
  {
    title: "Why Japan?",
    text: "Ranked among the safest countries in the world with a rich cultural heritage and advanced technology. A perfect destination for global thinkers.",
    image: "/images/why-japan.jpg"
  },
  {
    title: "Why JUE?",
    text: 'Focused on "Practical Economics." Learn from industry leaders and gain hands-on experience in Japan\'s major economic hubs.',
    image: "/images/why-jue.jpg"
  },
  {
    title: "Career & Placement",
    text: "Our dedicated career center ensures a 96%+ success rate, with specialized support for international students looking to work in Japan.",
    image: "/images/career-jue.jpg"
  },
  {
    title: "Japanese Language",
    text: "Comprehensive support programs to help you achieve JLPT N2 and beyond, integrated directly into your academic journey.",
    image: "/images/language-jue.jpg"
  },
  {
    title: "Accommodation",
    text: "Modern, safe, and affordable student dormitories located within minutes of our urban campuses in Tokyo, Fukuoka, and Kobe.",
    image: "/images/accommodation-jue.jpg"
  },
  {
    title: "Scholarships",
    text: "Generous tuition reduction schemes for international students and access to MEXT/JASSO prestigious funding opportunities.",
    image: "/images/scholarship-jue.jpg"
  }
];

const FeatureSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [animState, setAnimState] = useState('idle');

  useEffect(() => {
    const timer = setInterval(() => {
      setAnimState('exit');
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % featureSlides.length);
        setAnimState('enter');
        setTimeout(() => setAnimState('idle'), 50);
      }, 500);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index) => {
    if (index === currentIndex) return;
    setAnimState('exit');
    setTimeout(() => {
      setCurrentIndex(index);
      setAnimState('enter');
      setTimeout(() => setAnimState('idle'), 50);
    }, 500);
  };

  const slide = featureSlides[currentIndex];
  const animClass = animState === 'exit' ? 'slide-exit' : animState === 'enter' ? 'slide-enter' : 'slide-idle';

  return (
    <div className="feature-slider">
      <div className={`feature-slider-box ${animClass}`}>
        <div className="feature-slider-text">
          <h2>{slide.title}</h2>
          <p>{slide.text}</p>
          <div className="feature-slider-dots">
            {featureSlides.map((_, index) => (
              <span
                key={index}
                className={`feature-dot ${index === currentIndex ? 'active' : ''}`}
                onClick={() => goToSlide(index)}
              />
            ))}
          </div>
        </div>
        <div className="feature-slider-image">
          <img src={slide.image} alt={slide.title} />
        </div>
      </div>
    </div>
  );
};

const highlightData = [
  {
    title: "STATIO Shibuya",
    desc: "Modern student lounge and creative space in the heart of Tokyo's trendiest district.",
    image: "/images/why-japan.jpg",
    tag: "TOKYO"
  },
  {
    title: "Blue Rose Project",
    desc: "Student-led public relations project promoting JUE energy through dance and performance.",
    image: "/images/jue-students.jpg",
    tag: "CULTURE"
  },
  {
    title: "International Library",
    desc: "Multilingual research facilities and collaborative study zones for global scholars.",
    image: "/images/why-jue.jpg",
    tag: "ACADEMICS"
  },
  {
    title: "Fukuoka Campus",
    desc: "Our main campus surrounded by nature, offering a serene environment for focused learning.",
    image: "/images/scholarship-jue.jpg",
    tag: "FUKUOKA"
  },
  {
    title: "Kobe Sannomiya",
    desc: "Urban campus in the vibrant port city of Kobe with access to Japan's business network.",
    image: "/images/career-jue.jpg",
    tag: "KOBE"
  }
];

const HighlightCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [direction, setDirection] = useState('next');
  const timerRef = useRef(null);

  const startAutoPlay = useCallback(() => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setDirection('next');
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentIndex(prev => (prev + 1) % highlightData.length);
        setIsAnimating(false);
      }, 400);
    }, 4500);
  }, []);

  useEffect(() => {
    startAutoPlay();
    return () => clearInterval(timerRef.current);
  }, [startAutoPlay]);

  const goTo = (index) => {
    if (index === currentIndex) return;
    setDirection(index > currentIndex ? 'next' : 'prev');
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentIndex(index);
      setIsAnimating(false);
      startAutoPlay();
    }, 400);
  };

  const goNext = () => {
    setDirection('next');
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentIndex(prev => (prev + 1) % highlightData.length);
      setIsAnimating(false);
      startAutoPlay();
    }, 400);
  };

  const goPrev = () => {
    setDirection('prev');
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentIndex(prev => (prev - 1 + highlightData.length) % highlightData.length);
      setIsAnimating(false);
      startAutoPlay();
    }, 400);
  };

  const getVisibleCards = () => {
    const cards = [];
    for (let i = -1; i <= 1; i++) {
      const idx = (currentIndex + i + highlightData.length) % highlightData.length;
      cards.push({ ...highlightData[idx], position: i, idx });
    }
    return cards;
  };

  const animClass = isAnimating
    ? direction === 'next' ? 'carousel-slide-out-left' : 'carousel-slide-out-right'
    : direction === 'next' ? 'carousel-slide-in-right' : 'carousel-slide-in-left';

  return (
    <div className="highlight-carousel">
      <div className="carousel-track">
        {getVisibleCards().map((card) => (
          <div
            key={card.idx}
            className={`carousel-card ${card.position === 0 ? 'card-active' : 'card-side'} ${card.position === 0 ? animClass : ''}`}
          >
            <div className="card-image-wrapper">
              <img src={card.image} alt={card.title} />
              <div className="card-overlay" />
            </div>
            <div className="card-content">
              <span className="card-tag">{card.tag}</span>
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="carousel-controls">
        <button className="carousel-arrow carousel-prev" onClick={goPrev} aria-label="Previous">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6" /></svg>
        </button>
        <div className="carousel-dots">
          {highlightData.map((_, i) => (
            <span
              key={i}
              className={`carousel-dot ${i === currentIndex ? 'active' : ''}`}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
        <button className="carousel-arrow carousel-next" onClick={goNext} aria-label="Next">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6" /></svg>
        </button>
      </div>
    </div>
  );
};

const App = () => {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="app">
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">
          <h1>JUE</h1>
          {/* <img src="https://www.jue.ac.jp/wp/wp-content/themes/jue-re/img/logo-sp.svg" alt="JUE Logo" /> */}
        </div>
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#features">Why JUE</a></li>
          <li><a href="#highlights">Highlights</a></li>
          <li><a href="#mentors">Mentors</a></li>
          <li><a href="#faq">FAQ</a></li>
          <li><a href="#inquiry">Inquiry</a></li>
        </ul>
      </nav>

      {/* Hero Section */}
      <header className="hero">
        <div className="hero-content animate-in">
          <h1>Study in Japan</h1>
          <p>Build Your Global Career with Japan University Of Economics</p>
        </div>
      </header>

      {/* Quick Links Bar */}
      <section className="quick-links animate-in">
        <div className="link-box">COURSES</div>
        <div className="link-box">ADMISSIONS</div>
        <div className="link-box">SCHOLARSHIPS</div>
        <div className="link-box">CAMPUS LIFE</div>
      </section>

      {/* About Section */}
      <section className="about reveal" id="about">
        {/* <h2 style={{ color: '#003B6F', marginBottom: '30px', fontSize: '2.5rem' }}>Our Heritage</h2> */}
        <p>
          Established in 1956, the Tsuzuki Education Group is one of Japan's most prestigious academic institutions. With campuses in <strong>Fukuoka, Tokyo Shibuya, and Kobe</strong>, JUE offers a unique blend of traditional economics and modern creative fields like eSports and Anime Management.
        </p>
      </section>

      {/* Stats Section */}
      <section className="stats reveal">
        <div className="stat-item">
          <h3>Enrollment</h3>
          <div className="number">
            <Counter target="6289" suffix="+" />
          </div>
          <p style={{ fontSize: '0.8rem', opacity: 0.7 }}>Students from 20+ Countries</p>
        </div>
        <div className="stat-item">
          <h3>Global Ranking</h3>
          <div className="number">
            #<Counter target="2" />
          </div>
          <p style={{ fontSize: '0.8rem', opacity: 0.7 }}>In International Student Ratio</p>
        </div>
        <div className="stat-item">
          <h3>Career Success</h3>
          <div className="number">
            <Counter target="96.3" suffix="%" />
          </div>
          <p style={{ fontSize: '0.8rem', opacity: 0.7 }}>Job Placement Rate</p>
        </div>
      </section>

      {/* Community Row Header [NEW] */}
      <section className="community-cta reveal">
        <h2 className="community-home-text">Community That Feels Like Home</h2>
      </section>

      {/* Why JUE / Why Japan Slider */}
      <section className="reveal" id="features">
        <FeatureSlider />
      </section>

      {/* Campus Highlights Section */}
      <section className="highlights reveal" id="highlights">
        <h2 className="highlights-title">Campus Highlights</h2>
        <p className="highlights-subtitle">Discover our world-class facilities across Japan</p>
        <HighlightCarousel />
      </section>

      {/* Mentors Section */}
      <section className="mentors reveal" id="mentors">
        <h2>Connect with Mentors & Students</h2>
        <p>Learn from those who have walked the path before you.</p>
        <div className="mentor-flex">
          <div className="mentor-card">
            <div className="mentor-img" style={{ background: 'url(/images/career.png) center/cover' }}></div>
            <h4>Career Mentors</h4>
            <p style={{ fontSize: '0.8rem' }}>Direct guidance from industry-aligned faculty.</p>
          </div>
          <div className="mentor-card">
            <div className="mentor-img" style={{ background: 'url(/images/basketball.png) center/cover' }}></div>
            <h4>Student Leaders</h4>
            <p style={{ fontSize: '0.8rem' }}>Get insights about campus life from peers.</p>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="video-section reveal">
        <h2>Experience JUE Life</h2>
        <div className="video-container">
          <iframe 
            width="100%" 
            height="100%" 
            src="https://www.youtube.com/embed/tB1vYUFAn5I" 
            title="JUE University Life" 
            frameBorder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowFullScreen
          ></iframe>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq reveal" id="faq">
        <div className="faq-container">
          <h2 style={{ textAlign: 'center', marginBottom: '40px', color: '#003B6F' }}>Common Questions</h2>
          <div className="faq-item">
            <div className="faq-question">Are there vegetarian/halal food options? <span>+</span></div>
            <div className="faq-answer">Yes, our cafeteria and local urban campuses are surrounded by diverse dining options, and we provide guidance for students with specific dietary needs.</div>
          </div>
          <div className="faq-item">
            <div className="faq-question">What is the safety level in Japan? <span>+</span></div>
            <div className="faq-answer">Japan is consistently ranked as one of the safest countries globally. Students can safely travel and live even late at night.</div>
          </div>
          <div className="faq-item">
            <div className="faq-question">Can I work part-time while studying? <span>+</span></div>
            <div className="faq-answer">International students are generally allowed to work up to 28 hours per week with a permit, offering great opportunities for cultural immersion.</div>
          </div>
        </div>
      </section>

      {/* Apply Now CTA */}
      <section className="apply-cta reveal">
        <h2>Ready to Begin Your Journey?</h2>
        <p>Join the next generation of global leaders at Japan University of Economics.</p>
        <button className="apply-btn">APPLY FOR ADMISSIONS</button>
      </section>

      {/* Institutional Redesigned Footer [MODIFIED/ENHANCED] */}
      <footer className="enhanced-footer" id="inquiry">
        <div className="footer-grid">
          <div className="footer-col">
            <h4>Campus Locations</h4>
            <ul>
              <li><strong>Fukuoka</strong>: Dazaifu City, Gojo</li>
              <li><strong>Tokyo Shibuya</strong>: Sakuragaoka-cho</li>
              <li><strong>Kobe Sannomiya</strong>: Kumoidori, Chuo-ku</li>
              <li><a href="https://www.jue.ac.jp/access/" target="_blank">Access Map & Directions</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Admissions</h4>
            <ul>
              <li><a href="https://www.jue.ac.jp/for_applicant/" target="_blank">Enrollment Info</a></li>
              <li><a href="https://www.jue.ac.jp/en/ADMISSION/Scholarship.html" target="_blank">Scholarships</a></li>
              <li><a href="https://www.jue.ac.jp/group/" target="_blank">Tsuzuki Education Group</a></li>
              <li><a href="https://www.jue.ac.jp/sitemap/" target="_blank">Site Map</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Student Support</h4>
            <ul>
              <li><a href="https://www.jue.ac.jp/en/CAMPUSLIFE/Student_Support.html" target="_blank">International Center</a></li>
              <li><a href="https://www.jue.ac.jp/privacy/" target="_blank">Privacy Policy</a></li>
              <li><a href="https://www.jue.ac.jp/inquiry/" target="_blank">General Inquiry</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Connect With Us</h4>
            <div className="social-icons">
              <a href="https://www.jue.ac.jp/facebook/" target="_blank" className="social-icon">FB</a>
              <a href="https://www.jue.ac.jp/twitter/" target="_blank" className="social-icon">TW</a>
              <a href="https://www.jue.ac.jp/line/" target="_blank" className="social-icon">LN</a>
              <a href="https://www.jue.ac.jp/instagram/" target="_blank" className="social-icon">IG</a>
            </div>
            <p style={{ fontSize: '0.8rem', marginTop: '20px', opacity: 0.6 }}>
              Institutional Knowledge Base for Global Students.
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 Japan University of Economics. All rights reserved.</p>
        </div>
      </footer>

      {/* Floating Chat Advisor */}
      <ChatWidget />
    </div>
  );
};

export default App;
