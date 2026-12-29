const API_BASE = 'https://www.thecocktaildb.com/api/json/v1/1'
const TAG_POOL_LETTERS = ['c', 'm', 's', 'n', 'a', 'b', 'f', 'g', 'p', 'w']
let cachedFullPool = null

export const TAG_FILTER_OPTIONS = [
  { value: 'All', label: 'All Tags' },
  { value: 'IBA', label: 'IBA' },
  { value: 'Classic', label: 'Classic' },
  { value: 'Contemporary', label: 'Contemporary' },
  { value: 'Unforgettables', label: 'Unforgettables' },
  { value: 'New Era', label: 'New Era' },
]

export const STAPLE_BAR_CATEGORIES = [
  {
    category: 'Base Spirits',
    items: ['Gin', 'Vodka', 'Bourbon', 'Rye Whiskey', 'Light Rum', 'Dark Rum', 'Tequila', 'Cognac', 'Mezcal'],
  },
  {
    category: 'Liqueurs & Fortified',
    items: ['Triple Sec', 'Campari', 'Sweet Vermouth', 'Dry Vermouth', 'Amaretto', 'Kahlua', 'Baileys irish cream', 'Maraschino Liqueur', 'Aperol', 'Cointreau'],
  },
  {
    category: 'Citrus & Mixers',
    items: ['Lemon Juice', 'Lime Juice', 'Simple Syrup', 'Orange Juice', 'Club Soda', 'Tonic Water', 'Ginger Beer', 'Grenadine', 'Pineapple Juice'],
  },
  {
    category: 'Bitters & Accents',
    items: ['Angostura Bitters', 'Orange Bitters', 'Mint', 'Egg White', 'Sugar'],
  },
]

export function formatTagLabel(raw) {
  const cleaned = typeof raw === 'string' ? raw.trim() : ''
  if (!cleaned) {
    return ''
  }
  if (cleaned.toUpperCase() === 'IBA') {
    return 'IBA'
  }
  if (cleaned === 'ContemporaryClassic') {
    return 'Contemporary Classic'
  }
  if (cleaned === 'NewEra') {
    return 'New Era'
  }
  if (cleaned === 'Unforgettables') {
    return 'Unforgettables'
  }
  if (cleaned === 'New Era Drinks') {
    return 'New Era'
  }
  if (cleaned === 'Contemporary Classics') {
    return 'Contemporary'
  }
  return cleaned.replace(/([a-z])([A-Z])/g, '$1 $2').trim()
}

export function extractDrinkTags(item) {
  const tags = []
  const seen = new Set()

  function pushTag(label) {
    const formatted = formatTagLabel(label)
    if (!formatted) {
      return
    }
    const key = formatted.toLowerCase()
    if (!seen.has(key)) {
      seen.add(key)
      tags.push(formatted)
    }
  }

  const rawIba = typeof item.strIBA === 'string' ? item.strIBA.trim() : ''
  const rawTags = typeof item.strTags === 'string' ? item.strTags : ''
  const parsedRawTags = rawTags
    .split(',')
    .map(function (t) {
      return t.trim()
    })
    .filter(Boolean)

  if (rawIba) {
    pushTag('IBA')
    if (rawIba === 'Unforgettables') {
      pushTag('Unforgettables')
      pushTag('Classic')
    } else if (rawIba === 'Contemporary Classics') {
      pushTag('Contemporary')
      pushTag('Classic')
    } else if (rawIba === 'New Era Drinks') {
      pushTag('New Era')
    } else {
      pushTag(rawIba)
    }
  }

  parsedRawTags.forEach(function (raw) {
    if (raw === 'ContemporaryClassic') {
      pushTag('Contemporary')
      pushTag('Classic')
    } else {
      pushTag(raw)
    }
  })

  return tags
}

export function getFilterKeyForTag(tagLabel) {
  const lower = (tagLabel || '').toLowerCase()
  if (lower === 'iba') return 'IBA'
  if (lower === 'classic') return 'Classic'
  if (lower === 'contemporary' || lower === 'contemporary classic') return 'Contemporary'
  if (lower === 'unforgettables') return 'Unforgettables'
  if (lower === 'new era' || lower === 'new era drinks') return 'New Era'
  return ''
}

