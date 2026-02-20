import React, { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import '../styles/Navbar.css'

function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef<HTMLUListElement | null>(null);
    const hamburgerRef = useRef<HTMLDivElement | null>(null);

    const toggleMenu = () => setIsOpen(!isOpen)
    const closeMenu = () => setIsOpen(false)
    
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                menuRef.current 
                && !menuRef.current.contains(event.target as Node) 
                && hamburgerRef.current 
                && !hamburgerRef.current.contains(event.target as Node)
            ) {
                closeMenu()
            }
        }

        document.addEventListener('mousedown', handleClickOutside)

        return () => {
            document.removeEventListener('mousedown', handleClickOutside)
        }
    }, [])

    return (
        <nav className='navbar'>
            {/* <Link to="/todos">Todos</Link>
            <Link to="/about">About</Link> */}

            <div className='navbar-container'>
                <ul className='navbar-menu'>
                    <li><Link to="/todos">Todos</Link></li>
                    <li><Link to="/about">About</Link></li>
                </ul>

                <div className="navbar-hamburger" onClick={toggleMenu} ref={hamburgerRef}>
                    <span></span>
                    <span></span>
                    <span></span>
                </div>

                <ul className={`navbar-mobile-menu ${isOpen ? 'active' : ''}`} ref={menuRef}>
                    <li><Link to="/todos" onClick={closeMenu}>Todos</Link></li>
                    <li><Link to="/about" onClick={closeMenu}>About</Link></li>
                </ul>
            </div>
        </nav>
    )
}

export default Navbar