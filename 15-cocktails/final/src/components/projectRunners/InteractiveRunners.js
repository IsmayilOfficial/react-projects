import React, { useState, useEffect, useRef } from 'react'

// --- Project 01: Birthday Reminder ---
export function BirthdayReminderRunner() {
  const initialPeople = [
    {
      id: 1,
      name: 'Bertie Yates',
      age: 29,
      role: 'Staff Engineer',
      initials: 'BY',
    },
    {
      id: 2,
      name: 'Hester Hogan',
      age: 32,
      role: 'Product Designer',
      initials: 'HH',
    },
    {
      id: 3,
      name: 'Larry Little',
      age: 36,
      role: 'DevOps Lead',
      initials: 'LL',
    },
    {
      id: 4,
      name: 'Sean Walsh',
      age: 34,
      role: 'Architect',
      initials: 'SW',
    },
    {
      id: 5,
      name: 'Lola Gardner',
      age: 29,
      role: 'Frontend Dev',
      initials: 'LG',
    },
  ]
  const [people, setPeople] = useState(initialPeople)

  return (
    <div className='runner-card birthday-runner'>
      <div className='runner-header-row'>
        <h3 className='runner-card-title'>{people.length} birthdays today</h3>
        <span className='runner-meta-tag'>useState list state</span>
      </div>
      <div className='birthday-list'>
        {people.map(person => (
          <div key={person.id} className='birthday-item'>
            <div className='birthday-avatar'>{person.initials}</div>
            <div className='birthday-details'>
              <h4 className='birthday-name'>{person.name}</h4>
              <p className='birthday-age'>
                {person.age} years · {person.role}
              </p>
            </div>
            <button
              type='button'
              className='text-reset-btn'
              onClick={() => setPeople(people.filter(p => p.id !== person.id))}
              title='Dismiss birthday'
            >
              Dismiss
            </button>
          </div>
        ))}
        {people.length === 0 && (
          <div className='runner-empty-state'>
            <p>No birthdays left on today's calendar.</p>
          </div>
        )}
      </div>
      <div className='runner-actions-row'>
        {people.length > 0 ? (
          <button
            type='button'
            className='btn btn-primary'
            onClick={() => setPeople([])}
          >
            Clear All Birthdays
          </button>
        ) : (
          <button
            type='button'
            className='btn btn-outline'
            onClick={() => setPeople(initialPeople)}
          >
            Reset Birthday List
          </button>
        )}
      </div>
    </div>
  )
}

