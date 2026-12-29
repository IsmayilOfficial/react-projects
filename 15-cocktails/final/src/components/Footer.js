import React from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Footer() {
  const location = useLocation()
  const isWelcome = location.pathname === '/'

  if (isWelcome) {
    return (
      <footer className='site-footer'>
        <div className='footer-inner'>
          <p className='footer-note'>
            React Projects — 23 complete React applications with setup and final
            source folders.
          </p>
          <div className='footer-links'>
            <a href='#included'>Included</a>
            <a href='#curriculum'>Curriculum</a>
            <Link to='/cocktails'>Cocktails DB Demo</Link>
            <a href='#pricing'>Pricing</a>
            <a href='mailto:tahmazov.ismayil@gmail.com'>
              tahmazov.ismayil@gmail.com
            </a>
          </div>
        </div>
      </footer>
    )
  }

  return (
    <footer className='site-footer'>
      <div className='footer-inner'>
        <p className='footer-note'>
          Cocktails DB — Curated cocktail recipes powered by TheCocktailDB.
        </p>
        <div className='footer-links'>
          <Link to='/'>All 23 Projects</Link>
          <Link to='/cocktails'>Discover</Link>
          <Link to='/my-bar'>My Bar</Link>
          <Link to='/favorites'>Favorites</Link>
          <Link to='/about'>About</Link>
        </div>
      </div>
    </footer>
  )
}

