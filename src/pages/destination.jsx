import { useState } from 'react';
import data from '../data/data.json'
import Navbar from '../components/navbar.jsx';

function Destination() {

    const [toggleTab, setToggleTab] = useState(1);

    function handleToggle(id) {
        setToggleTab(id);
    }

    return <div className='destination-container'>
        <Navbar />
        <main id='main' className='grid-container grid-container--destination'>
            <h1 className='numbered-title fs-500'><span aria-hidden='true'>01</span>PICK YOUR DESTINATION</h1>
            <picture>
                <source media='(min-width: 60em)' srcSet='/assets/destination/image-moon.png' />
                <img src='/assets/destination/image-moon.webp' alt='the moon'/>
            </picture> 
            <div className='flex underline-indicators tab-list'>
                <button aria-selected='true' role='tab' aria-controls='moon-tab' className='uppercase ff-sans-cond text-accent letter-spacing-2'>moon</button>
                <button aria-selected='false' role='tab' aria-controls='mars-tab' className='uppercase ff-sans-cond text-accent letter-spacing-2'>mars</button>
                <button aria-selected='false' role='tab' aria-controls='europa-tab' className='uppercase ff-sans-cond text-accent letter-spacing-2'>europa</button>
                <button aria-selected='false' role='tab' aria-controls='titan-tab' className='uppercase ff-sans-cond text-accent letter-spacing-2'>titan</button>
            </div>  
            <article className='destination-info'>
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
        </main>
    </div>
}

export default Destination;