import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
         My journey <span>&</span>
          <br /> Education
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>IT Student & Programming Foundations</h4>
                <h5>Passerelles Numériques Vietnam (PNV)</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Built a strong foundation in programming logic, object-oriented programming (Python, Java), and core web fundamentals (HTML5, CSS3) 
              while developing problem-solving and teamwork skills.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Frontend & Interactive Web Developer</h4>
                <h5>Passerelles Numériques Vietnam (PNV)</h5>
              </div>
              <h3>2026</h3>
            </div>
            <p>
              Developed and deployed interactive web applications—including real-time webcam mini-apps using p5.js and MediaPipe Hands,
              plus responsive multi-page interfaces hosted on Vercel.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software Engineer</h4>
                <h5>Passerelles Numériques Vietnam (PNV)</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Collaborating in Git/GitHub workflows to build full-stack web platforms (JavaScript, PHP, SQL, REST APIs)
              and architecting software systems using UML, DFD, and Figma wireframes.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
