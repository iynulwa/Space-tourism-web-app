import Navbar from '../components/navbar.jsx';
import { Link } from 'react-router-dom';

function Home() {
    return <div className='home-container'>
        <a href='#main' className='skip-to-content'>Skip to content</a>
        <Navbar />
        <main id='main' className='grid-container grid-container--home'>
            <div className='home-section flow'>
                <h1 className='ff-sans-cond fs-500 text-accent letter-spacing-1'>SO, YOU WANT TO TRAVEL TO <span className='d-block ff-serif text-white fs-900'>SPACE</span></h1>
                <p className='ff-sans-normal text-accent fs-400'>
                    Let’s face it; if you want to go to space, you might as well genuinely go to 
                    outer space and not hover kind of on the edge of it. Well sit back, and relax 
                    because we’ll give you a truly out of this world experience!
                </p>
            </div>
            <div>
                <Link className='large-button ff-serif text-dark' to="/destination">EXPLORE</Link>
            </div>                                
        </main>
    </div>
}

export default Home;