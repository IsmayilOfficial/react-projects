import React from 'react'
import { Link } from 'react-router-dom'
import { useGlobalContext } from '../context'
import { TAG_FILTER_OPTIONS } from '../utils/cocktailApi'

const ALCOHOLIC_OPTIONS = [
  { value: 'All', label: 'All Drinks' },
  { value: 'Alcoholic', label: 'Alcoholic' },
  { value: 'Non_Alcoholic', label: 'Non-Alcoholic' },
]

const BAR_MATCH_OPTIONS = [
  { value: 'all', label: 'All Catalog' },
  { value: 'can-make', label: 'Can Make Now' },
  { value: 'one-away', label: '1 Item Away' },
]

export default function FilterBar() {
  const {
    alcoholic,
    setAlcoholic,
    category,
    setCategory,
    categories,
    selectedTag,
    setSelectedTag,
    sortBy,
    setSortBy,
    cocktails,
    loading,
    hasActiveFilters,
    resetFilters,
    myBarFilter,
    setMyBarFilter,
    myBarIngredients,
  } = useGlobalContext()

  return (
    <div className='filter-bar' aria-label='Filter and sort cocktails'>
      <div className='filter-row-primary'>
        <div className='filter-group'>
          <div className='segmented-control' role='tablist' aria-label='Alcohol preference'>
            {ALCOHOLIC_OPTIONS.map(function (option) {
              const isActive = alcoholic === option.value
              return (
                <button
                  key={option.value}
                  type='button'
                  role='tab'
                  aria-selected={isActive}
                  className={'segment-btn' + (isActive ? ' is-active' : '')}
                  onClick={function () {
                    setAlcoholic(option.value)
                  }}
                >
                  {option.label}
                </button>
              )
            })}
          </div>

          <div className='select-wrap'>
            <label htmlFor='category-filter' className='sr-only'>
              Filter by category
            </label>
            <select
              id='category-filter'
              className='filter-select'
              value={category}
              onChange={function (e) {
                setCategory(e.target.value)
              }}
            >
              <option value='All'>All Categories</option>
              {categories.map(function (item) {
                return (
                  <option key={item} value={item}>
                    {item}
                  </option>
                )
              })}
            </select>
          </div>

          <div className='select-wrap'>
            <label htmlFor='sort-order' className='sr-only'>
              Sort cocktails
            </label>
            <select
              id='sort-order'
              className='filter-select'
              value={sortBy}
              onChange={function (e) {
                setSortBy(e.target.value)
              }}
            >
              <option value='name-asc'>Sort: A–Z</option>
              <option value='name-desc'>Sort: Z–A</option>
            </select>
          </div>
        </div>

        <div className='filter-meta'>
          <span className='result-count'>
            {loading
              ? 'Updating catalog...'
              : cocktails.length + (cocktails.length === 1 ? ' recipe' : ' recipes')}
          </span>
          {hasActiveFilters && (
            <button
              type='button'
              className='text-reset-btn'
              onClick={resetFilters}
            >
              Reset filters
            </button>
          )}
        </div>
      </div>

      <div className='tag-filter-row' role='group' aria-label='Filter by style tag'>
        <span className='tag-filter-label'>Style</span>
        <div className='tag-filter-buttons'>
          {TAG_FILTER_OPTIONS.map(function (option) {
            const isActive = selectedTag === option.value
            return (
              <button
                key={option.value}
                type='button'
                aria-pressed={isActive}
                className={'tag-filter-btn' + (isActive ? ' is-active' : '')}
                onClick={function () {
                  setSelectedTag(option.value)
                }}
              >
                {option.label}
              </button>
            )
          })}
        </div>
      </div>

      <div className='bar-match-filter-row' role='group' aria-label='Filter by My Bar inventory'>
        <div className='bar-match-left'>
          <span className='tag-filter-label'>My Bar Cabinet</span>
          <div className='segmented-control' role='tablist' aria-label='Cabinet availability'>
            {BAR_MATCH_OPTIONS.map(function (option) {
              const isActive = myBarFilter === option.value
              return (
                <button
                  key={option.value}
                  type='button'
                  role='tab'
                  aria-selected={isActive}
                  className={'segment-btn' + (isActive ? ' is-active' : '')}
                  onClick={function () {
                    setMyBarFilter(option.value)
                  }}
                >
                  {option.label}
                </button>
              )
            })}
          </div>
        </div>

        <Link to='/my-bar' className='cabinet-shortcut-link'>
          <span className='cabinet-icon' aria-hidden='true'>🍸</span>
          <span>Open My Bar Cabinet ({myBarIngredients.length})</span>
          <span aria-hidden='true'> →</span>
        </Link>
      </div>
    </div>
  )
}
