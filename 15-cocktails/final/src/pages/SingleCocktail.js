import React, { useState, useEffect } from 'react'
import { useParams, Link, useHistory } from 'react-router-dom'
import Loading from '../components/Loading'
import CocktailImage from '../components/CocktailImage'
import { fetchCocktailById, getFilterKeyForTag } from '../utils/cocktailApi'
import { useGlobalContext } from '../context'

export default function SingleCocktail() {
  const { id } = useParams()
  const history = useHistory()
  const {
    isFavorite,
    toggleFavorite,
    getRandomDrinkId,
    setSelectedTag,
    setSearchInput,
    setCategory,
    setAlcoholic,
  } = useGlobalContext()

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [cocktail, setCocktail] = useState(null)
  const [checkedItems, setCheckedItems] = useState({})
  const [reloadNonce, setReloadNonce] = useState(0)
  const [pickingRandom, setPickingRandom] = useState(false)

  useEffect(
    function () {
      let active = true
      const controller =
        typeof AbortController !== 'undefined' ? new AbortController() : null

      setLoading(true)
      setError('')
      setCheckedItems({})

      fetchCocktailById(id, controller ? controller.signal : undefined)
        .then(function (detail) {
          if (active) {
            setCocktail(detail)
            setLoading(false)
          }
        })
        .catch(function (err) {
          if (!active || (err && err.name === 'AbortError')) {
            return
          }
          setCocktail(null)
          setError('Unable to load this cocktail recipe right now. Please try again.')
          setLoading(false)
        })

      return function () {
        active = false
        if (controller) {
          controller.abort()
        }
      }
    },
    [id, reloadNonce]
  )

  function handleToggleIngredient(index) {
    setCheckedItems(function (prev) {
      const next = Object.assign({}, prev)
      next[index] = !prev[index]
      return next
    })
  }

  async function handleRandomNext() {
    if (pickingRandom) {
      return
    }
    setPickingRandom(true)
    try {
      const nextId = await getRandomDrinkId()
      history.push('/cocktail/' + nextId)
    } catch (err) {
      setError('Could not fetch a random drink. Please try again.')
    } finally {
      setPickingRandom(false)
    }
  }

  if (loading) {
    return (
      <section className='page-section'>
        <div className='container'>
          <Loading label='Loading recipe...' />
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <section className='page-section'>
        <div className='container'>
          <div className='state-panel' role='alert'>
            <h1>Recipe unavailable</h1>
            <p>{error}</p>
            <div className='state-actions'>
              <button
                type='button'
                className='btn btn-primary'
                onClick={function () {
                  setReloadNonce(function (n) {
                    return n + 1
                  })
                }}
              >
                Try again
              </button>
              <Link to='/cocktails' className='btn btn-outline'>
                Back to Discover
              </Link>
            </div>
          </div>
        </div>
      </section>
    )
  }

  if (!cocktail) {
    return (
      <section className='page-section'>
        <div className='container'>
          <div className='state-panel'>
            <h1>Recipe not found</h1>
            <p>We could not find a cocktail matching that reference.</p>
            <Link to='/cocktails' className='btn btn-primary'>
              Back to Discover
            </Link>
          </div>
        </div>
      </section>
    )
  }

  const saved = isFavorite(cocktail.id)
  const metaParts = [cocktail.category, cocktail.glass, cocktail.info].filter(Boolean)

  return (
    <section className='page-section detail-page'>
      <div className='container'>
        <div className='detail-topbar'>
          <Link to='/cocktails' className='back-link'>
            <span aria-hidden='true'>← </span>
            Back to collection
          </Link>
          <button
            type='button'
            className='text-reset-btn'
            onClick={handleRandomNext}
            disabled={pickingRandom}
          >
            {pickingRandom ? 'Picking...' : 'Another random drink'}
          </button>
        </div>

        <article className='detail-layout'>
          <div className='detail-media'>
            <CocktailImage
              src={cocktail.image}
              alt={cocktail.name}
              className='detail-image'
            />
          </div>

          <div className='detail-content'>
            {metaParts.length > 0 && (
              <p className='detail-meta'>
                {metaParts.map(function (part, idx) {
                  return (
                    <React.Fragment key={part}>
                      {idx > 0 && <span className='meta-sep' aria-hidden='true'>·</span>}
                      <span>{part}</span>
                    </React.Fragment>
                  )
                })}
              </p>
            )}

            <h1 className='detail-title'>{cocktail.name}</h1>

            {cocktail.tags && cocktail.tags.length > 0 && (
              <div className='detail-tags' aria-label='Cocktail tags'>
                <span className='detail-tags-label'>Tags:</span>
                {cocktail.tags.map(function (tag, idx) {
                  const filterKey = getFilterKeyForTag(tag)
                  return (
                    <React.Fragment key={tag}>
                      {idx > 0 && <span className='meta-sep' aria-hidden='true'>·</span>}
                      {filterKey ? (
                        <button
                          type='button'
                          className='detail-tag-link'
                          onClick={function () {
                            setSearchInput('')
                            setCategory('All')
                            setAlcoholic('All')
                            setSelectedTag(filterKey)
                            history.push('/cocktails')
                          }}
                        >
                          {tag}
                        </button>
                      ) : (
                        <span className='detail-tag-text'>{tag}</span>
                      )}
                    </React.Fragment>
                  )
                })}
              </div>
            )}

            <div className='detail-actions'>
              <button
                type='button'
                className={'btn ' + (saved ? 'btn-saved' : 'btn-primary')}
                aria-pressed={saved}
                onClick={function () {
                  toggleFavorite(cocktail)
                }}
              >
                <svg
                  width='16'
                  height='16'
                  viewBox='0 0 24 24'
                  fill={saved ? 'currentColor' : 'none'}
                  stroke='currentColor'
                  strokeWidth='1.75'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  aria-hidden='true'
                >
                  <path d='M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z' />
                </svg>
                <span>{saved ? 'Saved to Favorites' : 'Save to Favorites'}</span>
              </button>
            </div>

            <div className='detail-block'>
              <div className='detail-block-header'>
                <h2>Ingredients</h2>
                <span className='ingredient-count'>
                  {cocktail.ingredients.length}{' '}
                  {cocktail.ingredients.length === 1 ? 'item' : 'items'}
                </span>
              </div>
              <ul className='ingredient-list'>
                {cocktail.ingredients.map(function (item) {
                  const isChecked = Boolean(checkedItems[item.index])
                  return (
                    <li
                      key={item.index}
                      className={'ingredient-row' + (isChecked ? ' is-checked' : '')}
                    >
                      <label className='ingredient-label'>
                        <input
                          type='checkbox'
                          checked={isChecked}
                          onChange={function () {
                            handleToggleIngredient(item.index)
                          }}
                        />
                        <span className='ingredient-name'>{item.name}</span>
                        <span className='ingredient-measure'>
                          {item.measure || 'To taste'}
                        </span>
                      </label>
                    </li>
                  )
                })}
              </ul>
            </div>

            <div className='detail-block'>
              <h2>Preparation</h2>
              <p className='detail-instructions'>{cocktail.instructions}</p>
            </div>

            {cocktail.iba && (
              <div className='detail-footnotes'>
                <p>
                  <span className='footnote-label'>IBA Classification:</span>{' '}
                  {cocktail.iba}
                </p>
              </div>
            )}
          </div>
        </article>
      </div>
    </section>
  )
}