// --- Project 02: Tours ---
export function ToursRunner() {
  const initialTours = [
    {
      id: 'rec1',
      name: 'Parisian Highlights & Saint-Germain Walk',
      info: 'Discover historic bistros, hidden courtyards, the Latin Quarter, and artisan chocolatiers with a certified architecture guide.',
      price: '$1,995',
    },
    {
      id: 'rec2',
      name: 'Emerald Coast of Western Ireland',
      info: 'Journey through Galway, the Cliffs of Moher, Connemara national parks, and evening traditional fiddle sessions.',
      price: '$2,450',
    },
    {
      id: 'rec3',
      name: 'Tokyo Neighborhoods & Tea Ceremonies',
      info: 'Explore Yanaka old town, Nakameguro canal craft shops, Tsukiji outer market, and tranquil Shinjuku Gyoen gardens.',
      price: '$3,100',
    },
  ]
  const [tours, setTours] = useState(initialTours)
  const [readMore, setReadMore] = useState({})

  function toggleReadMore(id) {
    setReadMore(prev => {
      const next = Object.assign({}, prev)
      next[id] = !prev[id]
      return next
    })
  }

  return (
    <div className='runner-card tours-runner'>
      <div className='runner-header-row'>
        <h3 className='runner-card-title'>Our Featured Tours</h3>
        <span className='runner-meta-tag'>{tours.length} available</span>
      </div>
      {tours.length === 0 ? (
        <div className='runner-empty-state'>
          <h4>No tours remaining in your queue</h4>
          <p>You dismissed all tour listings.</p>
          <button
            type='button'
            className='btn btn-primary'
            onClick={() => setTours(initialTours)}
          >
            Refresh Tours Feed
          </button>
        </div>
      ) : (
        <div className='tours-list'>
          {tours.map(tour => {
            const isExpanded = Boolean(readMore[tour.id])
            return (
              <div key={tour.id} className='tour-card-item'>
                <div className='tour-item-header'>
                  <h4 className='tour-name'>{tour.name}</h4>
                  <span className='tour-price'>{tour.price}</span>
                </div>
                <p className='tour-body'>
                  {isExpanded ? tour.info : tour.info.substring(0, 75) + '...'}
                  <button
                    type='button'
                    className='tour-read-btn'
                    onClick={() => toggleReadMore(tour.id)}
                  >
                    {isExpanded ? 'Show less' : 'Read more'}
                  </button>
                </p>
                <button
                  type='button'
                  className='btn btn-outline tour-dismiss-btn'
                  onClick={() => setTours(tours.filter(t => t.id !== tour.id))}
                >
                  Not interested
                </button>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

// --- Project 03: Reviews ---
export function ReviewsRunner() {
  const reviews = [
    {
      id: 1,
      name: 'Susan Smith',
      job: 'Senior Staff Engineer',
      quote:
        'The dual starter and final structure shaved days off our engineering onboarding. Every state hook pattern is clear and reproducible.',
    },
    {
      id: 2,
      name: 'Anna Johnson',
      job: 'Product Designer & Educator',
      quote:
        'Finally a curriculum repository without bloated frameworks. Pure React fundamentals with clean design discipline and zero telemetry.',
    },
    {
      id: 3,
      name: 'Peter Jones',
      job: 'Independent Consultant',
      quote:
        'Used Project 14 (Cart) and Project 15 (Cocktails) directly in customer workshop sprints. Exceptional production quality and typing.',
    },
    {
      id: 4,
      name: 'Bill Anderson',
      job: 'Engineering Director',
      quote:
        'A masterclass in modern React. The step-by-step evolution from useState to useReducer and Context is textbook excellence.',
    },
  ]
  const [index, setIndex] = useState(0)
  const current = reviews[index]

  function nextReview() {
    setIndex(prev => (prev + 1) % reviews.length)
  }
  function prevReview() {
    setIndex(prev => (prev - 1 + reviews.length) % reviews.length)
  }
  function randomReview() {
    let rand = Math.floor(Math.random() * reviews.length)
    if (rand === index) {
      rand = (index + 1) % reviews.length
    }
    setIndex(rand)
  }

  return (
    <div className='runner-card reviews-runner'>
      <div className='runner-header-row'>
        <h3 className='runner-card-title'>Student &amp; Team Reviews</h3>
        <span className='runner-meta-tag'>
          Review {index + 1} of {reviews.length}
        </span>
      </div>
      <div className='review-display-box'>
        <div className='review-avatar-circle'>
          {current.name.split(' ').map(n => n[0]).join('')}
        </div>
        <h4 className='review-author'>{current.name}</h4>
        <p className='review-role'>{current.job}</p>
        <blockquote className='review-quote'>&ldquo;{current.quote}&rdquo;</blockquote>
        <div className='review-controls'>
          <button
            type='button'
            className='btn btn-outline review-nav-btn'
            onClick={prevReview}
            aria-label='Previous review'
          >
            ←
          </button>
          <button
            type='button'
            className='btn btn-outline review-nav-btn'
            onClick={nextReview}
            aria-label='Next review'
          >
            →
          </button>
          <button
            type='button'
            className='btn btn-primary'
            onClick={randomReview}
          >
            Surprise Me
          </button>
        </div>
      </div>
    </div>
  )
}

// --- Project 04: Accordion ---
export function AccordionRunner() {
  const faqs = [
    {
      id: 1,
      q: 'Do I get access to both starter and final source code?',
      a: 'Yes. Every single one of the 23 projects includes two distinct directories: setup/ for hands-on building from scratch, and final/ for the complete reference implementation.',
    },
    {
      id: 2,
      q: 'Can I use this curriculum for commercial team training?',
      a: 'Yes. The Studio and Workshop tiers include explicit commercial and institutional distribution licenses.',
    },
    {
      id: 3,
      q: 'Are any external third-party servers required to run the apps?',
      a: 'Zero external backends are mandatory. All persistence runs directly in browser localStorage, with graceful mock APIs for offline development.',
    },
    {
      id: 4,
      q: 'What version of React is used across the projects?',
      a: 'Standard production React with functional components, hooks (useState, useEffect, useReducer, useRef, useCallback, useMemo), and React Router.',
    },
  ]
  const [openItems, setOpenItems] = useState({ 1: true })

  function toggleItem(id) {
    setOpenItems(prev => {
      const next = Object.assign({}, prev)
      next[id] = !prev[id]
      return next
    })
  }

  function handleExpandAll() {
    const all = {}
    faqs.forEach(f => {
      all[f.id] = true
    })
    setOpenItems(all)
  }

  function handleCollapseAll() {
    setOpenItems({})
  }

  return (
    <div className='runner-card accordion-runner'>
      <div className='runner-header-row'>
        <h3 className='runner-card-title'>Frequently Asked Questions</h3>
        <div className='runner-header-actions'>
          <button
            type='button'
            className='text-reset-btn'
            onClick={handleExpandAll}
          >
            Expand all
          </button>
          <span className='meta-sep'>·</span>
          <button
            type='button'
            className='text-reset-btn'
            onClick={handleCollapseAll}
          >
            Collapse all
          </button>
        </div>
      </div>
      <div className='accordion-list'>
        {faqs.map(item => {
          const isOpen = Boolean(openItems[item.id])
          return (
            <div
              key={item.id}
              className={'accordion-card-item' + (isOpen ? ' is-open' : '')}
            >
              <button
                type='button'
                className='accordion-trigger'
                onClick={() => toggleItem(item.id)}
                aria-expanded={isOpen}
              >
                <span className='accordion-title'>{item.q}</span>
                <span className='accordion-icon' aria-hidden='true'>
                  {isOpen ? '−' : '+'}
                </span>
              </button>
              {isOpen && <p className='accordion-body'>{item.a}</p>}
            </div>
          )
        })}
      </div>
    </div>
  )
}

// --- Project 05: Menu ---
export function MenuRunner() {
  const items = [
    {
      id: 1,
      title: 'Buttermilk Pancakes',
      category: 'breakfast',
      price: '$15.99',
      desc: 'Fluffy buttermilk stack with organic maple syrup and whipped cultured butter.',
    },
    {
      id: 2,
      title: 'Diner Smash Burger',
      category: 'lunch',
      price: '$13.99',
      desc: 'Double grass-fed smash patties, aged cheddar, pickles, and house secret sauce.',
    },
    {
      id: 3,
      title: 'Godzilla Milkshake',
      category: 'shakes',
      price: '$6.99',
      desc: 'Rich Madagascar vanilla shake blended with dark cocoa crumbs and roasted hazelnuts.',
    },
    {
      id: 4,
      title: 'Country Breakfast Skillet',
      category: 'breakfast',
      price: '$20.99',
      desc: 'Crispy herb potatoes, poached eggs, heirloom tomatoes, and sourdough toast.',
    },
    {
      id: 5,
      title: 'Smoked Egg & Avocado Toast',
      category: 'lunch',
      price: '$22.99',
      desc: 'Wood-smoked soft boiled egg, Hass avocado, dukkah spice, and micro herbs.',
    },
    {
      id: 6,
      title: 'Salted Caramel Bourbon Shake',
      category: 'shakes',
      price: '$18.99',
      desc: 'Salted caramel gelato, hint of bourbon reduction, and sea salt flakes.',
    },
  ]
  const [activeCategory, setActiveCategory] = useState('all')

  const filtered = items.filter(
    item => activeCategory === 'all' || item.category === activeCategory
  )

  return (
    <div className='runner-card menu-runner'>
      <div className='runner-header-row'>
        <h3 className='runner-card-title'>Bistro Menu Catalog</h3>
        <div className='menu-category-pills' role='tablist'>
          {['all', 'breakfast', 'lunch', 'shakes'].map(cat => (
            <button
              key={cat}
              type='button'
              className={
                'menu-tab-btn' + (activeCategory === cat ? ' is-active' : '')
              }
              onClick={() => setActiveCategory(cat)}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>
      </div>
      <div className='menu-items-grid'>
        {filtered.map(item => (
          <div key={item.id} className='menu-item-card'>
            <div className='menu-item-header'>
              <h4 className='menu-item-name'>{item.title}</h4>
              <span className='menu-item-price'>{item.price}</span>
            </div>
            <p className='menu-item-desc'>{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

// --- Project 08: Lorem Ipsum ---
export function LoremIpsumRunner() {
  const allParagraphs = [
    'Jelly-o brownie sweet roll biscuit bear claw cheesecake oat cake. Lemon drops wafer pastry jelly tiramisu muffin. Carrot cake sweet roll powder liquorice lemon drops dragée dessert.',
    'Chupa chups topping sweet marshmallow soufflé halvah apple pie cake. Chocolate cake pastry dessert caramels powder chocolate bar marshmallow. Cupcake sesame snaps dragée muffin biscuit.',
    'Icing pudding gingerbread donut cake chocolate bar tootsie roll sweet roll. Sesame snaps marzipan sweet cotton candy chocolate cake candy canes. Gummies toffee fruitcake croissant.',
    'Tootsie roll gummi bears dessert jelly beans marshmallow. Sugar plum pastry wafer cake apple pie pastry jujubes candy canes. Soufflé wafer lollipop pie fruitcake dessert pudding.',
    'Marzipan wafer jelly donut cake sesame snaps biscuit pastry lollipop. Apple pie sweet roll donut dragée chocolate cake cake. Tart wafer cake cotton candy brownie liquorice.',
    'Macaroon cake brownie cookie caramels jujubes liquorice muffin jelly. Marshmallow cake sweet roll dragée chocolate bar chocolate. Jujubes tiramisu powder liquorice cotton candy chocolate cake.',
  ]
  const [count, setCount] = useState(3)
  const [paragraphs, setParagraphs] = useState(allParagraphs.slice(0, 3))
  const [copied, setCopied] = useState(false)

  function handleGenerate(e) {
    e.preventDefault()
    let amount = parseInt(count, 10)
    if (isNaN(amount) || amount <= 0) amount = 1
    if (amount > allParagraphs.length) amount = allParagraphs.length
    setParagraphs(allParagraphs.slice(0, amount))
    setCopied(false)
  }

  function handleCopy() {
    const text = paragraphs.join('\n\n')
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <div className='runner-card lorem-runner'>
      <div className='runner-header-row'>
        <h3 className='runner-card-title'>Controlled Paragraph Generator</h3>
        <span className='runner-meta-tag'>Forms &amp; Input control</span>
      </div>
      <form onSubmit={handleGenerate} className='lorem-form'>
        <label htmlFor='lorem-count'>Paragraphs (1-6):</label>
        <input
          id='lorem-count'
          type='number'
          name='amount'
          min='1'
          max='6'
          value={count}
          onChange={e => setCount(e.target.value)}
        />
        <button type='submit' className='btn btn-primary'>
          Generate
        </button>
        <button
          type='button'
          className='btn btn-outline'
          onClick={handleCopy}
          disabled={paragraphs.length === 0}
        >
          {copied ? '✓ Copied to clipboard' : 'Copy All Text'}
        </button>
      </form>
      <div className='lorem-output'>
        {paragraphs.map((p, i) => (
          <p key={i} className='lorem-p'>
            {p}
          </p>
        ))}
      </div>
    </div>
  )
}

// --- Project 09: Color Generator ---
export function ColorGeneratorRunner() {
  const [hexInput, setHexInput] = useState('#c49a5a')
  const [colors, setColors] = useState([])
  const [copiedColor, setCopiedColor] = useState('')

  function generatePalette(baseHex) {
    // Basic tint & shade generation algorithm
    let clean = baseHex.replace('#', '')
    if (clean.length === 3) {
      clean = clean
        .split('')
        .map(c => c + c)
        .join('')
    }
    if (clean.length !== 6) {
      clean = 'c49a5a'
    }
    const r = parseInt(clean.substring(0, 2), 16) || 196
    const g = parseInt(clean.substring(2, 4), 16) || 154
    const b = parseInt(clean.substring(4, 6), 16) || 90

    const list = []
    // 5 Tints (lighter)
    for (let i = 5; i >= 1; i--) {
      const weight = i * 0.16
      const tr = Math.round(r + (255 - r) * weight)
      const tg = Math.round(g + (255 - g) * weight)
      const tb = Math.round(b + (255 - b) * weight)
      list.push({
        hex: `#${tr.toString(16).padStart(2, '0')}${tg
          .toString(16)
          .padStart(2, '0')}${tb.toString(16).padStart(2, '0')}`,
        weight: `+${Math.round(weight * 100)}%`,
        type: 'tint',
      })
    }
    // Base
    list.push({ hex: '#' + clean, weight: 'Base 0%', type: 'base' })
    // 5 Shades (darker)
    for (let i = 1; i <= 5; i++) {
      const weight = i * 0.16
      const sr = Math.round(r * (1 - weight))
      const sg = Math.round(g * (1 - weight))
      const sb = Math.round(b * (1 - weight))
      list.push({
        hex: `#${sr.toString(16).padStart(2, '0')}${sg
          .toString(16)
          .padStart(2, '0')}${sb.toString(16).padStart(2, '0')}`,
        weight: `-${Math.round(weight * 100)}%`,
        type: 'shade',
      })
    }
    setColors(list)
  }

  useEffect(() => {
    generatePalette(hexInput)
  }, [])

  function handleCopy(hex) {
    navigator.clipboard.writeText(hex).then(() => {
      setCopiedColor(hex)
      setTimeout(() => setCopiedColor(''), 2000)
    })
  }

  return (
    <div className='runner-card color-runner'>
      <div className='runner-header-row'>
        <h3 className='runner-card-title'>Tint &amp; Shade Palette Generator</h3>
        <span className='runner-meta-tag'>Interactive Swatch Engine</span>
      </div>
      <form
        onSubmit={e => {
          e.preventDefault()
          generatePalette(hexInput)
        }}
        className='color-input-form'
      >
        <label htmlFor='hex-input'>Base Hex:</label>
        <input
          id='hex-input'
          type='text'
          value={hexInput}
          onChange={e => setHexInput(e.target.value)}
          placeholder='#c49a5a'
        />
        <button type='submit' className='btn btn-primary'>
          Generate Palette
        </button>
        {copiedColor && (
          <span className='color-copied-toast'>Copied {copiedColor}!</span>
        )}
      </form>
      <div className='palette-grid'>
        {colors.map((c, i) => (
          <button
            key={i}
            type='button'
            className='color-swatch'
            style={{ backgroundColor: c.hex }}
            onClick={() => handleCopy(c.hex)}
            title={'Click to copy ' + c.hex}
          >
            <span className='color-swatch-weight'>{c.weight}</span>
            <span className='color-swatch-hex'>{c.hex}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

// --- Project 10: Grocery Bud ---
export function GroceryBudRunner() {
  const [name, setName] = useState('')
  const [list, setList] = useState(['Campari Bitter', 'Sweet Vermouth', 'London Dry Gin'])
  const [isEditing, setIsEditing] = useState(false)
  const [editID, setEditID] = useState(null)
  const [alert, setAlert] = useState({ show: false, msg: '', type: '' })

  function showAlert(show = false, type = '', msg = '') {
    setAlert({ show, type, msg })
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!name.trim()) {
      showAlert(true, 'danger', 'Please enter an item name.')
      return
    }
    if (name.trim() && isEditing) {
      setList(
        list.map((item, idx) => {
          if (idx === editID) {
            return name.trim()
          }
          return item
        })
      )
      setName('')
      setEditID(null)
      setIsEditing(false)
      showAlert(true, 'success', 'Item updated successfully.')
      return
    }
    setList([...list, name.trim()])
    setName('')
    showAlert(true, 'success', 'Item added to cabinet list.')
  }

  function removeItem(index) {
    setList(list.filter((_, idx) => idx !== index))
    showAlert(true, 'danger', 'Item removed.')
  }

  function editItem(index) {
    setIsEditing(true)
    setEditID(index)
    setName(list[index])
  }

  return (
    <div className='runner-card grocery-runner'>
      <div className='runner-header-row'>
        <h3 className='runner-card-title'>Grocery &amp; Bar Supply List</h3>
        <span className='runner-meta-tag'>CRUD &amp; Alert system</span>
      </div>
      {alert.show && (
        <div className={'grocery-alert alert-' + alert.type}>{alert.msg}</div>
      )}
      <form onSubmit={handleSubmit} className='grocery-form'>
        <input
          type='text'
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder='e.g. Angostura Bitters'
        />
        <button type='submit' className='btn btn-primary'>
          {isEditing ? 'Save Edit' : 'Add Item'}
        </button>
        {isEditing && (
          <button
            type='button'
            className='btn btn-outline'
            onClick={() => {
              setIsEditing(false)
              setName('')
              setEditID(null)
            }}
          >
            Cancel
          </button>
        )}
      </form>
      <div className='grocery-list'>
        {list.map((item, idx) => (
          <div key={idx} className='grocery-row'>
            <span className='grocery-item-title'>{item}</span>
            <div className='grocery-btn-group'>
              <button
                type='button'
                className='text-reset-btn'
                onClick={() => editItem(idx)}
              >
                Edit
              </button>
              <span className='meta-sep'>·</span>
              <button
                type='button'
                className='text-reset-btn text-danger'
                onClick={() => removeItem(idx)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
      {list.length > 0 && (
        <button
          type='button'
          className='btn btn-outline grocery-clear-btn'
          onClick={() => {
            setList([])
            showAlert(true, 'danger', 'All items cleared.')
          }}
        >
          Clear All Items
        </button>
      )}
    </div>
  )
}

// --- Project 14: Cart ---
export function CartRunner() {
  const initialItems = [
    { id: 1, title: 'Samsung Galaxy S23', price: 799.99, amount: 1 },
    { id: 2, title: 'Google Pixel 8 Pro', price: 899.99, amount: 2 },
    { id: 3, title: 'Xiaomi 13 Ultra', price: 699.99, amount: 1 },
  ]
  const [cart, setCart] = useState(initialItems)

  function increase(id) {
    setCart(
      cart.map(item => {
        if (item.id === id) {
          return Object.assign({}, item, { amount: item.amount + 1 })
        }
        return item
      })
    )
  }

  function decrease(id) {
    setCart(
      cart
        .map(item => {
          if (item.id === id) {
            return Object.assign({}, item, { amount: item.amount - 1 })
          }
          return item
        })
        .filter(item => item.amount > 0)
    )
  }

  function removeItem(id) {
    setCart(cart.filter(item => item.id !== id))
  }

  const total = cart
    .reduce((sum, item) => sum + item.price * item.amount, 0)
    .toFixed(2)
  const totalAmount = cart.reduce((sum, item) => sum + item.amount, 0)

  return (
    <div className='runner-card cart-runner'>
      <div className='runner-header-row'>
        <h3 className='runner-card-title'>Your Shopping Bag</h3>
        <span className='runner-meta-tag'>{totalAmount} items in bag</span>
      </div>
      {cart.length === 0 ? (
        <div className='runner-empty-state'>
          <h4>Your bag is currently empty</h4>
          <button
            type='button'
            className='btn btn-primary'
            onClick={() => setCart(initialItems)}
          >
            Refill Demo Cart
          </button>
        </div>
      ) : (
        <div className='cart-items-wrap'>
          {cart.map(item => (
            <div key={item.id} className='cart-row'>
              <div className='cart-item-info'>
                <h4 className='cart-item-title'>{item.title}</h4>
                <span className='cart-item-price'>
                  ${item.price.toFixed(2)}
                </span>
                <button
                  type='button'
                  className='text-reset-btn text-danger'
                  onClick={() => removeItem(item.id)}
                >
                  remove
                </button>
              </div>
              <div className='cart-qty-controls'>
                <button
                  type='button'
                  className='qty-btn'
                  onClick={() => increase(item.id)}
                  aria-label='Increase quantity'
                >
                  ▲
                </button>
                <span className='qty-value'>{item.amount}</span>
                <button
                  type='button'
                  className='qty-btn'
                  onClick={() => decrease(item.id)}
                  aria-label='Decrease quantity'
                >
                  ▼
                </button>
              </div>
            </div>
          ))}
          <div className='cart-total-bar'>
            <span className='cart-total-label'>Total</span>
            <span className='cart-total-num'>${total}</span>
          </div>
          <button
            type='button'
            className='btn btn-outline cart-clear-btn'
            onClick={() => setCart([])}
          >
            Clear Cart
          </button>
        </div>
      )}
    </div>
  )
}

// --- Project 16: Markdown Preview ---
export function MarkdownPreviewRunner() {
  const defaultMarkdown = `# Markdown Live Previewer
## Real-time rendering demo

Write standard markdown syntax on the left to see instant updates:

- **Bold text** and *italicized accents*
- Clean bullet lists and structured notes
- Inline code like \`const state = useState(0)\`

> "Clean code reads like well-written prose."
`
  const [markdown, setMarkdown] = useState(defaultMarkdown)

  // Lightweight markdown parser for preview
  function renderMarkdownToHtml(text) {
    let html = text
      .replace(/^# (.*$)/gim, '<h1>$1</h1>')
      .replace(/^## (.*$)/gim, '<h2>$1</h2>')
      .replace(/^### (.*$)/gim, '<h3>$1</h3>')
      .replace(/^\> (.*$)/gim, '<blockquote>$1</blockquote>')
      .replace(/\*\*(.*)\*\*/gim, '<strong>$1</strong>')
      .replace(/\*(.*)\*/gim, '<em>$1</em>')
      .replace(/`([^`]+)`/gim, '<code>$1</code>')
      .replace(/^- (.*$)/gim, '<li>$1</li>')
      .replace(/\n$/gim, '<br />')
    return html
  }

  return (
    <div className='runner-card markdown-runner'>
      <div className='runner-header-row'>
        <h3 className='runner-card-title'>Live Markdown Split Preview</h3>
        <span className='runner-meta-tag'>Dual Pane State</span>
      </div>
      <div className='markdown-split-panes'>
        <div className='markdown-pane-editor'>
          <label htmlFor='md-editor-input' className='sr-only'>
            Markdown Editor
          </label>
          <textarea
            id='md-editor-input'
            value={markdown}
            onChange={e => setMarkdown(e.target.value)}
            rows='10'
          />
        </div>
        <div
          className='markdown-pane-preview'
          dangerouslySetInnerHTML={{ __html: renderMarkdownToHtml(markdown) }}
        />
      </div>
    </div>
  )
}

// --- Project 23: Quiz ---
export function QuizRunner() {
  const quizQuestions = [
    {
      q: 'Which React hook handles asynchronous side effects like data fetching?',
      options: ['useCallback', 'useEffect', 'useMemo', 'useReducer'],
      correct: 1,
    },
    {
      q: 'How does React optimize re-renders when rendering lists of elements?',
      options: [
        'By generating class names',
        'By using unique "key" props',
        'By running multiple threads',
        'By caching the DOM string',
      ],
      correct: 1,
    },
    {
      q: 'What does the useReducer hook return?',
      options: [
        'A single dispatch function',
        'State value only',
        'A pair containing [state, dispatch]',
        'A memoized callback',
      ],
      correct: 2,
    },
    {
      q: 'Which API is used in modern browsers to cancel active fetch requests?',
      options: [
        'AbortController',
        'CancellationPromise',
        'RequestStopper',
        'FetchTerminator',
      ],
      correct: 0,
    },
  ]
  const [currentIdx, setCurrentIdx] = useState(0)
  const [score, setScore] = useState(0)
  const [isFinished, setIsFinished] = useState(false)
  const [selectedOption, setSelectedOption] = useState(null)

  function handleSelect(optionIdx) {
    if (selectedOption !== null) return
    setSelectedOption(optionIdx)
    if (optionIdx === quizQuestions[currentIdx].correct) {
      setScore(prev => prev + 1)
    }
    setTimeout(() => {
      if (currentIdx + 1 < quizQuestions.length) {
        setCurrentIdx(prev => prev + 1)
        setSelectedOption(null)
      } else {
        setIsFinished(true)
      }
    }, 900)
  }

  function handleRestart() {
    setCurrentIdx(0)
    setScore(0)
    setIsFinished(false)
    setSelectedOption(null)
  }

  return (
    <div className='runner-card quiz-runner'>
      <div className='runner-header-row'>
        <h3 className='runner-card-title'>React Knowledge Quiz</h3>
        <span className='runner-meta-tag'>
          Question {isFinished ? quizQuestions.length : currentIdx + 1} of{' '}
          {quizQuestions.length}
        </span>
      </div>
      {isFinished ? (
        <div className='quiz-results-card'>
          <h4>Quiz Completed!</h4>
          <p className='quiz-score-num'>
            You scored {score} / {quizQuestions.length} (
            {Math.round((score / quizQuestions.length) * 100)}%)
          </p>
          <button
            type='button'
            className='btn btn-primary'
            onClick={handleRestart}
          >
            Play Quiz Again
          </button>
        </div>
      ) : (
        <div className='quiz-question-box'>
          <h4 className='quiz-question-text'>
            {quizQuestions[currentIdx].q}
          </h4>
          <div className='quiz-options-list'>
            {quizQuestions[currentIdx].options.map((opt, idx) => {
              let optClass = 'quiz-option-btn'
              if (selectedOption !== null) {
                if (idx === quizQuestions[currentIdx].correct) {
                  optClass += ' is-correct'
                } else if (idx === selectedOption) {
                  optClass += ' is-wrong'
                }
              }
              return (
                <button
                  key={idx}
                  type='button'
                  className={optClass}
                  onClick={() => handleSelect(idx)}
                >
                  <span className='quiz-opt-letter'>
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className='quiz-opt-label'>{opt}</span>
                </button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}

// Master component that picks the runner based on project folder or ID
export default function ProjectRunnerDispatcher({ project }) {
  if (!project) return null

  const id = project.id || parseInt(project.number, 10)

  switch (id) {
    case 1:
      return <BirthdayReminderRunner />
    case 2:
      return <ToursRunner />
    case 3:
      return <ReviewsRunner />
    case 4:
      return <AccordionRunner />
    case 5:
      return <MenuRunner />
    case 8:
      return <LoremIpsumRunner />
    case 9:
      return <ColorGeneratorRunner />
    case 10:
      return <GroceryBudRunner />
    case 14:
      return <CartRunner />
    case 16:
      return <MarkdownPreviewRunner />
    case 23:
      return <QuizRunner />
    default:
      // Generic architectural interactive preview for other projects
      return (
        <div className='runner-card generic-runner'>
          <div className='runner-header-row'>
            <h3 className='runner-card-title'>{project.title}</h3>
            <span className='runner-meta-tag'>/{project.folder}</span>
          </div>
          <div className='generic-runner-body'>
            <p className='generic-runner-desc'>{project.description}</p>
            <div className='generic-runner-specs'>
              <div className='spec-row'>
                <span className='spec-label'>Core Concepts:</span>
                <span className='spec-val'>{project.concepts}</span>
              </div>
              <div className='spec-row'>
                <span className='spec-label'>Folder Directory:</span>
                <span className='spec-val'>/{project.folder}/setup &amp; /{project.folder}/final</span>
              </div>
              <div className='spec-row'>
                <span className='spec-label'>Primary Hooks:</span>
                <span className='spec-val'>{project.topic}</span>
              </div>
            </div>
            <div className='generic-runner-files'>
              <h4 className='files-header'>Included in this project archive:</h4>
              <ul className='files-list'>
                <li><code>App.js</code> — Clean top-level state orchestrator</li>
                <li><code>index.css</code> — Production styled layouts</li>
                <li><code>data.js</code> — Seed datasets &amp; API schemas</li>
                <li><code>setup/</code> &amp; <code>final/</code> twin directory trees</li>
              </ul>
            </div>
          </div>
        </div>
      )
  }
}
