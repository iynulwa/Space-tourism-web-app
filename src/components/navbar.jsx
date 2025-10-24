import { useState } from 'react';
import { Link } from 'react-router-dom';

function Navbar() {

    const [isOpen, setIsOpen] = useState(false);

    function openNav() {
        setIsOpen(!isOpen);
    }

    return (
        <header className="nav-container flex">
            <div>
                <img src='/assets/shared/logo.svg' className='logo' alt='logo' loading='lazy'/>
            </div>
            <button onClick={openNav} type='button' className={`nav-btn ${isOpen ? 'change-bg' : ''}`} aria-controls='primary-navigation' aria-expanded={isOpen}>
                <span className='sr-only'>Menu</span>
            </button>
            <nav>
                <ul id='primary-navigation' className= {`flex underline-indicators primary-navigation ${isOpen ? 'visible' : ''}`}>
                    <li><Link className='ff-sans-cond letter-spacing-2 text-white' to="/"><span aria-hidden='true'>00</span>HOME</Link></li>
                    <li><Link className='ff-sans-cond letter-spacing-2 text-white' to="/destination"><span aria-hidden='true'>01</span>DESTINATION</Link></li>
                    <li><Link className='ff-sans-cond letter-spacing-2 text-white' to="/crew"><span aria-hidden='true'>02</span>CREW</Link></li>
                    <li><Link className='ff-sans-cond letter-spacing-2 text-white' to="/technology"><span aria-hidden='true'>03</span>TECHNOLOGY</Link></li>
                </ul>
            </nav>
        </header>
    )
}

export default Navbar;