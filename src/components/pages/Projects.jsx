import React from 'react'
import './projects.css'
import { useEffect } from 'react';

const Projects = () => {

  useEffect(() => {
    const windows = document.querySelectorAll('.window');
  
    windows.forEach((window, index) => {
      setTimeout(() => {
        window.classList.add('zoom-in'); 
      }, index * 100);
    });
  }, []);
  

  return (

    <div className='work'>
       <h1> Have a look at my work 💞 💻 </h1>

       <div className="work_cards">

          <div className="window">
            <img src="src\assets\cupsnchai.png" alt="" />
            <h2>CupsnChai</h2>
            
            <div className="languages">
              <span id='pink'>WordPress</span>
              <span id='purple'>CSS</span>
              <span id='yellow'>WP Bakery</span>
            </div>
            
            <br />

            <div className="btn">
              <a href='#'><i class="ri-github-fill"></i></a>
              <a href='https://cupsnchai.com/' target='_blank'><i class="ri-links-fill"></i></a>
            </div>
            
          </div>

          <div className="window">
            <img src="src\assets\web-design1.png" alt="" />
            <h2>AI Article Summarizer</h2>
            
            <div className="languages">
              <span id='pink'>React</span>
              <span id='purple'>Html</span>
              <span id='yellow'>Tailwind Css</span>
            </div>
            
            <br />

            <div className="btn">
              <a href='#'><i class="ri-github-fill"></i></a>
              <a href='#'><i class="ri-links-fill"></i></a>
            </div>
            
          </div>

          <div className="window">
            <img src="src\assets\zensory.png" alt="" />
            <h2>Zensory Sleep</h2>
            
            <div className="languages">
              <span id='pink'>WordPress</span>
              <span id='purple'>WP Bakery</span>
            </div>
            
            <br />

            <div className="btn">
              <a href='#'><i class="ri-github-fill"></i></a>
              <a href='#'><i class="ri-links-fill"></i></a>
            </div>
            
          </div>

          <div className="window">
            <img src="src\assets\PNP.png" alt="" />
            <h2>Pnp Constructions</h2>
            
            <div className="languages">
              <span id='pink'>WordPress</span>
              <span id='purple'>Elementor</span>
              <span id='yellow'>Css</span>
            </div>
            
            <br />

            <div className="btn">
              <a href='#'><i class="ri-github-fill"></i></a>
              <a href='https://pnpconstruction.co.uk/'><i class="ri-links-fill"></i></a>
            </div>
            
          </div>

          <div className="window">
            <img src="src\assets\indiana.png" alt="" />
            <h2>Indiana University</h2>
            
            <div className="languages">
              <span id='pink'>Webflow</span>
              <span id='purple'>Webflow CMS</span>
              <span id='yellow'>JavaScript</span>
            </div>
            
            <br />

            <div className="btn">
              <a href='#'><i class="ri-github-fill"></i></a>
              <a href='https://dermatrials.medicine.iu.edu/'><i class="ri-links-fill"></i></a>
            </div>
            
          </div>

          <div className="window">
            <img src="src\assets\website5.png" alt="" />
            <h2>Sushi Online Shop</h2>
            
            <div className="languages">
              <span id='pink'>Html</span>
              <span id='purple'>CSS</span>
              <span id='yellow'>JavaScript</span>
            </div>
            
            <br />

            <div className="btn">
              <a href='#'><i class="ri-github-fill"></i></a>
              <a href='#'><i class="ri-links-fill"></i></a>
            </div>
            
          </div>
          
       </div>

    </div>
  )
}

export default Projects
