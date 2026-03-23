import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Email</h4>
            <p>
              <a href="mailto:ayushsrivastavaup62@gmail.com" data-cursor="disable">
                ayushsrivastavaup62@gmail.com
              </a>
            </p>
            <h4>Education</h4>
            <p>B.Tech - Electronics & Communication Engineering'27</p>
            <p> <a href="https://www.mmmut.ac.in/" data-cursor="disable">Madan Mohan Malaviya University of Technology</a> </p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href="https://github.com/ayush_GitHub"
              target="_blank"
              data-cursor="disable"
              className="contact-social"
            >
              Github <MdArrowOutward />
            </a>
            <a
              href="https://twitter.com/I_am_AyushX"
              target="_blank"
              data-cursor="disable"
              className="contact-social"
            >
              Twitter <MdArrowOutward />
            </a>
            <a
              href="https://leetcode.com/"
              target="_blank"
              data-cursor="disable"
              className="contact-social"
            >
              LeetCode <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>Ayush Srivastava</span>
            </h2>
            <h5>
              <MdCopyright /> 2026 
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
