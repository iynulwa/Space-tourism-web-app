import Navbar from '../components/navbar.jsx';
import { useState } from 'react';

function Destination() {

    const [toggleState, setToggleState] = useState(1);

    const toggleTab = (index) => {
        setToggleState(index);
    }

    return <div className='destination-container'>
        <Navbar />
        <main id='main' className='grid-container grid-container--destination'>
            <h1 className='numbered-title fs-500'><span aria-hidden='true'>01</span>PICK YOUR DESTINATION</h1>

            {/* images */}
            <picture className={`spin ${toggleState === 1 ? 'active-content' : 'content'}`}>
                <source media='(min-width: 60em)' srcSet='/assets/destination/image-moon.png' />
                <img src='/assets/destination/image-moon.webp' alt='the moon'/>
            </picture>

            <picture className={`spin ${toggleState === 2 ? 'active-content' : 'content'}`}>
                <source media='(min-width: 60em)' srcSet='/assets/destination/image-mars.png' />
                <img src='/assets/destination/image-mars.webp' alt='the moon'/>
            </picture>

            <picture className={`spin ${toggleState === 3 ? 'active-content' : 'content'}`}>
                <source media='(min-width: 60em)' srcSet='/assets/destination/image-europa.png' />
                <img src='/assets/destination/image-europa.webp' alt='the moon'/>
            </picture>

            <picture className={`spin ${toggleState === 4 ? 'active-content' : 'content'}`}>
                <source media='(min-width: 60em)' srcSet='/assets/destination/image-titan.png' />
                <img src='/assets/destination/image-titan.webp' alt='the moon'/>
            </picture>

            {/* tabs */}
            <div className='flex underline-indicators tab-list'>
                <button onClick={ () => toggleTab(1) } aria-selected={toggleState === 1 ? 'true' : 'false'} role='tab' aria-controls='moon-tab' className={`uppercase ff-sans-cond text-accent letter-spacing-2 ${toggleState === 1 ? 'active' : ''}`}>moon</button>
                <button onClick={ () => toggleTab(2) } aria-selected={toggleState === 2 ? 'true' : 'false'} role='tab' aria-controls='mars-tab' className={`uppercase ff-sans-cond text-accent letter-spacing-2 ${toggleState === 2 ? 'active' : ''}`}>mars</button>
                <button onClick={ () => toggleTab(3) } aria-selected={toggleState === 3 ? 'true' : 'false'} role='tab' aria-controls='europa-tab' className={`uppercase ff-sans-cond text-accent letter-spacing-2 ${toggleState === 3 ? 'active' : ''}`}>europa</button>
                <button onClick={ () => toggleTab(4) } aria-selected={toggleState === 4 ? 'true' : 'false'} role='tab' aria-controls='titan-tab' className={`uppercase ff-sans-cond text-accent letter-spacing-2 ${toggleState === 4 ? 'active' : ''}`}>titan</button>
            </div>

            {/* content */}
            <article className={`destination-info ${toggleState === 1 ? 'active-content' : 'content'}`}>
                <h2 className='ff-serif fs-800 uppercase'>moon</h2>
                <p>See our planet as you’ve never seen it before. A perfect relaxing trip away to help regain perspective and come back refreshed. While you’re there, take in some history by visiting the Luna 2 and Apollo 11 landing sites.</p>
                <hr className='line' />
                <div className='destination-meta flex'>
                    <div>
                        <h3 className='uppercase ff-sans-cond'>avg. distance</h3>
                        <p className='uppercase ff-serif fs-500'>384,400 km</p>
                    </div>
                    <div>
                        <h3 className='uppercase ff-sans-cond'>est. travel time</h3>
                        <p className='uppercase ff-serif fs-500'>3 days</p>
                    </div>
                </div>
            </article>

            <article className={`destination-info ${toggleState === 2 ? 'active-content' : 'content'}`}>
                <h2 className='ff-serif fs-800 uppercase'>mars</h2>
                <p>Don’t forget to pack your hiking boots. You’ll need them to tackle Olympus Mons, the tallest planetary mountain in our solar system. It’s two and a half times the size of Everest!</p>
                <hr className='line' />
                <div className='destination-meta flex'>
                    <div>
                        <h3 className='uppercase ff-sans-cond'>avg. distance</h3>
                        <p className='uppercase ff-serif fs-500'>225 mil. km</p>
                    </div>
                    <div>
                        <h3 className='uppercase ff-sans-cond'>est. travel time</h3>
                        <p className='uppercase ff-serif fs-500'>9 months</p>
                    </div>
                </div>
            </article>

            <article className={`destination-info ${toggleState === 3 ? 'active-content' : 'content'}`}>
                <h2 className='ff-serif fs-800 uppercase'>europa</h2>
                <p>The smallest of the four Galilean moons orbiting Jupiter, Europa is a winter lover’s dream. With an icy surface, it’s perfect for a bit of ice skating, curling, hockey, or simple relaxation in your snug wintery cabin.</p>
                <hr className='line' />
                <div className='destination-meta flex'>
                    <div>
                        <h3 className='uppercase ff-sans-cond'>avg. distance</h3>
                        <p className='uppercase ff-serif fs-500'>628 mil. km</p>
                    </div>
                    <div>
                        <h3 className='uppercase ff-sans-cond'>est. travel time</h3>
                        <p className='uppercase ff-serif fs-500'>3 years</p>
                    </div>
                </div>
            </article>

            <article className={`destination-info ${toggleState === 4 ? 'active-content' : 'content'}`}>
                <h2 className='ff-serif fs-800 uppercase'>titan</h2>
                <p>The only moon known to have a dense atmosphere other than Earth, Titan is a home away from home (just a few hundred degrees colder!). As a bonus, you get striking views of the Rings of Saturn.</p>
                <hr className='line' />
                <div className='destination-meta flex'>
                    <div>
                        <h3 className='uppercase ff-sans-cond'>avg. distance</h3>
                        <p className='uppercase ff-serif fs-500'>1.6 bil. km</p>
                    </div>
                    <div>
                        <h3 className='uppercase ff-sans-cond'>est. travel time</h3>
                        <p className='uppercase ff-serif fs-500'>7 years</p>
                    </div>
                </div>
            </article>
        </main>
    </div>
}

export default Destination;