export function matchesTagFilter(drink, filterTag) {
  if (!filterTag || filterTag === 'All') {
    return true
  }
  const tags = Array.isArray(drink.tags) ? drink.tags : []
  const iba = (drink.iba || '').toLowerCase()
  const target = filterTag.toLowerCase()

  if (target === 'iba') {
    return Boolean(iba) || tags.some(function (t) { return t.toLowerCase() === 'iba' })
  }
  if (target === 'classic') {
    return (
      iba.indexOf('unforgettables') !== -1 ||
      iba.indexOf('contemporary classics') !== -1 ||
      tags.some(function (t) { return t.toLowerCase().indexOf('classic') !== -1 })
    )
  }
  if (target === 'contemporary') {
    return (
      iba.indexOf('contemporary') !== -1 ||
      tags.some(function (t) { return t.toLowerCase().indexOf('contemporary') !== -1 })
    )
  }
  if (target === 'unforgettables') {
    return (
      iba.indexOf('unforgettables') !== -1 ||
      tags.some(function (t) { return t.toLowerCase() === 'unforgettables' })
    )
  }
  if (target === 'new era') {
    return (
      iba.indexOf('new era') !== -1 ||
      tags.some(function (t) { return t.toLowerCase().indexOf('new era') !== -1 })
    )
  }
  return tags.some(function (t) { return t.toLowerCase() === target })
}

export function extractDrinkIngredients(item) {
  const list = []
  for (let i = 1; i <= 15; i += 1) {
    const rawName = item && item['strIngredient' + i]
    const name = typeof rawName === 'string' ? rawName.trim() : ''
    if (name) {
      list.push(name)
    }
  }
  return list
}

export function normalizeIngredientName(name) {
  if (!name || typeof name !== 'string') {
    return ''
  }
  return name
    .toLowerCase()
    .replace(/^fresh\s+/, '')
    .trim()
}

export function matchesIngredient(drinkIng, userCabinetSet) {
  const dNorm = normalizeIngredientName(drinkIng)
  if (!dNorm) {
    return false
  }
  if (userCabinetSet.has(dNorm)) {
    return true
  }

  const iterator = userCabinetSet.values()
  let next = iterator.next()
  while (!next.done) {
    const userItem = next.value
    if (dNorm === userItem) {
      return true
    }
    if (dNorm.indexOf(userItem) !== -1 || userItem.indexOf(dNorm) !== -1) {
      return true
    }
    if (
      (dNorm.indexOf('bourbon') !== -1 ||
        dNorm.indexOf('whiskey') !== -1 ||
        dNorm.indexOf('rye') !== -1) &&
      (userItem.indexOf('bourbon') !== -1 ||
        userItem.indexOf('whiskey') !== -1 ||
        userItem.indexOf('rye') !== -1)
    ) {
      return true
    }
    if (
      (dNorm.indexOf('triple sec') !== -1 || dNorm.indexOf('cointreau') !== -1) &&
      (userItem.indexOf('triple sec') !== -1 || userItem.indexOf('cointreau') !== -1)
    ) {
      return true
    }
    if (
      dNorm.indexOf('vermouth') !== -1 &&
      userItem.indexOf('vermouth') !== -1
    ) {
      if (dNorm.indexOf('sweet') !== -1 && userItem.indexOf('sweet') !== -1) return true
      if (dNorm.indexOf('dry') !== -1 && userItem.indexOf('dry') !== -1) return true
    }
    next = iterator.next()
  }
  return false
}

export function evaluateBarMatch(drinkIngredients, userCabinetList) {
  const list = Array.isArray(drinkIngredients) ? drinkIngredients : []
  const userCabinetSet = new Set(
    (userCabinetList || []).map(normalizeIngredientName).filter(Boolean)
  )

  if (list.length === 0 || userCabinetSet.size === 0) {
    return {
      total: list.length,
      matched: [],
      missing: list,
      canMake: false,
      oneAway: false,
      matchPercentage: 0,
    }
  }

  const matched = []
  const missing = []

  list.forEach(function (ing) {
    if (matchesIngredient(ing, userCabinetSet)) {
      matched.push(ing)
    } else {
      missing.push(ing)
    }
  })

  const canMake = missing.length === 0 && list.length > 0
  const oneAway = missing.length === 1 && list.length > 1
  const matchPercentage = Math.round((matched.length / list.length) * 100)

  return {
    total: list.length,
    matched: matched,
    missing: missing,
    canMake: canMake,
    oneAway: oneAway,
    matchPercentage: matchPercentage,
  }
}

