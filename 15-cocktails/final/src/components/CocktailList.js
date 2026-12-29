import React from 'react'
import Cocktail from './Cocktail'
import FilterBar from './FilterBar'
import { useGlobalContext } from '../context'

function SkeletonGrid() {
  const placeholders = [1, 2, 3, 4, 5, 6]
  return (
    <div className='cocktails-grid' aria-busy='true' aria-label='Loading cocktails'>
      {placeholders.map(function (n) {
        return (
          <div key={n} className='cocktail-card skeleton-card'>
            <div className='skeleton-media' />
            <div className='card-body'>
              <div className='skeleton-line skeleton-short' />
              <div className='skeleton-line skeleton-title' />
              <div className='skeleton-line skeleton-link' />
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default function CocktailList() {
  const {
    cocktails,
    loading,
    error,
    retryFetch,
    resetFilters,
    hasActiveFilters,
    debouncedSearch,
    category,
    selectedTag,
  } = useGlobalContext()

  let heading = 'Featured Collection'
  if (debouncedSearch) {
    heading = 'Results for "' + debouncedSearch + '"'
  } else if (selectedTag !== 'All') {
    heading = selectedTag + ' Selection'
  } else if (category !== 'All') {
    heading = category
  }

  return (
    <section className='catalog-section'>
      <div className='container'>
        <div className='catalog-header'>
          <h2 className='section-heading'>{heading}</h2>
        </div>

        <FilterBar />

        {loading && <SkeletonGrid />}

        {!loading && error && (
          <div className='state-panel' role='alert'>
            <h3>Could not load cocktails</h3>
            <p>{error}</p>
            <button type='button' className='btn btn-primary' onClick={retryFetch}>
              Try again
            </button>
          </div>
        )}

        {!loading && !error && cocktails.length < 1 && (
          <div className='state-panel'>
            <h3>No cocktails matched those criteria</h3>
            <p>
              Try a broader search term or switch back to all categories to keep
              exploring the bar list.
            </p>
            {hasActiveFilters && (
              <button
                type='button'
                className='btn btn-outline'
                onClick={resetFilters}
              >
                Reset filters
              </button>
            )}
          </div>
        )}

        {!loading && !error && cocktails.length > 0 && (
          <div className='cocktails-grid'>
            {cocktails.map(function (item) {
              return <Cocktail key={item.id} {...item} />
            })}
          </div>
        )}
      </div>
    </section>
  )
}
