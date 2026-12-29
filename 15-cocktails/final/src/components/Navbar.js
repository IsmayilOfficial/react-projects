import React, { useState } from 'react'
import { NavLink, Link, useHistory, useLocation } from 'react-router-dom'
import { useGlobalContext } from '../context'

function scrollToSection(id) {
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

function ThemeToggleButton({ theme, onToggle }) {
  const isDark = theme === 'dark'
  return (
    <button
      type='button'
      className='btn btn-outline theme-toggle'
      aria-pressed={isDark}
      aria-label={
        isDark
          ? 'Switch to light editorial theme'
          : 'Switch to dark luxury bar theme'
      }
      title={isDark ? 'Switch to light paper theme' : 'Switch to dark charcoal & brass bar theme'}
      onClick={onToggle}
    >
      {isDark ? (
        <svg
          width='15'
          height='15'
          viewBox='0 0 24 24'
          fill='none'
          stroke='currentColor'
          strokeWidth='1.75'
          strokeLinecap='round'
          strokeLinejoin='round'
          aria-hidden='true'
        >
          <circle cx='12' cy='12' r='4.5' />
          <path d='M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41' />
        </svg>
      ) : (
        <svg
          width='15'
          height='15'
          viewBox='0 0 24 24'
          fill='none'
          stroke='currentColor'
          strokeWidth='1.75'
          strokeLinecap='round'
          strokeLinejoin='round'
          aria-hidden='true'
        >
          <path d='M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z' />
        </svg>
      )}
      <span>{isDark ? 'Light' : 'Dark Bar'}</span>
    </button>
  )
}

export default function Navbar() {
  const {
    favorites,
    getRandomDrinkId,
    theme,
    toggleTheme,
    myBarIngredients,
  } = useGlobalContext()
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

          <div className='header-actions'>
            <ThemeToggleButton theme={theme} onToggle={toggleTheme} />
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
            to='/my-bar'
            className='nav-link'
            activeClassName='is-active'
          >
            My Bar
            {myBarIngredients.length > 0 && (
              <span className='nav-count'>({myBarIngredients.length})</span>
            )}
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

        <div className='header-actions'>
          <ThemeToggleButton theme={theme} onToggle={toggleTheme} />
          <button
            type='button'
            className='btn btn-primary header-cta'
            onClick={handleRandom}
            disabled={picking}
          >
            {picking ? 'Selecting...' : 'Random Drink'}
          </button>
        </div>
      </div>
    </header>
  )
}


