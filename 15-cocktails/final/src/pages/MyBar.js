import React, { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useGlobalContext } from '../context'
import { STAPLE_BAR_CATEGORIES, evaluateBarMatch } from '../utils/cocktailApi'
import Cocktail from '../components/Cocktail'

export default function MyBar() {
  const {
    myBarIngredients,
    toggleMyBarIngredient,
    addCustomMyBarIngredient,
    removeMyBarIngredient,
    clearMyBar,
    cocktails,
  } = useGlobalContext()

  const [customInput, setCustomInput] = useState('')
  const [matchTab, setMatchTab] = useState('can-make')
  const [confirmClear, setConfirmClear] = useState(false)

  function handleAddCustom(e) {
    e.preventDefault()
    if (!customInput.trim()) return
    addCustomMyBarIngredient(customInput.trim())
    setCustomInput('')
  }

  // Evaluate matching against current loaded cocktails
  const evaluatedCocktails = useMemo(
    function () {
      return cocktails.map(function (drink) {
        const match = evaluateBarMatch(drink.ingredients, myBarIngredients)
        return Object.assign({}, drink, { barMatch: match })
      })
    },
    [cocktails, myBarIngredients]
  )

  const canMakeDrinks = useMemo(
    function () {
      return evaluatedCocktails.filter(function (d) {
        return d.barMatch && d.barMatch.canMake
      })
    },
    [evaluatedCocktails]
  )

  const oneAwayDrinks = useMemo(
    function () {
      return evaluatedCocktails.filter(function (d) {
        return d.barMatch && d.barMatch.oneAway
      })
    },
    [evaluatedCocktails]
  )

  const activeDisplayDrinks = matchTab === 'can-make' ? canMakeDrinks : oneAwayDrinks

  return (
    <section className='page-section my-bar-page'>
      <div className='container'>
        <div className='page-header'>
          <div>
            <p className='hero-kicker'>Ingredient Cabinet</p>
            <h1 className='page-title'>My Bar</h1>
            <p className='page-subtitle'>
              Select the spirits, vermouths, and mixers stocked on your counter
              to reveal which cocktails you can craft right now.
            </p>
          </div>

          <div className='cabinet-stats-badge'>
            <span className='cabinet-stat-number'>{myBarIngredients.length}</span>
            <span className='cabinet-stat-label'>
              {myBarIngredients.length === 1 ? 'bottle in bar' : 'bottles in bar'}
            </span>
          </div>
        </div>

        {/* Cabinet Selector Studio */}
        <div className='cabinet-builder-card'>
          <div className='cabinet-builder-header'>
            <div>
              <h2 className='cabinet-heading'>Stock Your Cabinet</h2>
              <p className='cabinet-sub'>
                Tap common staples to toggle them on and off, or type a custom
                bottle below.
              </p>
            </div>
            {myBarIngredients.length > 0 && (
              <div className='cabinet-clear-wrap'>
                {!confirmClear ? (
                  <button
                    type='button'
                    className='text-reset-btn'
                    onClick={function () {
                      setConfirmClear(true)
                    }}
                  >
                    Clear cabinet
                  </button>
                ) : (
                  <div className='confirm-inline'>
                    <button
                      type='button'
                      className='btn btn-danger-outline'
                      onClick={function () {
                        clearMyBar()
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

          <div className='staple-groups'>
            {STAPLE_BAR_CATEGORIES.map(function (grp) {
              return (
                <div key={grp.category} className='staple-group-block'>
                  <h3 className='staple-group-title'>{grp.category}</h3>
                  <div className='staple-chips'>
                    {grp.items.map(function (item) {
                      const inBar = myBarIngredients.some(function (b) {
                        return b.toLowerCase().trim() === item.toLowerCase().trim()
                      })
                      return (
                        <button
                          key={item}
                          type='button'
                          className={'staple-chip' + (inBar ? ' is-stocked' : '')}
                          aria-pressed={inBar}
                          onClick={function () {
                            toggleMyBarIngredient(item)
                          }}
                        >
                          <span className='chip-icon' aria-hidden='true'>
                            {inBar ? '✓' : '+'}
                          </span>
                          <span>{item}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>

          {/* Custom Ingredient Field */}
          <form className='custom-ingredient-form' onSubmit={handleAddCustom}>
            <label htmlFor='custom-bottle-input' className='sr-only'>
              Add custom bottle
            </label>
            <input
              id='custom-bottle-input'
              type='text'
              value={customInput}
              placeholder='Add another bottle or modifier (e.g. Chartreuse, Cointreau, Elderflower)...'
              onChange={function (e) {
                setCustomInput(e.target.value)
              }}
            />
            <button type='submit' className='btn btn-primary'>
              Add to Cabinet
            </button>
          </form>

          {/* Active Inventory Shelf */}
          {myBarIngredients.length > 0 && (
            <div className='current-inventory-shelf'>
              <span className='inventory-shelf-label'>Current Inventory:</span>
              <div className='inventory-shelf-chips'>
                {myBarIngredients.map(function (item) {
                  return (
                    <span key={item} className='inventory-tag'>
                      <span>{item}</span>
                      <button
                        type='button'
                        className='inventory-tag-remove'
                        aria-label={'Remove ' + item + ' from cabinet'}
                        onClick={function () {
                          removeMyBarIngredient(item)
                        }}
                      >
                        ×
                      </button>
                    </span>
                  )
                })}
              </div>
            </div>
          )}
        </div>

        {/* Real-Time Matches */}
        <div className='cabinet-results-section'>
          <div className='cabinet-results-header'>
            <div className='segmented-control' role='tablist' aria-label='Match view'>
              <button
                type='button'
                role='tab'
                aria-selected={matchTab === 'can-make'}
                className={'segment-btn' + (matchTab === 'can-make' ? ' is-active' : '')}
                onClick={function () {
                  setMatchTab('can-make')
                }}
              >
                Can Make Now ({canMakeDrinks.length})
              </button>
              <button
                type='button'
                role='tab'
                aria-selected={matchTab === 'one-away'}
                className={'segment-btn' + (matchTab === 'one-away' ? ' is-active' : '')}
                onClick={function () {
                  setMatchTab('one-away')
                }}
              >
                1 Ingredient Away ({oneAwayDrinks.length})
              </button>
            </div>

            <p className='cabinet-match-summary'>
              {matchTab === 'can-make'
                ? canMakeDrinks.length +
                  ' cocktails ready with your current inventory'
                : oneAwayDrinks.length +
                  ' cocktails needing just 1 additional bottle'}
            </p>
          </div>

          {activeDisplayDrinks.length === 0 ? (
            <div className='state-panel'>
              <h3>
                {matchTab === 'can-make'
                  ? 'No complete matches yet'
                  : 'No 1-away drinks found'}
              </h3>
              <p>
                {matchTab === 'can-make'
                  ? 'Stock a couple more base spirits or citrus mixers in your cabinet above, or switch to the 1 Ingredient Away tab.'
                  : 'Add more bottles to your cabinet above to see what recipes you are close to unlocking.'}
              </p>
              <div className='state-actions'>
                <Link to='/cocktails' className='btn btn-primary'>
                  Browse All Cocktails
                </Link>
              </div>
            </div>
          ) : (
            <div className='cocktails-grid'>
              {activeDisplayDrinks.map(function (item) {
                return <Cocktail key={item.id} {...item} />
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
