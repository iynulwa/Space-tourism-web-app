import Navbar from '../components/navbar.jsx' 

function Technology() {
    return <div className='technology-container'>
        <Navbar />
        <main id='main' className='grid-container grid-container--technology flow'>
            <h1 className='numbered-title fs-500 uppercase'><span aria-hidden='true'>03</span>space launch 101</h1>
            <picture>
                <source media='(min-width: 60em)' srcSet='/assets/technology/image-launch-vehicle-portrait.jpg' type='image/webp' />
                <img src='/assets/technology/image-launch-vehicle-landscape.jpg' alt='the space shuttle take-off'/>
            </picture>
            <div className='info'>
                <div className='numbers-indicators flex'>
                    <button aria-selected='true' className='ff-serif fs-400'>1</button>
                    <button aria-selected='false' className='ff-serif fs-400'>2</button>
                    <button aria-selected='false' className='ff-serif fs-400'>3</button>
                </div>
                <article className='tech-details'>
                    <h2 className='fs-600 uppercase ff-serif'>the terminology...</h2>
                    <p className='fs-700 uppercase ff-serif'>Launch vehicle</p>
                    <p className='fs-400 text-accent'>A launch vehicle or carrier rocket is a rocket-propelled vehicle used to carry a payload from Earth's surface to space, usually to Earth orbit or beyond. Our WEB-X carrier rocket is the most powerful in operation. Standing 150 metres tall, it's quite an awe-inspiring sight on the launch pad!</p>
                </article>
            </div>
            
        </main>
    </div>
}

export default Technology;