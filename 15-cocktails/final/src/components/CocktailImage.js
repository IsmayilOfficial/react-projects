import React, { useState, useEffect } from 'react'

export default function CocktailImage({ src, alt, className }) {
  const [failed, setFailed] = useState(false)

  useEffect(
    function () {
      setFailed(false)
    },
    [src]
  )

  if (!src || failed) {
    return (
      <div className={'image-fallback ' + (className || '')} role='img' aria-label={alt}>
        <svg
          width='40'
          height='40'
          viewBox='0 0 24 24'
          fill='none'
          stroke='currentColor'
          strokeWidth='1.3'
          strokeLinecap='round'
          strokeLinejoin='round'
          aria-hidden='true'
        >
          <path d='M8 22h8' />
          <path d='M12 11v11' />
          <path d='m19 3-7 8-7-8Z' />
        </svg>
        <span className='image-fallback-label'>{alt}</span>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className || ''}
      referrerPolicy='no-referrer'
      onError={function () {
        setFailed(true)
      }}
    />
  )
}
