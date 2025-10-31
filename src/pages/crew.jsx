import Navbar from '../components/navbar.jsx';
import { useState } from 'react';

function Crew() {

    const [toggleState, setToggleState] = useState(1);

    const toggleTab = (index) => {
        setToggleState(index);
    }

    return <div className='crew-container'>
        <Navbar />
        <main id='main' className='grid-container grid-container--crew flow'>
            <h1 className='numbered-title fs-500 uppercase'><span aria-hidden='true'>02</span>meet your crew</h1>

            {/* tabs */}
            <div className='dot-indicators flex'>
                <button onClick={() => toggleTab(1)} aria-selected={toggleState === 1 ? 'true' : 'false'}><span className='sr-only'>The commander</span></button>
                <button onClick={() => toggleTab(2)} aria-selected={toggleState === 2 ? 'true' : 'false'}><span className='sr-only'>The mission specialist</span></button>
                <button onClick={() => toggleTab(3)} aria-selected={toggleState === 3 ? 'true' : 'false'}><span className='sr-only'>The pilot</span></button>
                <button onClick={() => toggleTab(4)} aria-selected={toggleState === 4 ? 'true' : 'false'}><span className='sr-only'>The crew engineer</span></button>
            </div>

            {/* content */}
            <article className={`crew-details ${toggleState === 1 ? 'active-content' : 'content'}`}>
                <h2 className='fs-600 uppercase ff-serif'>commander</h2>
                <p className='fs-700 uppercase ff-serif'>douglas hurley</p>
                <p className='fs-400 text-accent'>Douglas Gerald Hurley is an American engineer, former Marine Corps pilot and former NASA astronaut. He launched into space for the third time as commander of Crew Dragon Demo-2.</p>
            </article>

            <article className={`crew-details ${toggleState === 2 ? 'active-content' : 'content'}`}>
                <h2 className='fs-600 uppercase ff-serif'>mission specialist</h2>
                <p className='fs-700 uppercase ff-serif'>Mark Shuttleworth</p>
                <p className='fs-400 text-accent'>Mark Richard Shuttleworth is the founder and CEO of Canonical, the company behind the Linux-based Ubuntu operating system. Shuttleworth became the first South African to travel to space as a space tourist.</p>
            </article>

            <article className={`crew-details ${toggleState === 3 ? 'active-content' : 'content'}`}>
                <h2 className='fs-600 uppercase ff-serif'>pilot</h2>
                <p className='fs-700 uppercase ff-serif'>victor glover</p>
                <p className='fs-400 text-accent'>Pilot on the first operational flight of the SpaceX Crew Dragon to the International Space Station. Glover is a commander in the U.S. Navy where he pilots an F/A-18.He was a crew member of Expedition 64, and served as a station systems flight engineer.</p>
            </article>

            <article className={`crew-details ${toggleState === 4 ? 'active-content' : 'content'}`}>
                <h2 className='fs-600 uppercase ff-serif'>flight engineer</h2>
                <p className='fs-700 uppercase ff-serif'>Anousheh Ansari</p>
                <p className='fs-400 text-accent'>Anousheh Ansari is an Iranian American engineer and co-founder of Prodea Systems. Ansari was the fourth self-funded space tourist, the first self-funded woman to fly to the ISS, and the first Iranian in space.</p>
            </article>

            {/* images */}
            <picture className={`${toggleState === 1 ? 'active-content' : 'content'}`}>
                <source media='(min-width: 60em)' srcSet='/assets/crew/image-douglas-hurley.webp' type='image/webp' />
                <img src='/assets/crew/image-douglas-hurley.png' alt='douglas hurley photo raising his hands'/>
            </picture>

            <picture className={`${toggleState === 2 ? 'active-content' : 'content'}`}>
                <source media='(min-width: 60em)' srcSet='/assets/crew/image-mark-shuttleworth.webp' type='image/webp' />
                <img src='/assets/crew/image-mark-shuttleworth.png' alt='mark shuttleworth photo'/>
            </picture>

            <picture className={`${toggleState === 3 ? 'active-content' : 'content'}`}>
                <source media='(min-width: 60em)' srcSet='/assets/crew/image-victor-glover.webp' type='image/webp' />
                <img src='/assets/crew/image-victor-glover.png' alt='victor glover photo'/>
            </picture>

            <picture className={`${toggleState === 4 ? 'active-content' : 'content'}`}>
                <source media='(min-width: 60em)' srcSet='/assets/crew/image-anousheh-ansari.webp' type='image/webp' />
                <img src='/assets/crew/image-anousheh-ansari.png' alt='anousheh ansari photo'/>
            </picture>
        </main>
    </div>
}

export default Crew;