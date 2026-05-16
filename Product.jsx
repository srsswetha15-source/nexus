function Product() {
  // Placeholder image if "profile" is not defined
  const profileImg = "https://via.placeholder.com/100";
  return (
    <div className="container">
      {/* Header */}
      <header className="header">
        <h1 className="logo">YUPRO</h1>
        <p className="tagline">Empower | Manage | Innovate</p>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-text">
          <h2>
            Redefining Construction Expertise{" "}
            <span>Through Real-World Mastery</span>
          </h2>
          <button className="btn">Explore Programs</button>
        </div>
      </section>

      {/* Content Section */}
      <section className="content-main">
        <h3>
          Professional <span>Growth Pathways</span> in Construction &
          Infrastructure
        </h3>
        <ul className="pathway-list">
          <li>1. Define Your Career Direction</li>
          <li>2. Specialize in High-Impact Industry Skills</li>
          <li>3. Achieve Industry-Ready Professional Excellence</li>
        </ul>
        <button className="outline-btn">
          Define My Career Path
        </button>
      </section>
      <div className="differentiators-wrapper">
        <section className="testimonial">
          <h4 className="testimonial-title">OUR DIFFERENTIATORS</h4>
          <ol className="testimonial-list">
            <li>long time professionals</li>
            <li>structured live Professionals</li>
            <li>industry professionals</li>
            <li>competency-based framework</li>
          </ol>
        </section>
      </div>
      <div className="training-section">
        <h5 className="heading">
          TRAININGS<br/>
          <span>INDUSTRY SPECIALISTS</span>
        </h5>
        <div className="card-content">
          <img src={profileImg} alt="Surya - Project Manager" className="profile-pic" />
          <div className="card-info">
            <h6 className="card-name">project control manager</h6>
            <p className="location">india</p>
            <p className="exp">19+ years planning control, AI</p>
            <div className="line"></div>
            <h6 className="name">surya</h6>
          </div>
        </div>
      </div>
     <div className="partner">
      <section className="partner-section">
        <h2>Industry Partnership</h2>
        <p>
          Built in collaboration with leading industry partners to deliver
          practical, real-world expertise and job-ready skills.
        </p>

        <h3>Trusted Industry Partners</h3>

        <div className="partner-list">
          <div className="card">BIM SERVAI</div>
          <div className="card">PROSUN SEVARI</div>
        </div>
      </section>

      <section className="program">
        <h3>Structured Advertisement Programs</h3>
      </section>
    </div>
    <div className="app">
  <div className="app-card">
    <img src={profileImg} alt="App Icon" className="app-img" />

    <div className="overlay">
      <div className="overlay-info">
        <span>8 WEEKS</span>
        <span>LIVE ONLINE</span>
      </div>

      <h4>Project Planning & Scheduling</h4>
      <button>View Program</button>
    </div>
  </div>
</div>
<div className="app">
  <div className="app-card">
    <img src={profileImg} alt="App Icon" className="app-img" />

    <div className="overlay">
      <div className="overlay-info">
        <span>8 WEEKS</span>
        <span>LIVE ONLINE</span>
      </div>

      <h5>addvanced data analytics for project</h5>
      <button>View Program</button>
    </div>
  </div>
</div>
   </div>  
  );
}

export default Product;