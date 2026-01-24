import './App.css'

import heroPool from './assets/hero-pool.jpeg'
import dividerMountain from './assets/divider-mountain.png'
import sun from './assets/sun.png'
import day1 from './assets/day1.png'
import day2 from './assets/day2.png'
import day3 from './assets/day3.png'
import day4 from './assets/day4.png'
import day5 from './assets/day5.png'

function App() {

  return (
    <main>
      {/* HERO */}
      <section className="hero">
        <div className="hero-left"> 
         <div className="sun-top">                 
            <img src={sun} alt="" />
          </div>
          <div className="ibiza-text">
            <h1>Ibiza 2026</h1>
            <h2>Buddy Moon</h2>
          </div>
        </div>
        <div className="hero-right">
          <img src={heroPool} alt="Hotel Malaquita" />
        </div>
      </section>

      {/* INTRO */}
      <section className="intro">
        <div className='intro-left'>
        </div>
        <div className='intro-right'>
          <div>
            <p>Imagine starting your day with sunrise yoga, aligning your breath to the sound of waves.</p>
            <p>Imagine wandering through pine-scented trails opening up to hidden coves and crystal clear water.</p>
            <p>Imagine dining under the stars surrounded by friends, feasting on organic, locally sourced food, laughing till your belly aches. </p>
            <p>Imagine dancing together While the sun sets, painting the sky in gold and Pink. </p>
            <p>Imagine creating memories that last a lifetime. </p>
            <p><strong>LET'S</strong></p>          
          </div>
        </div>
      </section>

      {/* DIVIDER */}
      <section className="divider-section">
        <div>
          <img src={dividerMountain} alt="" className="divider" />
        </div>
      </section>

      {/* ITINERARY */}
      <section className="itinerary">
        <div><img src={day1} alt="" /><h2>Day 1</h2></div>
        <div><img src={day2} alt="" /><h2>Day 2</h2></div>
        <div><img src={day3} alt="" /><h2>Day 3</h2></div>
        <div><img src={day4} alt="" /><h2>Day 4</h2></div>
        <div><img src={day5} alt="" /><h2>Day 5</h2></div>
      </section>

      {/* FOOTER */}
      <footer className='footer'>
        <img src={sun} alt="" className="sun sun-bottom" />
        <h2>Vámonos!</h2>
      </footer>
    </main>
  )
}

export default App

