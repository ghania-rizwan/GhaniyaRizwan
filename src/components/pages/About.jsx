import React from 'react'
import './About.css'
import { useEffect } from 'react';

const About = () => {

  useEffect(() => {
    const mainHeading = document.querySelector('.main-heading');
    const paragraphs = document.querySelectorAll('.about p');
    const icons = document.querySelectorAll('.icons');

    mainHeading.classList.add('zoom-in');

    paragraphs.forEach((paragraph, index) => {
      setTimeout(() => {
        paragraph.classList.add('zoom-in');
      }, index * 100);
    });

    icons.forEach((icon, index) => {
      setTimeout(() => {
        icon.classList.add('zoom-in');
      }, index * 100);
    });
  }, []);
   

  return (
    <div className='about'>
      <h1 className='main-heading'> About Me </h1>
      <p>
        I am Ghania Rizwan. A self taught web developer and illustrator 💻.I was interested in computers from childhood,so I persued my career in software development. I don't like to be language specific, I love working 🔨💡 in different languages and tools and exploring new stuff 🚀.
         <br /><br /><br />
        Here are some technologies I am good at:
      </p>
      <div className="icons">
                <img src="src\assets\icons\javascript.svg" alt="" />
                <img src="src\assets\icons\html.svg" alt="" />
                <img src="src\assets\icons\css.svg" alt="" />
                <img src="src\assets\icons\sass.svg" alt="" />
                <img src="src\assets\icons\wordpress.png" alt="" />
                <img src="src\assets\icons\woocommerce.png" alt="" />
                <img src="src\assets\icons\webflow.png" alt="" />
                <img src="src\assets\icons\illustrator.png" alt="" />
                <img src="src\assets\icons\photoshop.png" alt="" />

       </div>
    </div>
  )
}

export default About