export function normalizeDrinkSummary(item, fallback) {
  const defaults = fallback || {}
  const extractedIngredients = extractDrinkIngredients(item)
  return {
    id: item.idDrink,
    name: item.strDrink,
    image: item.strDrinkThumb,
    info: item.strAlcoholic || defaults.info || '',
    glass: item.strGlass || defaults.glass || '',
    category: item.strCategory || defaults.category || '',
    iba: item.strIBA || defaults.iba || '',
    tags: item.strIBA || item.strTags ? extractDrinkTags(item) : (defaults.tags || []),
    ingredients:
      extractedIngredients.length > 0
        ? extractedIngredients
        : (defaults.ingredients || []),
  }
}

export function normalizeDrinkDetail(item) {
  const ingredients = []
  for (let i = 1; i <= 15; i += 1) {
    const rawName = item['strIngredient' + i]
    const rawMeasure = item['strMeasure' + i]
    const name = typeof rawName === 'string' ? rawName.trim() : ''
    if (name) {
      ingredients.push({
        index: i,
        name: name,
        measure: typeof rawMeasure === 'string' ? rawMeasure.trim() : '',
      })
    }
  }

  return {
    id: item.idDrink,
    name: item.strDrink,
    image: item.strDrinkThumb,
    info: item.strAlcoholic || '',
    category: item.strCategory || '',
    glass: item.strGlass || '',
    instructions: item.strInstructions || 'No preparation notes provided.',
    iba: item.strIBA || '',
    tags: extractDrinkTags(item),
    ingredients: ingredients,
  }
}

async function fetchJson(url, signal) {
  const response = await fetch(url, { signal: signal })
  if (!response.ok) {
    throw new Error('Request failed with status ' + response.status)
  }
  return response.json()
}

async function loadFullDetailPool(signal) {
  if (cachedFullPool) {
    return cachedFullPool
  }
  const responses = await Promise.all(
    TAG_POOL_LETTERS.map(function (letter) {
      return fetchJson(API_BASE + '/search.php?s=' + letter, signal)
    })
  )
  const seen = new Set()
  const pool = []
  responses.forEach(function (data) {
    const drinks = data && Array.isArray(data.drinks) ? data.drinks : []
    drinks.forEach(function (item) {
      if (item && item.idDrink && !seen.has(item.idDrink)) {
        seen.add(item.idDrink)
        pool.push(item)
      }
    })
  })
  cachedFullPool = pool
  return pool
}

export async function fetchCategories(signal) {
  const data = await fetchJson(API_BASE + '/list.php?c=list', signal)
  if (!data || !Array.isArray(data.drinks)) {
    return []
  }
  return data.drinks
    .map(function (item) {
      return item.strCategory
    })
    .filter(Boolean)
    .sort(function (a, b) {
      return a.localeCompare(b)
    })
}

export function formatAlcoholicLabel(value) {
  if (value === 'Non_Alcoholic') {
    return 'Non-Alcoholic'
  }
  if (value === 'Optional_alcohol') {
    return 'Optional Alcohol'
  }
  return value || ''
}

function matchesAlcoholicFilter(drinkInfo, filterValue) {
  if (filterValue === 'All') {
    return true
  }
  const normalizedInfo = (drinkInfo || '').toLowerCase()
  if (filterValue === 'Alcoholic') {
    return normalizedInfo === 'alcoholic'
  }
  if (filterValue === 'Non_Alcoholic') {
    return normalizedInfo === 'non alcoholic' || normalizedInfo === 'non-alcoholic'
  }
  return true
}

