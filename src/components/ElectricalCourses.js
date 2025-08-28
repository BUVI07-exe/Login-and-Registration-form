import React from 'react';
import './ElectricalCourses.css';

const ElectricalCourses = ({ onLogout, currentUser }) => {
  const courses = [
    {
      id: 1,
      title: "Basic Electrical Engineering",
      description: "Learn fundamental concepts of electrical circuits, Ohm's law, Kirchhoff's laws, and basic circuit analysis techniques.",
      duration: "8 weeks",
      difficulty: "Beginner",
      topics: ["DC Circuits", "AC Circuits", "Circuit Analysis", "Power Systems"],
      image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=400&h=250&fit=crop"
    },
    {
      id: 2,
      title: "Power Electronics",
      description: "Master the design and analysis of power electronic converters, inverters, and motor drives for modern applications.",
      duration: "10 weeks",
      difficulty: "Intermediate",
      topics: ["Power Diodes", "Thyristors", "DC-DC Converters", "Motor Control"],
      image: "https://images.unsplash.com/photo-1607706189992-eae578626c86?w=400&h=250&fit=crop"
    },
    {
      id: 3,
      title: "Electrical Machine Design",
      description: "Comprehensive study of electrical machines including transformers, motors, and generators with practical design examples.",
      duration: "12 weeks",
      difficulty: "Advanced",
      topics: ["Transformer Design", "Motor Windings", "Magnetic Circuits", "Cooling Systems"],
      image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400&h=250&fit=crop"
    },
    {
      id: 4,
      title: "Control Systems Engineering",
      description: "Learn to design and analyze feedback control systems for electrical and electronic applications.",
      duration: "9 weeks",
      difficulty: "Intermediate",
      topics: ["Transfer Functions", "PID Controllers", "Stability Analysis", "Root Locus"],
      image: "https://images.unsplash.com/photo-1517420704952-d9f39e95b43e?w=400&h=250&fit=crop"
    },
    {
      id: 5,
      title: "Renewable Energy Systems",
      description: "Explore solar, wind, and other renewable energy technologies with focus on grid integration and storage solutions.",
      duration: "10 weeks",
      difficulty: "Intermediate",
      topics: ["Solar PV Systems", "Wind Turbines", "Energy Storage", "Grid Integration"],
      image: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=400&h=250&fit=crop"
    },
    {
      id: 6,
      title: "Digital Electronics & Microcontrollers",
      description: "Master digital logic design and microcontroller programming for embedded electrical systems.",
      duration: "8 weeks",
      difficulty: "Beginner",
      topics: ["Digital Logic", "Microcontrollers", "Embedded C", "PCB Design"],
      image: "https://images.unsplash.com/photo-1517420704952-d9f39e95b43e?w=400&h=250&fit=crop"
    },
    {
      id: 7,
      title: "High Voltage Engineering",
      description: "Study high voltage generation, measurement techniques, and insulation coordination in power systems.",
      duration: "11 weeks",
      difficulty: "Advanced",
      topics: ["HV Generation", "Insulation Coordination", "Lightning Protection", "Testing Methods"],
      image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400&h=250&fit=crop"
    },
    {
      id: 8,
      title: "Smart Grid Technologies",
      description: "Learn about modern electrical grid technologies including IoT, automation, and demand response systems.",
      duration: "9 weeks",
      difficulty: "Intermediate",
      topics: ["Smart Meters", "Grid Automation", "IoT Integration", "Demand Response"],
      image: "https://images.unsplash.com/photo-1607706189992-eae578626c86?w=400&h=250&fit=crop"
    },
    {
      id: 9,
      title: "Electrical Safety & Standards",
      description: "Comprehensive coverage of electrical safety practices, codes, and standards for professional applications.",
      duration: "6 weeks",
      difficulty: "Beginner",
      topics: ["NEC Codes", "Safety Procedures", "Grounding", "Arc Flash Analysis"],
      image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=400&h=250&fit=crop"
    },
    {
      id: 10,
      title: "Industrial Automation & PLCs",
      description: "Master programmable logic controllers and industrial automation systems used in manufacturing.",
      duration: "10 weeks",
      difficulty: "Intermediate",
      topics: ["PLC Programming", "SCADA Systems", "HMI Design", "Industrial Networks"],
      image: "https://images.unsplash.com/photo-1517420704952-d9f39e95b43e?w=400&h=250&fit=crop"
    }
  ];

  return (
    <div className="courses-container">
      <header className="courses-header fixed-header">
        <div className="header-content">
          <div className="logo-section">
            <div className="eee-logo">
              <span className="logo-text">EEE</span>
              <span className="logo-subtitle">Electrical & Electronic Engineering</span>
            </div>
          </div>
          
          <div className="header-actions">
            <button className="logout-btn" onClick={onLogout}>
              <i className="logout-icon">↗</i>
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="courses-main">
        {currentUser && (
          <div className="welcome-message">
            <h2>Welcome, {currentUser.username}!</h2>
            <p>We're glad to have you here. Explore our electrical engineering courses and start your learning journey.</p>
          </div>
        )}
        <div className="courses-hero">
          <h1>Electrical Engineering Courses</h1>
          <p>Explore our comprehensive collection of electrical engineering courses designed for all skill levels</p>
        </div>

        <div className="courses-grid">
          {courses.map(course => (
            <article key={course.id} className="course-card">
              <div className="course-image">
                <img src={course.image} alt={course.title} />
                <span className={`difficulty-badge ${course.difficulty.toLowerCase()}`}>
                  {course.difficulty}
                </span>
              </div>
              
              <div className="course-content">
                <h3 className="course-title">{course.title}</h3>
                <p className="course-description">{course.description}</p>
                
                <div className="course-meta">
                  <span className="duration">
                    <i className="icon-clock">⏱</i>
                    {course.duration}
                  </span>
                </div>

                <div className="course-topics">
                  <h4>Key Topics:</h4>
                  <ul>
                    {course.topics.map((topic, index) => (
                      <li key={index}>{topic}</li>
                    ))}
                  </ul>
                </div>

                <button className="enroll-btn">Enroll Now</button>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
};

export default ElectricalCourses;
