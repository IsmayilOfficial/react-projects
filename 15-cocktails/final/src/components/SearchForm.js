import React from 'react'
import { useGlobalContext } from '../context'
import CocktailImage from './CocktailImage'

export default function SearchForm() {
  const { searchInput, setSearchInput } = useGlobalContext()

  function handleSubmit(e) {
    e.preventDefault()
  }

  return (
    <section className='hero'>
      <div className='hero-inner'>
        <div className='hero-copy'>
          <p className='hero-kicker'>Craft Cocktail Index</p>
          <h1 className='hero-title'>Balanced recipes for the home bar.</h1>
          <p className='hero-subtitle'>
            Explore classic serves and spirit-free pours with full measured
            ingredients, glassware notes, and local favorites.
          </p>

          <form className='hero-search' onSubmit={handleSubmit} role='search'>
            <label htmlFor='cocktail-search' className='sr-only'>
              Search cocktails by name
            </label>
            <div className='search-field'>
              <svg
                className='search-icon'
                width='18'
                height='18'
                viewBox='0 0 24 24'
                fill='none'
                stroke='currentColor'
                strokeWidth='1.75'
                strokeLinecap='round'
                strokeLinejoin='round'
                aria-hidden='true'
              >
                <circle cx='11' cy='11' r='7' />
                <path d='m20 20-3.5-3.5' />
              </svg>
              <input
                type='text'
                id='cocktail-search'
                name='search'
                value={searchInput}
                onChange={function (e) {
                  setSearchInput(e.target.value)
                }}
                placeholder='Search by cocktail name (e.g. Negroni, Mojito)'
                autoComplete='off'
              />
              {searchInput && (
                <button
                  type='button'
                  className='search-clear'
                  onClick={function () {
                    setSearchInput('')
                  }}
                  aria-label='Clear search'
                >
                  Clear
                </button>
              )}
            </div>
          </form>
        </div>

        <div className='hero-media'>
          <CocktailImage
            src='/images/hero-cocktail.jpg'
            alt='A ruby-amber craft cocktail garnished with orange peel on a travertine bar counter'
            className='hero-photo'
          />
        </div>
      </div>
    </section>
  )
}