export async function fetchCocktails(params) {
  const searchTerm = (params.searchTerm || '').trim()
  const category = params.category || 'All'
  const alcoholic = params.alcoholic || 'All'
  const tag = params.tag || 'All'
  const myBarFilter = params.myBarFilter || 'all'
  const myBarIngredients = params.myBarIngredients || []
  const signal = params.signal

  let baseDrinks = []

  if (searchTerm) {
    const data = await fetchJson(
      API_BASE + '/search.php?s=' + encodeURIComponent(searchTerm),
      signal
    )
    const drinks = data && Array.isArray(data.drinks) ? data.drinks : []
    baseDrinks = drinks.map(function (item) {
      return normalizeDrinkSummary(item)
    })
  } else if (tag !== 'All' || myBarFilter !== 'all') {
    const pool = await loadFullDetailPool(signal)
    baseDrinks = pool.map(function (item) {
      return normalizeDrinkSummary(item)
    })
  } else if (category !== 'All' && alcoholic !== 'All') {
    const results = await Promise.all([
      fetchJson(API_BASE + '/filter.php?c=' + encodeURIComponent(category), signal),
      fetchJson(API_BASE + '/filter.php?a=' + encodeURIComponent(alcoholic), signal),
    ])
    const catDrinks = results[0] && Array.isArray(results[0].drinks) ? results[0].drinks : []
    const alcDrinks = results[1] && Array.isArray(results[1].drinks) ? results[1].drinks : []
    const alcIds = new Set(
      alcDrinks.map(function (item) {
        return item.idDrink
      })
    )
    baseDrinks = catDrinks
      .filter(function (item) {
        return alcIds.has(item.idDrink)
      })
      .map(function (item) {
        return normalizeDrinkSummary(item, {
          category: category,
          info: formatAlcoholicLabel(alcoholic),
        })
      })
  } else if (category !== 'All') {
    const data = await fetchJson(
      API_BASE + '/filter.php?c=' + encodeURIComponent(category),
      signal
    )
    const drinks = data && Array.isArray(data.drinks) ? data.drinks : []
    baseDrinks = drinks.map(function (item) {
      return normalizeDrinkSummary(item, { category: category })
    })
  } else if (alcoholic !== 'All') {
    const data = await fetchJson(
      API_BASE + '/filter.php?a=' + encodeURIComponent(alcoholic),
      signal
    )
    const drinks = data && Array.isArray(data.drinks) ? data.drinks : []
    baseDrinks = drinks.map(function (item) {
      return normalizeDrinkSummary(item, {
        info: formatAlcoholicLabel(alcoholic),
      })
    })
  } else {
    const data = await fetchJson(API_BASE + '/search.php?s=c', signal)
    const drinks = data && Array.isArray(data.drinks) ? data.drinks : []
    baseDrinks = drinks.map(function (item) {
      return normalizeDrinkSummary(item)
    })
  }

  // Filter and attach bar matching scores
  return baseDrinks
    .filter(function (item) {
      const matchesCat = category === 'All' || item.category === category
      const matchesAlc = matchesAlcoholicFilter(item.info, alcoholic)
      const matchesTag = matchesTagFilter(item, tag)
      return matchesCat && matchesAlc && matchesTag
    })
    .map(function (item) {
      const match = evaluateBarMatch(item.ingredients, myBarIngredients)
      return Object.assign({}, item, { barMatch: match })
    })
    .filter(function (item) {
      if (myBarFilter === 'can-make') {
        return item.barMatch && item.barMatch.canMake
      }
      if (myBarFilter === 'one-away') {
        return item.barMatch && item.barMatch.oneAway
      }
      return true
    })
}

export async function fetchCocktailById(id, signal) {
  const data = await fetchJson(
    API_BASE + '/lookup.php?i=' + encodeURIComponent(id),
    signal
  )
  if (!data || !Array.isArray(data.drinks) || data.drinks.length === 0) {
    return null
  }
  return normalizeDrinkDetail(data.drinks[0])
}

export async function fetchRandomCocktail() {
  const data = await fetchJson(API_BASE + '/random.php')
  if (!data || !Array.isArray(data.drinks) || data.drinks.length === 0) {
    throw new Error('No cocktail returned')
  }
  return normalizeDrinkDetail(data.drinks[0])
}
