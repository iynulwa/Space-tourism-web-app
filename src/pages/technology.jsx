import Navbar from '../components/navbar.jsx';
import { useState } from 'react';

function Technology() {

    const [toggleState, setToggleState] = useState(1);

    const toggleTab = (index) => {
        setToggleState(index);
    }

    return <div className='technology-container'>
        <Navbar />
        <main id='main' className='grid-container grid-container--technology flow'>
            <h1 className='numbered-title fs-500 uppercase'><span aria-hidden='true'>03</span>space launch 101</h1>

            {/* image */}
            <picture className={`${toggleState === 1 ? 'active-content' : 'content'}`}>
                <source media='(min-width: 60em)' srcSet='/assets/technology/image-launch-vehicle-portrait.jpg' type='image/webp' />
                <img src='/assets/technology/image-launch-vehicle-landscape.jpg' alt='the space shuttle take-off'/>
            </picture>

            <picture className={`${toggleState === 2 ? 'active-content' : 'content'}`}>
                <source media='(min-width: 60em)' srcSet='/assets/technology/image-spaceport-portrait.jpg' type='image/webp' />
                <img src='/assets/technology/image-spaceport-landscape.jpg' alt='the space shuttle take-off'/>
            </picture>

            <picture className={`${toggleState === 3 ? 'active-content' : 'content'}`}>
                <source media='(min-width: 60em)' srcSet='/assets/technology/image-space-capsule-portrait.jpg' type='image/webp' />
                <img src='/assets/technology/image-space-capsule-landscape.jpg' alt='the space shuttle take-off'/>
            </picture>

            <div className='info'>
                <div className='numbers-indicators flex'>
                    <button onClick={() => toggleTab(1)} aria-selected={toggleState === 1 ? 'true' : 'false'} className='ff-serif fs-400'>1</button>
                    <button onClick={() => toggleTab(2)} aria-selected={toggleState === 2 ? 'true' : 'false'} className='ff-serif fs-400'>2</button>
                    <button onClick={() => toggleTab(3)} aria-selected={toggleState === 3 ? 'true' : 'false'} className='ff-serif fs-400'>3</button>
                </div>

                {/* content */}
                <article className={`tech-details ${toggleState === 1 ? 'active-content' : 'content'}`}>
                    <h2 className='fs-600 uppercase ff-serif'>the terminology...</h2>
                    <p className='fs-700 uppercase ff-serif'>Launch vehicle</p>
                    <p className='fs-400 text-accent'>A launch vehicle or carrier rocket is a rocket-propelled vehicle used to carry a payload from Earth's surface to space, usually to Earth orbit or beyond. Our WEB-X carrier rocket is the most powerful in operation. Standing 150 metres tall, it's quite an awe-inspiring sight on the launch pad!</p>
                </article>

                <article className={`tech-details ${toggleState === 2 ? 'active-content' : 'content'}`}>
                    <h2 className='fs-600 uppercase ff-serif'>the terminology...</h2>
                    <p className='fs-700 uppercase ff-serif'>Spaceport</p>
                    <p className='fs-400 text-accent'>A spaceport or cosmodrome is a site for launching (or receiving) spacecraft, by analogy to the seaport for ships or airport for aircraft. Based in the famous Cape Canaveral, our spaceport is ideally situated to take advantage of the Earth’s rotation for launch.</p>
                </article>

                <article className={`tech-details ${toggleState === 3 ? 'active-content' : 'content'}`}>
                    <h2 className='fs-600 uppercase ff-serif'>the terminology...</h2>
                    <p className='fs-700 uppercase ff-serif'>Space capsule</p>
                    <p className='fs-400 text-accent'>A space capsule is an often-crewed spacecraft that uses a blunt-body reentry capsule to reenter the Earth's atmosphere without wings. Our capsule is where you'll spend your time during the flight. It includes a space gym, cinema, and plenty of other activities to keep you entertained.</p>
                </article>
            </div>
            
        </main>
    </div>
}

export default Technology;