import React from 'react'
import { Link } from 'react-router-dom'
import { useGlobalContext } from '../context'
import CocktailImage from './CocktailImage'

export default function Cocktail({ id, name, image, info, glass, category, iba, tags, barMatch }) {
  const { isFavorite, toggleFavorite, hasCocktailNotes } = useGlobalContext()
  const saved = isFavorite(id)
  const hasNotes = hasCocktailNotes(id)

  const metadataParts = []
  if (info) {
    metadataParts.push(info)
  }
  if (glass) {
    metadataParts.push(glass)
  } else if (category) {
    metadataParts.push(category)
  }

  const displayTags = Array.isArray(tags) ? tags.slice(0, 3) : []

  return (
    <article className='cocktail-card'>
      <div className='card-media-wrap'>
        <Link to={'/cocktail/' + id} className='card-image-link' aria-label={'View ' + name + ' recipe'}>
          <CocktailImage src={image} alt={name} className='card-image' />
        </Link>
        <button
          type='button'
          className={'favorite-toggle' + (saved ? ' is-saved' : '')}
          aria-pressed={saved}
          aria-label={saved ? 'Remove ' + name + ' from favorites' : 'Save ' + name + ' to favorites'}
          onClick={function () {
            toggleFavorite({
              id: id,
              name: name,
              image: image,
              info: info,
              glass: glass,
              category: category,
              iba: iba,
              tags: Array.isArray(tags) ? tags : [],
            })
          }}
        >
          <svg
            width='18'
            height='18'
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
        </button>
      </div>

      <div className='card-body'>
        {metadataParts.length > 0 && (
          <p className='card-meta'>
            {metadataParts.map(function (part, idx) {
              return (
                <React.Fragment key={part}>
                  {idx > 0 && <span className='meta-sep' aria-hidden='true'>·</span>}
                  <span>{part}</span>
                </React.Fragment>
              )
            })}
          </p>
        )}
        <h3 className='card-title'>
          <Link to={'/cocktail/' + id}>{name}</Link>
        </h3>
        {displayTags.length > 0 && (
          <p className='card-tags'>
            {displayTags.map(function (tag, idx) {
              return (
                <React.Fragment key={tag}>
                  {idx > 0 && <span className='meta-sep' aria-hidden='true'>·</span>}
                  <span>{tag}</span>
                </React.Fragment>
              )
            })}
          </p>
        )}
        <div className='card-actions'>
          <Link to={'/cocktail/' + id} className='card-link'>
            View recipe
            <span aria-hidden='true'> →</span>
          </Link>
          <div className='card-badges'>
            {barMatch && barMatch.canMake && (
              <span className='card-bar-badge is-ready' title='You have all ingredients in your My Bar cabinet'>
                Can make now
              </span>
            )}
            {barMatch && barMatch.oneAway && barMatch.missing && barMatch.missing[0] && (
              <span className='card-bar-badge is-one-away' title={'Missing: ' + barMatch.missing[0]}>
                Need: {barMatch.missing[0]}
              </span>
            )}
            {hasNotes && (
              <span className='card-note-indicator' title='Personal tasting notes saved'>
                Notes saved
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}
