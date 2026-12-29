import React from 'react'

export default function Loading({ label }) {
  return (
    <div className='loading-state' role='status' aria-live='polite'>
      <div className='loading-spinner' aria-hidden='true' />
      <p>{label || 'Preparing recipe...'}</p>
    </div>
  )
}
