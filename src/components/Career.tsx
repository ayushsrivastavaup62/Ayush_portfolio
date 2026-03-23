import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My Education <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech - Electronics & Communication Engineering</h4>
                <h5>Madan Mohan Malaviya University of Technology (MMMUT)</h5>
              </div>
              <h3>2023 - 2027</h3>
            </div>
            <p>
              Currently pursuing Bachelor's degree with CGPA of 7.8. Building strong foundation 
              in electronics, communication systems, and software development. Active in 
              competitive programming and full-stack development projects.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Frontend Developer Intern</h4>
                <h5>Raised Digital</h5>
              </div>
              <h3>July - Sept 2025</h3>
            </div>
            <p>
              Built production-grade website for legal services client in agile team. 
              Developed responsive UI components and improved cross-device frontend performance. 
              Refactored codebase using component-based design principles.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full Stack Developer & DSA Enthusiast</h4>
                <h5>Freelance & Personal Projects</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Building scalable web applications using MERN stack. Solving 500+ DSA problems 
              on LeetCode and GeeksforGeeks. Creating full-stack projects with modern technologies 
              and best practices. Passionate about algorithmic problem solving.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
