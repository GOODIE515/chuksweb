import React from 'react'
import { FaSearch } from "react-icons/fa";
import Subhome from './Subhome';

const Home = () => {
  return (
    <div>
      <section id='home'>
                  <div className='HOME' >
                      <div className='home-content'>
                          <div>
                              <h1>The Heart of Nigeria Home Cooking</h1>
                          </div>
      
                          <div>
                              <p> Handcraft with passion delivered with care</p>
                          </div>
      
                          <div>
                              <button>Discover What is new </button>
                          </div>
      
                          <div className='home-content2'>
                              <p><FaSearch /></p>
                              <p>What are you craving for today?</p>
                          </div>
      
                      </div>
      
                  </div>
                  <Subhome/>
              </section>
    </div>
  )
}

export default Home;
