import React, { useEffect } from 'react';
import './Home.css';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  useEffect(() => { 
    const cards = document.querySelectorAll('.card');

    cards.forEach((card, index) => {
      setTimeout(() => {
        card.classList.add('zoom-in');
      }, index * 100);
    });
  }, []);

  const aboutClick = () => {
    navigate('/about');
  };

  const resumeClick = () => {
    navigate('/resume');
  };

  const projectClick = () => {
    navigate('/projects');
  };

  const contactClick = () => {
    navigate('/contact');
  };

  return (
    <>
      <div className='home'>

        <div className='card' id='about' onClick={aboutClick}>
          <div className="img_box">
            <img src="src\assets\my_img.png" alt="" />
          </div>
          <div className="text">
            <h2> Hey, I'm Ghania </h2>

            <div className="desc">
              <p> Web Developer & Illustration artist </p>
              <span>
                <i className="ri-arrow-right-double-fill"></i>
              </span>
            </div>
          </div>
        </div>

        <div className="card" id='resume' onClick={resumeClick}>
          <i className="ri-file-list-3-line"></i>
          <h2> Resume</h2>
        </div>

        <div className="card" id='project' onClick={projectClick}>
          <i className="ri-mac-line"></i>
          <h2>My Work</h2>
        </div>

        <div className="card" id='contact' onClick={contactClick}>
          <i className="ri-contacts-book-3-line"></i>
          <h2>Contact Me</h2>
        </div>

        <div className="card" id='tech'>
          <h2>My Toosl & Technologies</h2>
          <div className="icons">
            <img src="src\assets\icons\javascript.svg" alt="" />
            <img src="src\assets\icons\html.svg" alt="" />
            <img src="src\assets\icons\css.svg" alt="" />
            <img src="src\assets\icons\react.svg" alt="" />
            <img src="src\assets\icons\redux.svg" alt="" />
            <img src="src\assets\icons\sass.svg" alt="" />
            <img src="src\assets\icons\tailwindcss.svg" alt="" />
              <img src="src\assets\icons\wordpress.png" alt="" />
                <img src="src\assets\icons\woocommerce.png" alt="" />
                <img src="src\assets\icons\webflow.png" alt="" />
                <img src="src\assets\icons\illustrator.png" alt="" />
                <img src="src\assets\icons\photoshop.png" alt="" />
          </div>
        </div>

      </div>
    </>
  );
};

export default Home;
