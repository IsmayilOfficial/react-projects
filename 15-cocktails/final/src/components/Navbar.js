import React, { useState } from 'react'
import { NavLink, Link, useHistory, useLocation } from 'react-router-dom'
import { useGlobalContext } from '../context'

function scrollToSection(id) {
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

export default function Navbar() {
  const { favorites, getRandomDrinkId } = useGlobalContext()
  const [picking, setPicking] = useState(false)
  const history = useHistory()
  const location = useLocation()
  const isWelcome = location.pathname === '/'

  async function handleRandom() {
    if (picking) {
      return
    }
    setPicking(true)
    try {
      const id = await getRandomDrinkId()
      history.push('/cocktail/' + id)
    } catch (err) {
      history.push('/cocktails')
    } finally {
      setPicking(false)
    }
  }

  if (isWelcome) {
    return (
      <header className='site-header'>
        <div className='header-inner'>
          <Link to='/' className='brand-wordmark'>
            React Projects
          </Link>

          <nav className='header-nav' aria-label='Primary'>
            <a
              href='#included'
              className='nav-link'
              onClick={function (e) {
                e.preventDefault()
                scrollToSection('included')
              }}
            >
              Included
            </a>
            <a
              href='#curriculum'
              className='nav-link'
              onClick={function (e) {
                e.preventDefault()
                scrollToSection('curriculum')
              }}
            >
              Curriculum
            </a>
            <Link to='/cocktails' className='nav-link'>
              Live Demo
            </Link>
            <a
              href='#pricing'
              className='nav-link'
              onClick={function (e) {
                e.preventDefault()
                scrollToSection('pricing')
              }}
            >
              Pricing
            </a>
          </nav>

          <button
            type='button'
            className='btn btn-primary header-cta'
            onClick={function () {
              scrollToSection('pricing')
            }}
          >
            Get Access
          </button>
        </div>
      </header>
    )
  }

  return (
    <header className='site-header'>
      <div className='header-inner'>
        <Link to='/cocktails' className='brand-wordmark'>
          Cocktails DB
        </Link>

        <nav className='header-nav' aria-label='Primary'>
          <NavLink
            exact
            to='/cocktails'
            className='nav-link'
            activeClassName='is-active'
          >
            Discover
          </NavLink>
          <NavLink
            to='/favorites'
            className='nav-link'
            activeClassName='is-active'
          >
            Favorites
            {favorites.length > 0 && (
              <span className='nav-count'>({favorites.length})</span>
            )}
          </NavLink>
          <NavLink
            to='/about'
            className='nav-link'
            activeClassName='is-active'
          >
            About
          </NavLink>
          <Link to='/' className='nav-link'>
            All Projects
          </Link>
        </nav>

        <button
          type='button'
          className='btn btn-primary header-cta'
          onClick={handleRandom}
          disabled={picking}
        >
          {picking ? 'Selecting...' : 'Random Drink'}
        </button>
      </div>
    </header>
  )
}

