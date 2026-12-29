import React, { useState, useContext, useEffect, useCallback, useMemo } from 'react'
import {
  fetchCategories,
  fetchCocktails,
  fetchRandomCocktail,
} from './utils/cocktailApi'

const FAVORITES_STORAGE_KEY = 'cocktails_db_favorites_v1'
const NOTES_STORAGE_KEY = 'cocktails_db_notes_v1'
const AppContext = React.createContext()

function loadStoredFavorites() {
  try {
    const raw = window.localStorage.getItem(FAVORITES_STORAGE_KEY)
    if (!raw) {
      return []
    }
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch (err) {
    return []
  }
}

function loadStoredNotes() {
  try {
    const raw = window.localStorage.getItem(NOTES_STORAGE_KEY)
    if (!raw) {
      return {}
    }
    const parsed = JSON.parse(raw)
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
      ? parsed
      : {}
  } catch (err) {
    return {}
  }
}

const AppProvider = function ({ children }) {
  const [searchInput, setSearchInput] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [alcoholic, setAlcoholic] = useState('All')
  const [selectedTag, setSelectedTag] = useState('All')
  const [sortBy, setSortBy] = useState('name-asc')
  const [categories, setCategories] = useState([])
  const [cocktails, setCocktails] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [reloadNonce, setReloadNonce] = useState(0)
  const [favorites, setFavorites] = useState(loadStoredFavorites)
  const [cocktailNotes, setCocktailNotes] = useState(loadStoredNotes)

  useEffect(function () {
    const timer = window.setTimeout(function () {
      setDebouncedSearch(searchInput.trim())
    }, 320)
    return function () {
      window.clearTimeout(timer)
    }
  }, [searchInput])

  useEffect(function () {
    try {
      window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites))
    } catch (err) {
      // Ignore storage quota or restricted browsing errors
    }
  }, [favorites])

  useEffect(function () {
    try {
      window.localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(cocktailNotes))
    } catch (err) {
      // Ignore storage quota or restricted browsing errors
    }
  }, [cocktailNotes])

  useEffect(function () {
    let active = true
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null
    fetchCategories(controller ? controller.signal : undefined)
      .then(function (list) {
        if (active) {
          setCategories(list)
        }
      })
      .catch(function () {
        // Categories dropdown gracefully falls back to All if list fails
      })
    return function () {
      active = false
      if (controller) {
        controller.abort()
      }
    }
  }, [])

  useEffect(function () {
    let active = true
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null
    setLoading(true)
    setError('')

    fetchCocktails({
      searchTerm: debouncedSearch,
      category: category,
      alcoholic: alcoholic,
      tag: selectedTag,
      signal: controller ? controller.signal : undefined,
    })
      .then(function (items) {
        if (active) {
          setCocktails(items)
          setLoading(false)
        }
      })
      .catch(function (err) {
        if (!active || (err && err.name === 'AbortError')) {
          return
        }
        setCocktails([])
        setError('Unable to reach the cocktail catalog right now. Please try again.')
        setLoading(false)
      })

    return function () {
      active = false
      if (controller) {
        controller.abort()
      }
    }
  }, [debouncedSearch, category, alcoholic, selectedTag, reloadNonce])

  const sortedCocktails = useMemo(function () {
    const copy = cocktails.slice()
    copy.sort(function (a, b) {
      const comparison = a.name.localeCompare(b.name)
      return sortBy === 'name-desc' ? -comparison : comparison
    })
    return copy
  }, [cocktails, sortBy])

  const toggleFavorite = useCallback(function (drink) {
    if (!drink || !drink.id) {
      return
    }
    setFavorites(function (prev) {
      const exists = prev.some(function (item) {
        return item.id === drink.id
      })
      if (exists) {
        return prev.filter(function (item) {
          return item.id !== drink.id
        })
      }
      return [
        {
          id: drink.id,
          name: drink.name,
          image: drink.image,
          info: drink.info || '',
          glass: drink.glass || '',
          category: drink.category || '',
          iba: drink.iba || '',
          tags: Array.isArray(drink.tags) ? drink.tags : [],
        },
      ].concat(prev)
    })
  }, [])

  const isFavorite = useCallback(
    function (id) {
      return favorites.some(function (item) {
        return item.id === id
      })
    },
    [favorites]
  )

  const clearFavorites = useCallback(function () {
    setFavorites([])
  }, [])

  const getCocktailNotes = useCallback(
    function (id) {
      if (!id) {
        return null
      }
      const entry = cocktailNotes[String(id)]
      if (!entry || (!entry.tastingNote && !entry.prepTips)) {
        return null
      }
      return entry
    },
    [cocktailNotes]
  )

  const hasCocktailNotes = useCallback(
    function (id) {
      return Boolean(getCocktailNotes(id))
    },
    [getCocktailNotes]
  )

  const saveCocktailNotes = useCallback(function (id, payload) {
    if (!id) {
      return
    }
    const key = String(id)
    const tastingNote =
      payload && typeof payload.tastingNote === 'string'
        ? payload.tastingNote.trim()
        : ''
    const prepTips =
      payload && typeof payload.prepTips === 'string'
        ? payload.prepTips.trim()
        : ''

    setCocktailNotes(function (prev) {
      const next = Object.assign({}, prev)
      if (!tastingNote && !prepTips) {
        delete next[key]
        return next
      }
      next[key] = {
        tastingNote: tastingNote,
        prepTips: prepTips,
        updatedAt: new Date().toISOString(),
      }
      return next
    })
  }, [])

  const deleteCocktailNotes = useCallback(function (id) {
    if (!id) {
      return
    }
    const key = String(id)
    setCocktailNotes(function (prev) {
      if (!prev[key]) {
        return prev
      }
      const next = Object.assign({}, prev)
      delete next[key]
      return next
    })
  }, [])

  const resetFilters = useCallback(function () {
    setSearchInput('')
    setDebouncedSearch('')
    setCategory('All')
    setAlcoholic('All')
    setSelectedTag('All')
    setSortBy('name-asc')
  }, [])

  const retryFetch = useCallback(function () {
    setReloadNonce(function (n) {
      return n + 1
    })
  }, [])

  const hasActiveFilters =
    Boolean(searchInput.trim()) ||
    category !== 'All' ||
    alcoholic !== 'All' ||
    selectedTag !== 'All'

  const getRandomDrinkId = useCallback(async function () {
    const drink = await fetchRandomCocktail()
    return drink.id
  }, [])

  return (
    <AppContext.Provider
      value={{
        loading: loading,
        error: error,
        cocktails: sortedCocktails,
        searchInput: searchInput,
        setSearchInput: setSearchInput,
        debouncedSearch: debouncedSearch,
        category: category,
        setCategory: setCategory,
        categories: categories,
        alcoholic: alcoholic,
        setAlcoholic: setAlcoholic,
        selectedTag: selectedTag,
        setSelectedTag: setSelectedTag,
        sortBy: sortBy,
        setSortBy: setSortBy,
        favorites: favorites,
        toggleFavorite: toggleFavorite,
        isFavorite: isFavorite,
        clearFavorites: clearFavorites,
        getCocktailNotes: getCocktailNotes,
        hasCocktailNotes: hasCocktailNotes,
        saveCocktailNotes: saveCocktailNotes,
        deleteCocktailNotes: deleteCocktailNotes,
        resetFilters: resetFilters,
        retryFetch: retryFetch,
        hasActiveFilters: hasActiveFilters,
        getRandomDrinkId: getRandomDrinkId,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export const useGlobalContext = function () {
  return useContext(AppContext)
}

export { AppContext, AppProvider }
