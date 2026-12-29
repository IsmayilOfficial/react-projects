import React, { useState } from 'react'
import { Link, useHistory } from 'react-router-dom'
import Cocktail from '../components/Cocktail'
import { useGlobalContext } from '../context'

export default function Favorites() {
  const { favorites, clearFavorites, getRandomDrinkId } = useGlobalContext()
  const [confirmClear, setConfirmClear] = useState(false)
  const [pickingRandom, setPickingRandom] = useState(false)
  const history = useHistory()

  async function handleRandom() {
    if (pickingRandom) {
      return
    }
    setPickingRandom(true)
    try {
      const nextId = await getRandomDrinkId()
      history.push('/cocktail/' + nextId)
    } catch (err) {
      history.push('/cocktails')
    } finally {
      setPickingRandom(false)
    }
  }

  return (
    <section className='page-section'>
      <div className='container'>
        <div className='page-header'>
          <div>
            <p className='hero-kicker'>Saved Shelf</p>
            <h1 className='page-title'>Favorites</h1>
            <p className='page-subtitle'>
              Recipes you bookmark are saved locally in this browser for quick
              access during your next pour.
            </p>
          </div>

          {favorites.length > 0 && (
            <div className='favorites-controls'>
              <span className='result-count'>
                {favorites.length}{' '}
                {favorites.length === 1 ? 'saved recipe' : 'saved recipes'}
              </span>
              {!confirmClear ? (
                <button
                  type='button'
                  className='text-reset-btn'
                  onClick={function () {
                    setConfirmClear(true)
                  }}
                >
                  Clear all
                </button>
              ) : (
                <div className='confirm-inline'>
                  <button
                    type='button'
                    className='btn btn-danger-outline'
                    onClick={function () {
                      clearFavorites()
                      setConfirmClear(false)
                    }}
                  >
                    Confirm clear
                  </button>
                  <button
                    type='button'
                    className='text-reset-btn'
                    onClick={function () {
                      setConfirmClear(false)
                    }}
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {favorites.length === 0 ? (
          <div className='state-panel'>
            <h2>Your saved shelf is empty</h2>
            <p>
              Bookmark any drink from the catalog or recipe page to keep your
              personal list close at hand.
            </p>
            <div className='state-actions'>
              <Link to='/cocktails' className='btn btn-primary'>
                Browse cocktails
              </Link>
              <button
                type='button'
                className='btn btn-outline'
                onClick={handleRandom}
                disabled={pickingRandom}
              >
                {pickingRandom ? 'Selecting...' : 'Try a random drink'}
              </button>
            </div>
          </div>
        ) : (
          <div className='cocktails-grid'>
            {favorites.map(function (item) {
              return <Cocktail key={item.id} {...item} />
            })}
          </div>
        )}
      </div>
    </section>
  )
}
