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
      <section className='first-page'>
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
      </section>

      {/* DIVIDER */}
      <section className="second-page">
        <div><img src={dividerMountain} alt="" className="divider-img" /></div>
        <div className="divider-text"><p>A rough draft, to excite you...</p></div>
        <div><p>4-DAY WEEKEND</p></div>
      </section>
      {/* ITINERARY */}
       <section className="itinerary-header">
          <div className="itinerary-header-left">
            <p><strong>FLIGHT #:</strong> YOU DECIDE!</p>
            <p><strong>ARRIVAL:</strong> May 14, 2026</p>
          </div>
          <div className="itinerary-header-right">
            <p><strong>HOTEL ADDRESS:</strong><u> Carrer del Mestral 3, s'Argamassa</u></p>
            <p><strong>DEPARTURE:</strong> May 18, 2026</p>
          </div>
        </section>
      <section className="itinerary" style={{ backgroundColor: "yellow" }}>

        <section className="itinerary-days">
          <div><img src={day1} alt="" /><strong>Day 1:ARRIVAL & WELCOME DRINKS</strong></div>
          <div><strong>Morning:</strong></div>
          <div>Get your cute bum on a plane to the white isle. Don't forget sunscreen!</div>  
          <div><strong>Afternoon:</strong></div>
          <div>Check-in to your room then meet us for drinks at Malaquita Hotel in Santa Eularia.</div>
          <div><strong>Evening:</strong></div>
          <div><img src={day2} alt="" /><strong>Day 2</strong></div>
          <div>We'll either find a place that hosts us all or make a list of recommended restaurants nearby.</div>
          <div><strong>Morning:</strong></div>
          <div>Morning yoga with Sara Nory to ground ourselves and make space for lots of new impressions and interactions.</div>
          <div><strong>Afternoon:</strong></div>
          <div>Free time to explore the island. Either serene beaches in the north or vibrant beach clubs in the south, or maybe some strolling in Ibiza Town.</div>
          <div><strong>Evening:</strong></div>
          <div>Farm-to-table dinner at Juntos house (TBD) and some late nite dancing for those who feel inclined.</div>
          <div><img src={day3} alt="" /><strong>Day 3: TBD FORMENTERA</strong></div>
           <div><strong>Morning:</strong></div>
           <div>Fuel up! We have a long day ahead...</div>
          <div><strong>Afternoon:</strong></div>
          <div>Time to explore Formentera by boat and enjoy a late lunch by the ocean. This is one of the most beautiful beaches in the world - feed your soul.</div>
          <div><strong>Evening:</strong></div>
          <div>We'll do a lighter dinner near Santa Eularia. Dancing optional!</div>
          <div><img src={day4} alt="" /><strong>Day : HIPPY MARKET, COVA SANTA DAY PARTY</strong></div>
          <div><strong>Morning:</strong></div>
          <div>A morning hike for those who crave some nature or perhaps a Primal Moves session for the brave.</div>
          <div><strong>Afternoon:</strong></div>
          <div>Hippy Market at Las Dahlias. Time to dress your inner moon child!</div>
          <div><strong>Evening:</strong></div>
          <div>WooMoon at Cova Santa: witchy chants and shamanic drums to expand your mind and move your limbs.</div>
          <div><img src={day5} alt="" /><strong>Day 5: DEPARTURE OR CIRCO LOCO FOR THE LOCA PEOPLE</strong></div>
          <div><strong>Morning:</strong></div>
          <div>Savor your last breakfast in the sun, pack up yourself + your stuff and don't forget your tan!</div>
          <div><strong>Afternoon:</strong></div>
          <div>We will fly out at noon...</div>
          <div><strong>Evening:</strong></div>
          <div>... but if you decide to stay a day or two, you better go to Circo Loco.</div>
        </section>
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

