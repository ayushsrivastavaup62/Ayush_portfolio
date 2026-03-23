import { useState, useCallback, useRef, useEffect } from "react";
import "./styles/Work.css";
import WorkImage from "./WorkImage";
import { MdArrowBack, MdArrowForward } from "react-icons/md";

const projects = [
  {
    title: "Airbnb Clone",
    category: "MERN Stack • Full Stack",
    tools: "Javascript, Node.js, Express.js, MongoDB, Authentication, RESTful APIs",
    image: "/images/Airbnb.png",
  },
  {
    title: "Spotify Frontend Clone",
    category: "React.js • Frontend",
    tools: "React.js, Dynamic Components, Responsive Design, Music UI",
    image: "/images/spotify.png",
  },
  {
    title: "Simon Game",
    category: "JavaScript • Interactive Game",
    tools: "HTML, CSS, JavaScript, DOM Manipulation, Game Logic",
    image: "/images/simon.png",
  },
  {
    title: "Fitness Tracker",
    category: "JavaScript • Data-Driven App",
    tools: "HTML, CSS, JavaScript, Data Visualization, Workout Logging",
    image: "/images/fitness.png",
  },
  {
    title: "Task Manager",
    category: "JavaScript • CRUD Application",
    tools: "HTML, CSS, JavaScript, State Management, Responsive Design",
    image: "/images/todo.png",
  },
];

const Work = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const handleScroll = () => {
      if (!isScrolling) {
        setIsScrolling(true);
        const scrollLeft = carousel.scrollLeft;
        const slideWidth = carousel.offsetWidth;
        const newIndex = Math.round(scrollLeft / slideWidth);
        setCurrentIndex(newIndex);
        
        setTimeout(() => setIsScrolling(false), 100);
      }
    };

    carousel.addEventListener('scroll', handleScroll);
    return () => carousel.removeEventListener('scroll', handleScroll);
  }, [isScrolling]);

  const goToSlide = useCallback(
    (index: number) => {
      if (isAnimating || isScrolling) return;
      setIsAnimating(true);
      setCurrentIndex(index);
      
      if (carouselRef.current) {
        const slideWidth = carouselRef.current.offsetWidth;
        carouselRef.current.scrollTo({
          left: index * slideWidth,
          behavior: 'smooth'
        });
      }
      
      setTimeout(() => setIsAnimating(false), 500);
    },
    [isAnimating, isScrolling]
  );

  const goToPrev = useCallback(() => {
    const newIndex =
      currentIndex === 0 ? projects.length - 1 : currentIndex - 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  const goToNext = useCallback(() => {
    const newIndex =
      currentIndex === projects.length - 1 ? 0 : currentIndex + 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>

        <div className="carousel-wrapper">
          {/* Navigation Arrows */}
          <button
            className="carousel-arrow carousel-arrow-left"
            onClick={goToPrev}
            aria-label="Previous project"
            data-cursor="disable"
          >
            <MdArrowBack />
          </button>
          <button
            className="carousel-arrow carousel-arrow-right"
            onClick={goToNext}
            aria-label="Next project"
            data-cursor="disable"
          >
            <MdArrowForward />
          </button>

          {/* Slides */}
          <div className="carousel-track-container" ref={carouselRef}>
            <div className="carousel-track">
              {projects.map((project, index) => (
                <div className="carousel-slide" key={index}>
                  <div className="carousel-content">
                    <div className="carousel-info">
                      <div className="carousel-number">
                        <h3>0{index + 1}</h3>
                      </div>
                      <div className="carousel-details">
                        <h4>{project.title}</h4>
                        <p className="carousel-category">
                          {project.category}
                        </p>
                        <div className="carousel-tools">
                          <span className="tools-label">Tools & Features</span>
                          <p>{project.tools}</p>
                        </div>
                      </div>
                    </div>
                    <div className="carousel-image-wrapper">
                      <WorkImage image={project.image} alt={project.title} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dot Indicators */}
          <div className="carousel-dots">
            {projects.map((_, index) => (
              <button
                key={index}
                className={`carousel-dot ${index === currentIndex ? "carousel-dot-active" : ""
                  }`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to project ${index + 1}`}
                data-cursor="disable"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Work;
