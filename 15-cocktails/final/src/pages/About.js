import React from 'react'
import { Link } from 'react-router-dom'
import CocktailImage from '../components/CocktailImage'

export default function About() {
  return (
    <section className='page-section about-page'>
      <div className='container'>
        <div className='about-header'>
          <p className='hero-kicker'>About the Index</p>
          <h1 className='page-title'>
            A calm reference for classic and contemporary drinks.
          </h1>
          <p className='about-lead'>
            Cocktails DB brings together classic bar specs, everyday highballs,
            and spirit-free pours in one quiet, readable ledger built for the
            kitchen counter or home bar.
          </p>
        </div>

        <div className='about-media'>
          <CocktailImage
            src='/images/about-atelier.jpg'
            alt='Cocktail glassware, bitters dropper bottles, halved blood oranges, and bar tools on a pale limestone counter'
            className='about-photo'
          />
        </div>

        <div className='about-columns'>
          <div className='about-column'>
            <h2>Complete measurements</h2>
            <p>
              Every recipe page lists all available ingredients—up to fifteen
              per drink—paired with original measurements and an interactive
              prep checklist so nothing gets missed mid-pour.
            </p>
          </div>

          <div className='about-column'>
            <h2>Fast discovery</h2>
            <p>
              Search by name with instant debounced lookup, narrow down by
              category or alcoholic preference, sort alphabetically, or let
              Random Drink pick something unexpected for the evening.
            </p>
          </div>

          <div className='about-column'>
            <h2>Local bookmarks</h2>
            <p>
              Save drinks to your Favorites shelf with a single tap. Your saved
              list lives directly in your browser storage—no account required.
              Recipe data is provided live by TheCocktailDB.
            </p>
          </div>
        </div>

        <div className='about-footer-cta'>
          <Link to='/cocktails' className='btn btn-primary'>
            Explore the collection
          </Link>
          <Link to='/favorites' className='btn btn-outline'>
            Open Favorites
          </Link>
        </div>
      </div>
    </section>
  )
}
