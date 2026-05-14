import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Clock,
  Phone,
  Menu,
  X,
  ArrowRight,
  CheckCircle2,
  FileText,
  UserCheck,
  Compass,
  Linkedin,
  Zap,
  Users,
  Bot,
  Star,
  Play,
  ChevronDown,
  Check,
  Instagram,
  Mail,
  MessageCircle,
  GraduationCap,
  Backpack,
  Briefcase,
  Palette,
  Terminal,
  Megaphone,
  MapPin,
  ClipboardList,
  Rocket,
  ChevronRight,
  TrendingUp,
} from "lucide-react";

const App = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      text: "The interview mastery program completely changed my perspective. I went from zero confidence to landing my first job in just 2 weeks!",
      author: "Rohan Sharma",
      role: "Software Engineer",
      avatar: "R",
    },
    {
      text: "As a fresher, I was lost. The personalized roadmap and AI tools helped me build a profile that recruiters actually noticed.",
      author: "Sneha Patel",
      role: "Marketing Intern",
      avatar: "S",
    },
    {
      text: "The mock interviews were so realistic. They pointed out mistakes I didn't even know I was making. Highly recommended!",
      author: "Aditya Verma",
      role: "Product Designer",
      avatar: "A",
    },
    {
      text: "IconsBase is not just a course, it's a mentorship ecosystem. The parent-mentor meeting was a great touch.",
      author: "Ananya Iyer",
      role: "Data Analyst",
      avatar: "An",
    },
  ];

  useEffect(() => {
    const testimonialTimer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(testimonialTimer);
  }, [testimonials.length]);

  const slides = [
    {
      id: 1,
      img: "/6.png",
      label: "Pizza priced job ready career bundle",
      eyebrow: "ICONBASE CAREER BUNDLE",
      heading: [
        { text: " YES, YOU CAN GET" },
        { text: "JOB READY", highlight: true },
        { text: "AT PRICE OF" },
        { text: "A PIZZA  🍕?", highlight: true },
      ],
      subheading:
        "Yes, you can get career-ready at just \u20b9499. Learn practical skills, resume building, interview preparation, and AI career tools that help you move faster than random online courses.",
      cta1: "Start @ \u20b9499",
      cta2: "View Career Bundle",
      features: [
        "Practical Training",
        "Resume & Interview Ready",
        "Career Growth",
        "Industry Relevant Skills",
      ],
      bottomCta:
        "Less than the cost of a pizza. More valuable than random online courses.",
      stat: { label: "Practical Training" },
      imageBadge: "One Time Investment",
    },
    {
      id: 2,
      img: "/2.png",
      label: "Before and after IconsBase career transformation",
      eyebrow: "BEFORE VS AFTER ICONSBASE",
      heading: [
        { text: "FROM CONFUSED" },
        { text: "TO INTERVIEW READY", highlight: true },
      ],
      subheading:
        "Before IconsBase: no resume, no skills, no direction. After IconsBase: strong portfolio, AI skills, interview confidence, and a clear career roadmap.",
      cta1: "Start Transformation @ \u20b9499",
      cta2: "See What You Get",
      features: [
        "Strong Portfolio",
        "AI Tools & In-Demand Skills",
        "Resume & Interview Prep",
        "Career Growth",
      ],
      bottomCta: "Invest today. Get hired tomorrow.",
      stat: { label: "Career Clarity", value: "Before > After" },
      imageBadge: "Confused to confident",
    },
    {
      id: 3,
      img: "/3.png",
      label: "Netflix price career investment bundle",
      eyebrow: "INVEST IN YOUR FUTURE",
      heading: [
        { text: "NETFLIX KE PRICE MAI" },
        { text: "CAREER BANAO", highlight: true },
      ],
      subheading:
        "Stop spending only on screen time. Invest in skills, better opportunities, and future growth with IconsBase bundles starting at \u20b9499.",
      cta1: "Start Your Journey Today",
      cta2: "View \u20b9499 Bundle",
      features: [
        "In-Demand Skills",
        "Career Growth",
        "Better Opportunities",
        "Get Hired, Earn More",
      ],
      bottomCta: "Upgrade your career, not just your screen time.",
      stat: { label: "Bundle Starts", value: "\u20b9499/-" },
      imageBadge: "Skills over screen time",
    },
  ];

  const [isPaused, setIsPaused] = useState(false);
  const [heroImagesReady, setHeroImagesReady] = useState(false);
  const heroImageSources = slides.map((slide) => slide.img).join("|");

  useEffect(() => {
    let isMounted = true;
    const imageSources = heroImageSources.split("|").filter(Boolean);

    Promise.all(
      imageSources.map(
        (src) =>
          new Promise((resolve) => {
            const image = new Image();
            image.onload = resolve;
            image.onerror = resolve;
            image.src = src;
          }),
      ),
    ).then(() => {
      if (isMounted) {
        setHeroImagesReady(true);
      }
    });

    return () => {
      isMounted = false;
    };
  }, [heroImageSources]);

  const trustTickerItems = [
    {
      icon: <UserCheck size={30} />,
      title: "Crack Interviews",
      highlight: "With Confidence",
    },
    {
      icon: <FileText size={30} />,
      title: "ATS-Friendly Resume",
      highlight: "That Gets You Noticed",
    },
    {
      icon: <Users size={30} />,
      title: "1:1 Mentorship",
      highlight: "From Industry Experts",
    },
    {
      icon: <TrendingUp size={30} />,
      title: "Practice. Feedback.",
      highlight: "Improve. Succeed.",
    },
    {
      icon: <Briefcase size={30} />,
      title: "Get Hired. Grow Fast.",
      highlight: "Build Your Career",
    },
  ];

  useEffect(() => {
    if (isPaused || !heroImagesReady) return;
    const timer = setInterval(() => {
      setCurrentSlide((activeIndex) => {
        const nextIndex = (activeIndex + 1) % slides.length;
        return nextIndex;
      });
    }, 4000);
    return () => clearInterval(timer);
  }, [heroImagesReady, isPaused, slides.length]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const activeSlide = slides[currentSlide];
  const goToSlide = (nextIndex) => {
    if (!heroImagesReady) return;
    setCurrentSlide((activeIndex) => {
      const normalizedNextIndex = (nextIndex + slides.length) % slides.length;
      return normalizedNextIndex === activeIndex
        ? activeIndex
        : normalizedNextIndex;
    });
  };
  const showPreviousSlide = () => {
    if (!heroImagesReady) return;
    setCurrentSlide((activeIndex) => {
      const nextIndex = (activeIndex - 1 + slides.length) % slides.length;
      return nextIndex;
    });
  };
  const showNextSlide = () => {
    if (!heroImagesReady) return;
    setCurrentSlide((activeIndex) => {
      const nextIndex = (activeIndex + 1) % slides.length;
      return nextIndex;
    });
  };

  return (
    <>
      {/* 1. Top Info Bar */}
      <div className="topbar">
        <div className="container">
          <div className="topbar-items">
            <div className="topbar-item">
              <Clock size={12} className="text-gold" />
              <span>Institute Visit Time: 9am–6pm, Mon–Sat</span>
            </div>
            <div className="topbar-item">
              <Phone size={12} className="text-gold" />
              <span>+91 7030400090</span>
            </div>
          </div>
          <div className="topbar-items">
            <div className="topbar-item">
              <Play size={12} className="text-gold" />
              <span>Online Batch - 5/Jan</span>
            </div>
            <div className="topbar-item">
              <Users size={12} className="text-gold" />
              <span>Offline Batch - 7/Jan</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Navbar */}
      <nav className={`navbar ${isScrolled ? "scrolled" : ""}`}>
        <div className="container">
          <a href="/" className="logo">
            <img src="/image.png" alt="IconsBase Logo" className="logo-image" />
          </a>

          <div className="nav-links">
            <a href="#home" className="nav-link">
              Home
            </a>
            <a href="#bundles" className="nav-link">
              Career Bundles
            </a>
            <a href="#why" className="nav-link">
              Why IconsBase
            </a>
            <a href="#testimonials" className="nav-link">
              Testimonials
            </a>
            <a href="#faq" className="nav-link">
              FAQ
            </a>
            <button className="btn btn-primary ml-4">Get Started @ ₹499</button>
          </div>

          <button
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu size={28} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, x: "100%" }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: "100%" }}
          className="mobile-menu"
        >
          <div className="mobile-menu-header">
            <a href="/" className="logo">
              <img
                src="/image.png"
                alt="IconsBase Logo"
                className="logo-image"
                style={{ height: "40px" }}
              />
            </a>
            <button
              className="close-btn"
              onClick={() => setMobileMenuOpen(false)}
            >
              <X size={28} />
            </button>
          </div>
          <div className="mobile-nav-links">
            <a
              href="#home"
              onClick={() => setMobileMenuOpen(false)}
              className="mobile-nav-link"
            >
              Home
            </a>
            <a
              href="#bundles"
              onClick={() => setMobileMenuOpen(false)}
              className="mobile-nav-link"
            >
              Career Bundles
            </a>
            <a
              href="#why"
              onClick={() => setMobileMenuOpen(false)}
              className="mobile-nav-link"
            >
              Why IconsBase
            </a>
            <a
              href="#testimonials"
              onClick={() => setMobileMenuOpen(false)}
              className="mobile-nav-link"
            >
              Testimonials
            </a>
            <a
              href="#faq"
              onClick={() => setMobileMenuOpen(false)}
              className="mobile-nav-link"
            >
              FAQ
            </a>
            <button
              className="btn btn-primary mt-4"
              onClick={() => setMobileMenuOpen(false)}
            >
              Get Started @ ₹499
            </button>
          </div>
        </motion.div>
      )}

      {/* 3. Hero Slider Section */}
      <section
        id="home"
        className="hero-slider"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="slider-main">
          {slides.map((slide, idx) => (
            <div
              key={slide.id}
              className={`slide-item hero-slide ${currentSlide === idx ? "active" : ""}`}
              aria-hidden={currentSlide !== idx}
            >
              <div className="container slide-content-container">
                <div className="slide-text-content">
                  <div className="slide-badge-top">
                    <Play size={14} />
                    <span>{slide.eyebrow}</span>
                  </div>

                  <h1 className="hero-poster-heading">
                    {slide.heading.map((line) => (
                      <span
                        key={line.text}
                        className={line.highlight ? "brush-highlight" : ""}
                      >
                        {line.text}
                      </span>
                    ))}
                  </h1>

                  <p className="slide-subheading">{slide.subheading}</p>

                  <div className="slide-actions">
                    <button className="btn btn-primary">
                      {slide.cta1} <ArrowRight size={18} />
                    </button>
                    <button className="btn btn-outline">{slide.cta2}</button>
                  </div>

                  <div className="slide-features">
                    {slide.features.map((feature) => (
                      <div key={feature} className="slide-feature-item">
                        <CheckCircle2 size={16} className="text-gold" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="slide-image-panel">
                  <div className="hero-image-glow"></div>
                  <div className="hero-image-card">
                    <img
                      src={slide.img}
                      alt={slide.label}
                      className="slide-hero-img"
                    />
                  </div>
                  <div className="floating-card placement-card">
                    <div className="card-icon">
                      <TrendingUp size={20} />
                    </div>
                    <div className="card-info">
                      <span className="card-label">{slide.stat.label}</span>
                      <span className="card-value">{slide.stat.value}</span>
                    </div>
                  </div>
                  <div className="floating-card price-tag">
                    <span className="tag-label">STARTING AT</span>
                    <span className="tag-price">₹499</span>
                  </div>
                  <div className="image-caption-badge">{slide.imageBadge}</div>
                </div>
              </div>
            </div>
          ))}

          {/* Slider Navigation */}
          <button
            className="slider-nav-btn prev"
            onClick={showPreviousSlide}
            aria-label="Previous hero slide"
          >
            <ArrowRight style={{ transform: "rotate(180deg)" }} size={24} />
          </button>
          <button
            className="slider-nav-btn next"
            onClick={showNextSlide}
            aria-label="Next hero slide"
          >
            <ArrowRight size={24} />
          </button>

          <div className="slider-indicators">
            {slides.map((_, idx) => (
              <button
                key={idx}
                className={`indicator-dot ${currentSlide === idx ? "active" : ""}`}
                onClick={() => goToSlide(idx)}
                aria-label={`Go to hero slide ${idx + 1}`}
              ></button>
            ))}
          </div>
        </div>

        {/* Bottom CTA Bar */}
        <div className="hero-bottom-bar">
          <div className="container">
            <div className="bottom-bar-content">
              <span>{activeSlide.bottomCta}</span>
              <ArrowRight size={20} />
            </div>
          </div>
        </div>
      </section>

      {/* Premium Trust Ticker Section */}
      <section
        className="trust-ticker-section"
        aria-label="Career trust highlights"
      >
        <div className="trust-ticker-shell">
          <div className="trust-ticker-track">
            {[...trustTickerItems, ...trustTickerItems].map((item, idx) => (
              <div className="trust-ticker-item" key={`${item.title}-${idx}`}>
                <div className="trust-icon-wrap">{item.icon}</div>
                <div className="trust-copy">
                  <span>{item.title}</span>
                  <strong>{item.highlight}</strong>
                </div>
                <span className="trust-mini-line"></span>
                <span className="trust-divider">
                  <span className="trust-dot"></span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Pain Points Section */}
      <section className="pp-section">
        <div className="pp-wrap">
          <motion.div
            className="pp-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="pp-decor" aria-hidden="true">
              <Star size={18} fill="currentColor" strokeWidth={0} />
            </span>
            <h2 className="pp-heading">
              <span className="pp-heading-main">Why Most Students Don't Get</span>
              <br />
              <span className="pp-heading-accent">Interview Calls</span>
            </h2>
            <p className="pp-sub">
              Most students work hard in college — but nobody teaches them how
              to become job-ready. That's exactly why IconsBase exists.
            </p>
          </motion.div>

          <div className="pp-main">
            <div className="pp-card-stack">
              {[
                {
                  icon: <FileText size={30} />,
                  title: "Weak resumes",
                  desc: "that get rejected in seconds",
                  img: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=700&q=80",
                },
                {
                  icon: <UserCheck size={31} />,
                  title: "No confidence",
                  desc: "while introducing themselves",
                  img: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=700&q=80",
                },
                {
                  icon: <Compass size={31} />,
                  title: "Confusion about",
                  desc: "internships & career direction",
                  img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=700&q=80",
                },
                {
                  icon: <Linkedin size={32} />,
                  title: "Poor LinkedIn &",
                  desc: "portfolio presence",
                  img: "https://images.unsplash.com/photo-1611944212129-29977ae1398c?w=700&q=80",
                },
                {
                  icon: <Users size={32} />,
                  title: "Lack of guidance",
                  desc: "from industry professionals",
                  img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=700&q=80",
                },
                {
                  icon: <Bot size={32} />,
                  title: "Not using AI tools",
                  desc: "smartly for career growth",
                  img: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=700&q=80",
                },
              ].map((card, i) => (
                <motion.div
                  key={card.title}
                  className="pp-card"
                  initial={{ opacity: 0, y: 34 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ delay: i * 0.08, duration: 0.55, ease: "easeOut" }}
                  whileHover={{ y: -6, transition: { duration: 0.2 } }}
                >
                  <div className="pp-card-text">
                    <div className="pp-card-icon" aria-hidden="true">
                      {card.icon}
                    </div>
                    <div className="pp-card-copy">
                      <h4 className="pp-card-title">{card.title}</h4>
                      <p>{card.desc}</p>
                      <div className="pp-card-line"></div>
                    </div>
                  </div>
                  <div className="pp-card-img-wrap">
                    <img
                      src={card.img}
                      alt=""
                      className="pp-card-img"
                      loading="lazy"
                    />
                    <div className="pp-card-overlay"></div>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              className="pp-visual-shell"
              initial={{ opacity: 0, y: 42 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, ease: "easeOut" }}
            >
              <div className="pp-visual-glow"></div>
              <div className="pp-connector pp-connector-1"></div>
              <div className="pp-connector pp-connector-2"></div>
              <div className="pp-connector pp-connector-3"></div>
              <img
                src="/interview-rejection-student.png"
                alt="Indian student stressed at night while checking job applications on a laptop"
                className="pp-hero-img"
              />
              {[
                { text: "Resume Not Selected", pos: "pp-float-1" },
                { text: "Application Rejected", pos: "pp-float-2" },
                { text: "Not a Match For This Role", pos: "pp-float-3" },
                { text: "We Regret To Inform You...", pos: "pp-float-4" },
              ].map((item) => (
                <div className={`pp-reject-card ${item.pos}`} key={item.text}>
                  <Mail size={16} className="pp-mail-icon" aria-hidden="true" />
                  <span>{item.text}</span>
                  <span className="pp-close-icon" aria-hidden="true">
                    <X size={17} />
                  </span>
                </div>
              ))}
              <Mail size={34} className="pp-email pp-email-1" aria-hidden="true" />
              <Mail size={26} className="pp-email pp-email-2" aria-hidden="true" />
              <Mail size={30} className="pp-email pp-email-3" aria-hidden="true" />
            </motion.div>
          </div>
        </div>
      </section>


      {/* 4. Not Just Another Course Section */}
      <section id="why" className="njac-section">
        <div className="njac-wrap">
          <motion.div
            className="njac-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="njac-decor">
              <Star size={15} /> OUR CORE FOCUS
            </div>
            <h2 className="njac-heading">
              Not Just Another <span className="njac-gold">Course</span>
            </h2>
            <p className="njac-sub">
              IconsBase focuses on implementation, mentorship, confidence, and
              real-world preparation.
            </p>
          </motion.div>

          <div className="njac-main">
            <div className="njac-card-stack">
              {[
                {
                  title: "Build professional resumes",
                  icon: <FileText size={30} />,
                  desc: "Create ATS-friendly resumes that get noticed by recruiters.",
                  img: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=700&q=80",
                },
                {
                  title: "Improve communication",
                  icon: <MessageCircle size={31} />,
                  desc: "Enhance your verbal and written skills to express with clarity.",
                  img: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=700&q=80",
                },
                {
                  title: "Use AI tools smartly",
                  icon: <Bot size={31} />,
                  desc: "Leverage the best AI tools to save time and boost productivity.",
                  img: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=700&q=80",
                },
                {
                  title: "Prepare for interviews",
                  icon: <UserCheck size={31} />,
                  desc: "Master technical, HR, and behavioral interviews with real practice.",
                  img: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=700&q=80",
                },
                {
                  title: "Gain industry exposure",
                  icon: <Briefcase size={31} />,
                  desc: "Learn from real-world projects and understand industry expectations.",
                  img: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=700&q=80",
                },
                // {
                //   title: "Build long-term direction",
                //   icon: <Compass size={31} />,
                //   desc: "Get personalized guidance to plan your career path with confidence.",
                //   img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=700&q=80",
                // },
              ].map((card, i) => (
                <motion.div
                  key={card.title}
                  className="njac-card"
                  initial={{ opacity: 0, y: 34 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ delay: i * 0.08, duration: 0.55, ease: "easeOut" }}
                  whileHover={{ y: -6, transition: { duration: 0.2 } }}
                >
                  <div className="njac-card-body">
                    <div className="njac-icon" aria-hidden="true">
                      {card.icon}
                    </div>
                    <div className="njac-card-copy-wrap">
                      <span className="njac-card-title">{card.title}</span>
                      <p className="njac-card-copy">{card.desc}</p>
                      <div className="njac-card-line"></div>
                    </div>
                  </div>
                  <div className="njac-img-wrap">
                    <img src={card.img} alt="" className="njac-img" loading="lazy" />
                    <div className="njac-img-overlay"></div>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              className="njac-visual-shell"
              initial={{ opacity: 0, y: 42 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, ease: "easeOut" }}
            >
              <div className="njac-visual-glow"></div>
              <div className="njac-orbit njac-orbit-1"></div>
              <div className="njac-orbit njac-orbit-2"></div>
              <img
                src="/enjoy.png"
                alt="Young student working confidently on a laptop at night"
                className="njac-hero-img"
              />
              {[
                { text: "Resume Ready", icon: <FileText size={28} />, pos: "njac-label-1" },
                { text: "Interview Confidence", icon: <UserCheck size={28} />, pos: "njac-label-2" },
                { text: "AI Skills", icon: <Bot size={28} />, pos: "njac-label-3" },
                { text: "Career Direction", icon: <Compass size={28} />, pos: "njac-label-4" },
              ].map((item) => (
                <div className={`njac-float-label ${item.pos}`} key={item.text}>
                  <span className="njac-float-icon" aria-hidden="true">
                    {item.icon}
                  </span>
                  <span>{item.text}</span>
                  <CheckCircle2 size={18} className="njac-check" aria-hidden="true" />
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. Perfect For Section */}
      <section className="pf-section">
        <div className="pf-orb pf-orb-l"></div>
        <div className="pf-orb pf-orb-r"></div>

        <div className="pf-wrap">
          {/* ── Hero Row: illustrations + heading ── */}
          <div className="pf-hero-row">
            <motion.div
              className="pf-illus pf-illus-left"
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <motion.span
                className="pf-badge pf-b1"
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 3 }}
              >
                📊
              </motion.span>
              <motion.span
                className="pf-badge pf-b2"
                animate={{ y: [0, 6, 0] }}
                transition={{ repeat: Infinity, duration: 3.5, delay: 0.5 }}
              >
                💬
              </motion.span>
              <motion.span
                className="pf-badge pf-b3"
                animate={{ y: [0, -5, 0] }}
                transition={{ repeat: Infinity, duration: 4, delay: 1 }}
              >
                🌱
              </motion.span>
              <div className="pf-avatar">🧑‍💻</div>
            </motion.div>

            <motion.div
              className="pf-title-block"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="pf-heading">
                Perfect <span className="pf-gold-grad">For</span>
              </h2>
              <p className="pf-sub">
                Whether you're starting your journey or scaling your career,
                <br />
                our platform is built to support your goals.
              </p>
              <div className="pf-divider">
                <span className="pf-dot"></span>
              </div>
            </motion.div>

            <motion.div
              className="pf-illus pf-illus-right"
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <motion.span
                className="pf-badge pf-b4"
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 3.2 }}
              >
                🎯
              </motion.span>
              <motion.span
                className="pf-badge pf-b5"
                animate={{ y: [0, 7, 0] }}
                transition={{ repeat: Infinity, duration: 3.8, delay: 0.3 }}
              >
                💡
              </motion.span>
              <motion.span
                className="pf-badge pf-b6"
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 4.2, delay: 0.8 }}
              >
                ✅
              </motion.span>
              <div className="pf-avatar pf-avatar-girl">👩‍💻</div>
            </motion.div>
          </div>

          {/* ── Row 1: 5 Vertical Cards ── */}
          <div className="pf-row5">
            {[
              {
                title: "College Students",
                icon: <GraduationCap size={44} />,
                desc: "Learn in-demand skills and build your future.",
              },
              {
                title: "Freshers",
                icon: <Backpack size={44} />,
                desc: "Kickstart your career with the right skills.",
              },
              {
                title: "Internship Seekers",
                icon: <Briefcase size={44} />,
                desc: "Find opportunities and gain real-world experience.",
                active: true,
              },
              {
                title: "Designers",
                icon: <Palette size={44} />,
                desc: "Bring ideas to life with powerful creative tools.",
              },
              {
                title: "Developers",
                icon: <Terminal size={44} />,
                desc: "Build, debug, and deploy with modern technology.",
              },
            ].map((c, i) => (
              <motion.div
                key={i}
                className={`pf-cv ${c.active ? "pf-cv-active" : ""}`}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ y: -10, transition: { duration: 0.2 } }}
              >
                <div
                  className={`pf-icon-box ${c.active ? "pf-icon-active" : ""}`}
                >
                  {c.icon}
                </div>
                <h4 className="pf-ct">{c.title}</h4>
                <div className="pf-ul"></div>
                <p className="pf-cd">{c.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* ── Row 2: 3 Horizontal Cards ── */}
          <div className="pf-row3h">
            {[
              {
                title: "Digital Marketing Aspirants",
                icon: <Megaphone size={48} />,
                desc: "Master strategies and grow your digital presence.",
              },
              {
                title: "Students Confused About Career Direction",
                icon: <MapPin size={48} />,
                desc: "Explore options and find the right path for you.",
              },
              {
                title: "Students Preparing for Placements",
                icon: <ClipboardList size={48} />,
                desc: "Prepare better, practice more, and get placement ready.",
              },
            ].map((c, i) => (
              <motion.div
                key={i}
                className="pf-ch"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + i * 0.15, duration: 0.5 }}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
              >
                <div className="pf-ch-icon">{c.icon}</div>
                <div className="pf-ch-body">
                  <h4 className="pf-ct">{c.title}</h4>
                  <div className="pf-ul"></div>
                  <p className="pf-cd">{c.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* ── Tagline ── */}
          <motion.div
            className="pf-tagline"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.9 }}
          >
            <Rocket size={20} />
            <span>
              For every goal. For every dreamer.{" "}
              <span className="pf-gold-grad">For you.</span>
            </span>
          </motion.div>
        </div>
      </section>

      {/* 6. Career Bundles / Pricing Section */}
      <section id="bundles" className="pricing-section">
        {/* ambient orbs */}
        <div className="pr-orb pr-orb-l"></div>
        <div className="pr-orb pr-orb-r"></div>

        <div className="pr-wrap">
          {/* Header */}
          <motion.div
            className="pr-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="pr-label">
              <Rocket size={14} /> CAREER BUNDLES FOR EVERY STAGE
            </div>
            <h2 className="pr-heading">
              Choose Your Career <span className="pr-gold">Bundle</span>
              <span className="pr-star pr-star-l">✦</span>
              <span className="pr-star pr-star-r">✦</span>
            </h2>
            <p className="pr-sub">
              Everything you need to build a high-conversion professional
              presence
              <br />
              and crack your dream interviews.
            </p>
            <h1 style={{ fontSize: "40px", fontWeight: "700", color: "#fdb514" }} >Limited Offer For May Month</h1>
          </motion.div>

          {/* Cards Grid */}
          <div className="pr-grid">
            {/* Card 1 — Interview Starter Kit */}
            <motion.div
              className="pr-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0, duration: 0.5 }}
              whileHover={{ y: -8, transition: { duration: 0.25 } }}
            >
              <div className="pr-icon-box pr-icon-purple">
                <Briefcase size={28} />
              </div>
              <h3 className="pr-plan-name">Interview Starter Kit</h3>

              <span
                style={{
                  textAlign: "center",
                  fontSize: "30px",
                  color: "#fdb514",
                  textDecoration: "line-through",
                  opacity: "0.8"
                }}

              >
                2000
                {/* ₹2000  <span style={{color: "white"}}>75 get OFF</span> */}
              </span>

              <div className="pr-price">₹499</div>
              <p className="pr-plan-desc">
                Everything a student needs to start applying confidently.
              </p>
              <ul className="pr-features">
                <li>
                  <CheckCircle2 size={16} /> 5 ATS-Friendly Resume Templates
                </li>
                <li>
                  <CheckCircle2 size={16} /> 4 Powerful Self-Introduction
                  Scripts
                </li>
                <li>
                  <CheckCircle2 size={16} /> 20 AI Tools for Students &amp; Job
                  Seekers
                </li>
                <li>
                  <CheckCircle2 size={16} /> LinkedIn Optimization Checklist
                </li>
                <li>
                  <CheckCircle2 size={16} /> HR Interview Questions PDF
                </li>
                <li>
                  <CheckCircle2 size={16} /> 7-Day Job Readiness Plan
                </li>
              </ul>
              <button className="pr-btn pr-btn-outline">@ ₹499 →</button>
              {/* <p className="pr-guarantee">
                <CheckCircle2 size={13} /> 7-Day Money Back Guarantee
              </p> */}
            </motion.div>

            {/* Card 2 — Career Launch Kit (Popular) */}

            <motion.div
              className="pr-card pr-card-popular"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.5 }}
              whileHover={{ y: -8, transition: { duration: 0.25 } }}
            >
              <div className="pr-badge pr-badge-pop"></div>
              <div className="pr-icon-box pr-icon-blue">
                <Rocket size={28} />
              </div>
              <h3 className="pr-plan-name">Career Launch Kit</h3>

              <span
                style={{
                  textAlign: "center",
                  fontSize: "30px",
                  color: "#fdb514",
                  textDecoration: "line-through",
                  opacity: "0.8"
                }}
              >
                ₹3000
              </span>


              <div className="pr-price">₹999</div>
              <p className="pr-plan-desc">
                Get personalized career direction and professional presence.
              </p>
              <ul className="pr-features">
                <li>
                  <CheckCircle2 size={16} /> Customized Resume for Your Field
                </li>
                <li>
                  <CheckCircle2 size={16} /> Personalized Career Roadmap
                </li>
                <li>
                  <CheckCircle2 size={16} /> 5 Self-Introduction Variations
                </li>
                <li>
                  <CheckCircle2 size={16} /> 30 Advanced AI Tools
                </li>
                <li>
                  <CheckCircle2 size={16} /> LinkedIn Profile Review
                </li>
                <li>
                  <CheckCircle2 size={16} /> Free Demo Class
                </li>
              </ul>
              <button className="pr-btn pr-btn-blue">Get Kit @ ₹999 →</button>
              {/* <p className="pr-guarantee">
                <CheckCircle2 size={13} /> 7-Day Money Back Guarantee
              </p> */}
            </motion.div>

            {/* Card 3 — Interview Mastery (Best Value) */}
            <motion.div
              className="pr-card pr-card-featured"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5 }}
              whileHover={{ y: -8, transition: { duration: 0.25 } }}
            >
              <div className="pr-badge pr-badge-best">⭐ </div>
              <div className="pr-icon-box pr-icon-gold">
                <Star size={28} />
              </div>
              <h3 className="pr-plan-name">Interview Mastery</h3>
              <span
                style={{
                  textAlign: "center",
                  fontSize: "30px",
                  color: "#fdb514",
                  textDecoration: "line-through",
                  opacity: "0.8"
                }}
              >
                ₹5000
              </span>
              <div className="pr-price pr-price-gold">₹1999</div>
              <p className="pr-plan-desc">
                Build confidence with mentorship and mock interviews.
              </p>
              <ul className="pr-features pr-features-gold">
                <li>
                  <CheckCircle2 size={16} /> Expert Group Mentorship
                </li>
                <li>
                  <CheckCircle2 size={16} /> Personalized Interview Strategy
                </li>
                <li>
                  <CheckCircle2 size={16} /> Mock Interview Session
                </li>
                <li>
                  <CheckCircle2 size={16} /> Salary Negotiation Basics
                </li>
                <li>
                  <CheckCircle2 size={16} /> 40 Advanced AI Tools
                </li>
                <li>
                  <CheckCircle2 size={16} /> Group Mock Interview After 7 Days
                </li>
              </ul>
              <button className="pr-btn pr-btn-gold">
                Master Prep @ ₹1999 →
              </button>
              {/* <p className="pr-guarantee pr-guarantee-gold">
                <CheckCircle2 size={13} /> 7-Day Money Back Guarantee
              </p> */}
            </motion.div>

            {/* Card 4 — Career Accelerator */}
            <motion.div
              className="pr-card pr-card-green"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
              whileHover={{ y: -8, transition: { duration: 0.25 } }}
            >
              <div className="pr-icon-box pr-icon-green">
                <TrendingUp size={28} />
              </div>
              <h3 className="pr-plan-name">Career Accelerator</h3>

              <span
                style={{
                  textAlign: "center",
                  fontSize: "30px",
                  color: "#fdb514",
                  textDecoration: "line-through",
                  opacity: "0.8"
                }}
              >
                ₹10000
              </span>
              <div className="pr-price">₹6999</div>
              <p className="pr-plan-desc">
                Someone is personally invested in your career growth.
              </p>
              <ul className="pr-features">
                <li>
                  <CheckCircle2 size={16} /> 1-on-1 Mentorship Session
                </li>
                <li>
                  <CheckCircle2 size={16} /> Parent-Mentor Meeting
                </li>
                <li>
                  <CheckCircle2 size={16} /> Career Direction Planning
                </li>
                <li>
                  <CheckCircle2 size={16} /> Monthly Progress Review
                </li>
                <li>
                  <CheckCircle2 size={16} /> Internship &amp; Portfolio Guidance
                </li>
                <li>
                  <CheckCircle2 size={16} /> Direct Industry Insights
                </li>
              </ul>
              <button className="pr-btn pr-btn-green">
                Apply Now @ ₹6999 →
              </button>
              {/* <p className="pr-guarantee">
                <CheckCircle2 size={13} /> 7-Day Money Back Guarantee
              </p> */}
            </motion.div>
          </div>

          {/* Trust Bar */}
          <motion.div
            className="pr-trust-bar"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            {[
              {
                icon: <CheckCircle2 size={22} />,
                title: "100% Trusted",
                desc: "By 5000+ Students\nReal results. Real careers.",
              },
              {
                icon: <Zap size={22} />,
                title: "Instant Access",
                desc: "Start learning right away\nafter enrollment.",
              },
              {
                icon: <Bot size={22} />,
                title: "Expert Support",
                desc: "Get help from mentors\nwhenever you need.",
              },
              {
                icon: <CheckCircle2 size={22} />,
                title: "Secure Payments",
                desc: "100% safe & secure\npayment gateway.",
              },
            ].map((t, i) => (
              <div key={i} className="pr-trust-item">
                <div className="pr-trust-icon">{t.icon}</div>
                <div>
                  <strong>{t.title}</strong>
                  <p>{t.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 7. Bundle Comparison Table */}
      <section className="compare-section">
        <motion.div
          className="compare-wrap"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          <div className="section-header">
            <h2>
              Compare <span>Bundles</span>
            </h2>
            <p>Pick the path that best fits your career goals and budget.</p>
          </div>

          <div className="comparison-wrapper">
            <table className="comparison-table">
              <thead>
                <tr>
                  <th>Features</th>
                  <th>₹499</th>
                  <th>₹999</th>
                  <th>₹1999</th>
                  <th>₹6999</th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    name: "Resume Templates",
                    checks: [true, true, true, true],
                  },
                  {
                    name: "Customized Resume",
                    checks: [false, true, true, true],
                  },
                  {
                    name: "AI Tools",
                    checks: ["20", "30", "40", "Full Stack"],
                  },
                  {
                    name: "LinkedIn Review",
                    checks: [false, true, true, true],
                  },
                  { name: "Career Roadmap", checks: [false, true, true, true] },
                  {
                    name: "Mock Interview",
                    checks: [false, false, true, true],
                  },
                  {
                    name: "Expert Mentorship",
                    checks: [false, false, "Group", "1-on-1"],
                  },
                  {
                    name: "Internship Guidance",
                    checks: [false, true, true, true],
                  },
                  {
                    name: "WhatsApp Community",
                    checks: [false, false, false, true],
                  },
                  {
                    name: "Parent-Mentor Meeting",
                    checks: [false, false, false, true],
                  },
                ].map((row, i) => (
                  <tr key={i}>
                    <td>{row.name}</td>
                    {row.checks.map((check, j) => (
                      <td key={j}>
                        {check === true ? (
                          <Check className="check-icon mx-auto" size={16} />
                        ) : check === false ? (
                          <span className="dash-icon">-</span>
                        ) : (
                          <span className="compare-value">{check}</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </section>

      {/* 8. Testimonials Section */}
      <section id="testimonials" className="section bg-white">
        <div className="container">
          <div className="section-header">
            <h2>
              What Students Say About <span>IconsBase</span>
            </h2>
            <p>
              Join hundreds of students who transformed their career journey
              with our expert guidance and tools.
            </p>
          </div>

          <div className="testimonial-slider-wrapper">
            <div className="testimonial-slider-container">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTestimonial}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.5 }}
                  className="premium-card testimonial-card active-slide"
                >
                  <div className="stars">
                    <Star size={20} fill="currentColor" />
                    <Star size={20} fill="currentColor" />
                    <Star size={20} fill="currentColor" />
                    <Star size={20} fill="currentColor" />
                    <Star size={20} fill="currentColor" />
                  </div>
                  <p className="testimonial-text">
                    "{testimonials[currentTestimonial].text}"
                  </p>
                  <div className="testimonial-author">
                    <div className="author-avatar">
                      {testimonials[currentTestimonial].avatar}
                    </div>
                    <div className="author-info">
                      <h5>{testimonials[currentTestimonial].author}</h5>
                      <p>{testimonials[currentTestimonial].role}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="slider-controls">
              {testimonials.map((_, i) => (
                <div
                  key={i}
                  className={`slider-dot ${currentTestimonial === i ? "active" : ""}`}
                  onClick={() => setCurrentTestimonial(i)}
                ></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. Why IconsBase Is Different */}
      {/* <section className="section bg-navy-light">
        <div className="container">
          <div className="section-header">
            <h2>
              Not Just Another <span>Course</span>
            </h2>
            <p>
              IconsBase focuses on implementation, mentorship, confidence, and
              real-world preparation.
            </p>
          </div>

          <div className="cards-grid grid-3">
            {[
              {
                title: "Build professional resumes",
                icon: <FileText size={32} />,
              },
              {
                title: "Improve communication",
                icon: <MessageCircle size={32} />,
              },
              { title: "Use AI tools smartly", icon: <Bot size={32} /> },
              {
                title: "Prepare for interviews",
                icon: <UserCheck size={32} />,
              },
              { title: "Gain industry exposure", icon: <Users size={32} /> },
              {
                title: "Build long-term direction",
                icon: <Compass size={32} />,
              },
            ].map((item, i) => (
              <motion.div
                className="premium-card diff-card"
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="eco-icon-wrapper mb-4">{item.icon}</div>
                <h4 className="font-semibold text-lg">{item.title}</h4>
              </motion.div>
            ))}
          </div>
        </div>
      </section> */}

      {/* 11. FAQ Section */}
      <section id="faq" className="section">
        <div className="container">
          <div className="section-header">
            <h2>
              Frequently Asked <span>Questions</span>
            </h2>
            <p>
              Everything you need to know about the IconsBase career
              transformation journey.
            </p>
          </div>

          <div className="faq-container">
            {[
              {
                q: "Is this useful for beginners?",
                a: "Yes. The program is specially designed for students and freshers to help them start from scratch.",
              },
              {
                q: "Will I get placement guarantees?",
                a: "We do not guarantee placements, but we help students become interview-ready and professionally confident, drastically increasing their chances of landing a job.",
              },
              {
                q: "How will I receive the resources?",
                a: "All resources are delivered digitally via Google Drive/WhatsApp/email immediately upon enrollment.",
              },
              {
                q: "Are the sessions online?",
                a: "Yes. Sessions are conducted online, making it accessible for everyone regardless of location.",
              },
              {
                q: "Can parents attend mentorship discussions?",
                a: "Yes. Parent-Mentor meetings are included in the ₹6999 mentorship program to ensure everyone is aligned on the career path.",
              },
            ].map((faq, i) => (
              <div
                className="faq-item premium-card"
                key={i}
                style={{ padding: 0 }}
              >
                <div
                  className="faq-question"
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                  style={{ background: "transparent", border: "none" }}
                >
                  {faq.q}
                  <ChevronDown
                    size={20}
                    className="faq-icon"
                    style={{
                      transform:
                        activeFaq === i ? "rotate(180deg)" : "rotate(0)",
                    }}
                  />
                </div>
                {activeFaq === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    className="faq-answer"
                  >
                    {faq.a}
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Final CTA */}
      <section className="section cta-section">
        <div className="cta-bg"></div>
        <div className="cta-glow"></div>
        <div className="container relative z-10">
          <div className="section-header">
            <h2 className="font-outfit font-bold">
              Your Career Growth Starts <span>Today</span> 🚀
            </h2>
            <p>
              Stop feeling confused, underconfident, or unprepared. Get
              career-ready with practical guidance, AI tools, interview
              preparation, and mentorship.
            </p>
          </div>

          <div className="cta-btns flex justify-center gap-6 mt-8">
            <button
              className="btn btn-primary"
              style={{ fontSize: "1.125rem", padding: "16px 36px" }}
            >
              Start With ₹499
            </button>
            <button
              className="btn btn-outline"
              style={{ fontSize: "1.125rem", padding: "16px 36px" }}
            >
              Talk To Our Team
            </button>
          </div>

          <div className="trust-lines mt-12 flex justify-center flex-wrap gap-8">
            <div className="trust-line flex items-center gap-2">
              <CheckCircle2 size={18} className="text-gold" /> Student Friendly
              Pricing
            </div>
            <div className="trust-line flex items-center gap-2">
              <CheckCircle2 size={18} className="text-gold" /> Career-Focused
              Learning
            </div>
            <div className="trust-line flex items-center gap-2">
              <CheckCircle2 size={18} className="text-gold" /> Practical
              Guidance
            </div>
            <div className="trust-line flex items-center gap-2">
              <CheckCircle2 size={18} className="text-gold" /> Mentorship &
              Support
            </div>
          </div>
        </div>
      </section>

      {/* 13. Footer */}
      <footer className="footer-premium">
        <div className="footer-glow"></div>
        <div className="container">
          <div className="footer-main">
            {/* Column 1: Brand */}
            <div className="footer-col brand-col">
              <div className="footer-logo-wrapper mb-6">
                {/* <div className="logo-box">
                  <span className="logo-box-text">IB</span>
                </div> */}
                <span className="logo-text">
                  Icons<span>Base</span>
                </span>
              </div>
              <p className="footer-desc">
                Helping students become interview-ready with AI tools, resume
                building, LinkedIn optimization, mock interviews, mentorship,
                and career guidance.
              </p>
              <div className="social-links mt-8">
                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn"
                >
                  <Instagram size={18} />
                </a>

                <a
                  href="https://wa.me/919999999999"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn"
                >
                  <MessageCircle size={18} />
                </a>

                <a
                  href="https://www.linkedin.com/company/iconsbasehq/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn"
                >
                  <Linkedin size={18} />
                </a>

                <a href="mailto:yourmail@gmail.com" className="social-btn">
                  <Mail size={18} />
                </a>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div className="footer-col">
              <h4 className="footer-title">Quick Links</h4>
              <ul className="footer-links">
                <li>
                  <a href="#home">
                    <ChevronRight size={14} className="text-gold" /> Home
                  </a>
                </li>
                <li>
                  <a href="#bundles">
                    <ChevronRight size={14} className="text-gold" /> Career
                    Bundles
                  </a>
                </li>
                <li>
                  <a href="#why">
                    <ChevronRight size={14} className="text-gold" /> Why
                    IconsBase
                  </a>
                </li>
                <li>
                  <a href="#testimonials">
                    <ChevronRight size={14} className="text-gold" />{" "}
                    Testimonials
                  </a>
                </li>
                <li>
                  <a href="#faq">
                    <ChevronRight size={14} className="text-gold" /> FAQ
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Career Support */}
            <div className="footer-col">
              <h4 className="footer-title">Career Support</h4>
              <ul className="footer-links support-links">
                <li>
                  <FileText size={18} className="text-gold" /> ATS Resume
                  Templates
                </li>
                <li>
                  <Linkedin size={18} className="text-gold" /> LinkedIn
                  Optimization
                </li>
                <li>
                  <UserCheck size={18} className="text-gold" /> Mock Interview
                  Practice
                </li>
                <li>
                  <Bot size={18} className="text-gold" /> AI Tools for Students
                </li>
                <li>
                  <Users size={18} className="text-gold" /> Career Mentorship
                </li>
                <li>
                  <Compass size={18} className="text-gold" /> Internship
                  Guidance
                </li>
              </ul>
            </div>

            {/* Column 4: Contact Us */}
            <div className="footer-col">
              <h4 className="footer-title">Contact Us</h4>
              <ul className="footer-contact">
                <li>
                  <Mail size={20} className="text-gold" />
                  <div>
                    <span className="label">Email</span>
                    <a href="mailto:hello@iconsbase.com">hello@iconsbase.com</a>
                  </div>
                </li>
                <li>
                  <Phone size={20} className="text-gold" />
                  <div>
                    <span className="label">Phone</span>
                    <a href="tel:+917030400090">+91 7030400090</a>
                  </div>
                </li>
                <li>
                  <MapPin size={20} className="text-gold" />
                  <div>
                    <span className="label">Location</span>
                    <span>Jaipur, Rajasthan</span>
                  </div>
                </li>
                <li>
                  <MessageCircle size={20} className="text-gold" />
                  <div>
                    <span className="label">WhatsApp</span>
                    <a href="#">Talk To Our Team</a>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <div className="footer-bottom-left">
              © 2026 IconsBase. All rights reserved.
            </div>
            <div className="footer-bottom-center">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#">Cookie Policy</a>
            </div>
            <div className="footer-bottom-right">
              <div className="credits">
                {/* <span>Side-Credited By</span> */}
                <div className="credit-logos">
                  <a
                    href="https://fabulousmedia.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="credit-logo"
                  >
                    <img src="/logo.png" alt="Fabulous Media" />
                  </a>
                  <a
                    href="https://gocommercially.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="credit-logo g-logo"
                  >
                    <img
                      src="https://play.fabulousmedia.in/sitecredit/images/gocommercially.svg"
                      alt="Go Commercially"
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default App;
