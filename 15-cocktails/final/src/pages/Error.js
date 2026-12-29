import React, { useState } from 'react'
import { Link, useHistory } from 'react-router-dom'
import { useGlobalContext } from '../context'

export default function ErrorPage() {
  const { getRandomDrinkId } = useGlobalContext()
  const [picking, setPicking] = useState(false)
  const history = useHistory()

  async function handleRandom() {
    if (picking) {
      return
    }
    setPicking(true)
    try {
      const nextId = await getRandomDrinkId()
      history.push('/cocktail/' + nextId)
    } catch (err) {
      history.push('/cocktails')
    } finally {
      setPicking(false)
    }
  }

  return (
    <section className='page-section'>
      <div className='container'>
        <div className='state-panel'>
          <p className='hero-kicker'>Page Not Found</p>
          <h1>That page is off the menu.</h1>
          <p>
            The link you followed does not match any page in this catalog. Head
            back to Discover or pull a random recipe instead.
          </p>
          <div className='state-actions'>
            <Link to='/cocktails' className='btn btn-primary'>
              Back to Discover
            </Link>
            <Link to='/' className='btn btn-outline'>
              All Projects
            </Link>
            <button
              type='button'
              className='btn btn-outline'
              onClick={handleRandom}
              disabled={picking}
            >
              {picking ? 'Selecting...' : 'Random Drink'}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
