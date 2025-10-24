import Navbar from '../components/navbar.jsx' 

function Crew() {
    return <div className='crew-container'>
        <Navbar />
        <main id='main' className='grid-container grid-container--crew flow'>
            <h1 className='numbered-title fs-500 uppercase'><span aria-hidden='true'>02</span>meet your crew</h1>
            <div className='dot-indicators flex'>
                <button aria-selected='true'><span className='sr-only'>The commander</span></button>
                <button aria-selected='false'><span className='sr-only'>The mission specialist</span></button>
                <button aria-selected='false'><span className='sr-only'>The pilot</span></button>
                <button aria-selected='false'><span className='sr-only'>The crew engineer</span></button>
            </div>
            <article className='crew-details'>
                <h2 className='fs-600 uppercase ff-serif'>commander</h2>
                <p className='fs-700 uppercase ff-serif'>douglas hurley</p>
                <p className='fs-400 text-accent'>Douglas Gerald Hurley is an American engineer, former Marine Corps pilot and former NASA astronaut. He launched into space for the third time as commander of Crew Dragon Demo-2.</p>
            </article>
            <picture>
                <source media='(min-width: 60em)' srcSet='/assets/crew/image-douglas-hurley.webp' type='image/webp' />
                <img src='/assets/crew/image-douglas-hurley.png' alt='the moon'/>
            </picture>
        </main>
    </div>
}

export default Crew;