import React, { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import CocktailImage from '../components/CocktailImage'
import ProjectDrawer from '../components/ProjectDrawer'
import {
  TOPIC_FILTERS,
  PROJECTS_CATALOG,
  PRICING_TIERS,
} from '../data/projectsCatalog'

const SALES_CONTACT_EMAIL = 'tahmazov.ismayil@gmail.com'

function scrollToId(id) {
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

export default function Welcome() {
  const [selectedTopic, setSelectedTopic] = useState('All')
  const [query, setQuery] = useState('')
  const [selectedTier, setSelectedTier] = useState('studio')
  const [drawerProject, setDrawerProject] = useState(null)
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    note: '',
  })
  const [formError, setFormError] = useState('')
  const [submittedOrder, setSubmittedOrder] = useState(null)

  const filteredProjects = useMemo(
    function () {
      const normalized = query.trim().toLowerCase()
      return PROJECTS_CATALOG.filter(function (project) {
        const matchesGroup =
          selectedTopic === 'All' || project.filterGroup === selectedTopic
        if (!matchesGroup) {
          return false
        }
        if (!normalized) {
          return true
        }
        const haystack = [
          project.number,
          project.title,
          project.folder,
          project.topic,
          project.description,
          project.concepts,
          project.envKey,
        ]
          .join(' ')
          .toLowerCase()
        return haystack.indexOf(normalized) !== -1
      })
    },
    [selectedTopic, query]
  )

  const activeTierObj =
    PRICING_TIERS.find(function (t) {
      return t.id === selectedTier
    }) || PRICING_TIERS[1]

  function handleSelectTier(tierId) {
    setSelectedTier(tierId)
    setSubmittedOrder(null)
    setFormError('')
    scrollToId('request-access')
  }

  function handleFieldChange(field, value) {
    setFormState(function (prev) {
      const next = Object.assign({}, prev)
      next[field] = value
      return next
    })
    if (formError) {
      setFormError('')
    }
  }

  function handleInquirySubmit(e) {
    e.preventDefault()
    const cleanName = formState.name.trim()
    const cleanEmail = formState.email.trim()
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!cleanName) {
      setFormError('Please enter your full name to continue.')
      return
    }
    if (!cleanEmail || !emailPattern.test(cleanEmail)) {
      setFormError('Please enter a valid email address.')
      return
    }

    setFormError('')
    setSubmittedOrder({
      name: cleanName,
      email: cleanEmail,
      tierName: activeTierObj.name,
      tierPrice: activeTierObj.price,
      note: formState.note.trim(),
    })
    setFormState({ name: '', email: '', note: '' })
  }

  const hasActiveFilter = selectedTopic !== 'All' || query.trim() !== ''

  return (
    <div className='welcome-page'>
      {/* 1. Proposition / Hero */}
      <section className='welcome-hero'>
        <div className='container'>
          <div className='welcome-hero-grid'>
            <div className='welcome-hero-copy'>
              <p className='hero-kicker'>
                Complete Source Archive · 23 Projects
              </p>
              <h1 className='welcome-hero-title'>
                Twenty-three real React apps, from starter setup to final build.
              </h1>
              <p className='welcome-hero-subtitle'>
                One organized codebase covering hooks, forms, context, reducers,
                routing, and live API integrations—paired with dual setup and
                completed directories so you can study, teach, or ship faster.
              </p>
              <div className='welcome-hero-actions'>
                <button
                  type='button'
                  className='btn btn-primary'
                  onClick={function () {
                    scrollToId('pricing')
                  }}
                >
                  View Licensing & Pricing
                </button>
                <Link to='/cocktails' className='btn btn-outline'>
                  Open Live Demo
                </Link>
              </div>
              <p className='welcome-hero-facts'>
                <span>46 folders (setup &amp; final)</span>
                <span className='meta-sep' aria-hidden='true'>·</span>
                <span>Zero recurring fees</span>
                <span className='meta-sep' aria-hidden='true'>·</span>
                <span>Includes live Cocktails DB</span>
              </p>
            </div>

            <div className='welcome-hero-media'>
              <CocktailImage
                src='/images/hero-react-collection.jpg'
                alt='Sunlit minimalist developer desk with an aluminum laptop and linen-bound hardcover reference books'
                className='welcome-hero-photo'
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. What's Included / Editorial Craft */}
      <section id='included' className='welcome-band welcome-band-subtle'>
        <div className='container'>
          <div className='welcome-split'>
            <div className='welcome-split-media'>
              <CocktailImage
                src='/images/showcase-workspace-setup.jpg'
                alt='Two open blank linen notebooks side by side on a pale oak table symbolizing starter and completed editions'
                className='welcome-cover-photo'
              />
            </div>
            <div className='welcome-split-copy'>
              <p className='hero-kicker'>Dual Edition Structure</p>
              <h2 className='welcome-section-title'>
                Every project includes both a blank starter and finished code.
              </h2>
              <p className='welcome-body-copy'>
                Rather than handing you twenty-three finished black boxes, every
                folder separates the clean scaffolding in <code>setup/</code>{' '}
                from the complete working implementation in <code>final/</code>.
                Build each screen yourself, run it locally, and inspect the
                reference solution whenever you need clarity.
              </p>
              <div className='welcome-stat-strip'>
                <div className='welcome-stat-item'>
                  <span className='welcome-stat-num'>23</span>
                  <span className='welcome-stat-label'>Complete apps</span>
                </div>
                <div className='welcome-stat-item'>
                  <span className='welcome-stat-num'>46</span>
                  <span className='welcome-stat-label'>Starter &amp; final dirs</span>
                </div>
                <div className='welcome-stat-item'>
                  <span className='welcome-stat-num'>8</span>
                  <span className='welcome-stat-label'>Live API builds</span>
                </div>
              </div>
            </div>
          </div>

          <div className='welcome-split welcome-split-reverse'>
            <div className='welcome-split-copy'>
              <p className='hero-kicker'>Progressive Architecture</p>
              <h2 className='welcome-section-title'>
                Structured step by step, from single state to multi-route apps.
              </h2>
              <ul className='welcome-track-list'>
                <li className='welcome-track-row'>
                  <span className='track-index'>01</span>
                  <div className='track-info'>
                    <h3>State &amp; Effects</h3>
                    <p>
                      Birthday Reminder, Tours, Reviews, Questions, Menu, Tabs,
                      and Slider.
                    </p>
                  </div>
                  <span className='track-count'>7 apps</span>
                </li>
                <li className='welcome-track-row'>
                  <span className='track-index'>02</span>
                  <div className='track-info'>
                    <h3>Forms &amp; DOM Refs</h3>
                    <p>
                      Lorem Ipsum, Color Shades, Grocery Bud, and dynamic
                      Navbar height measurement.
                    </p>
                  </div>
                  <span className='track-count'>4 apps</span>
                </li>
                <li className='welcome-track-row'>
                  <span className='track-index'>03</span>
                  <div className='track-info'>
                    <h3>Context &amp; Reducer</h3>
                    <p>
                      Modal &amp; Sidebar, coordinate-driven Stripe Submenus,
                      and Shopping Cart state.
                    </p>
                  </div>
                  <span className='track-count'>3 apps</span>
                </li>
                <li className='welcome-track-row'>
                  <span className='track-index'>04</span>
                  <div className='track-info'>
                    <h3>Routing, Search &amp; Live APIs</h3>
                    <p>
                      Cocktails DB plus 8 advanced projects covering Markdown,
                      GitHub, Unsplash, OMDb, Algolia, and OpenTDB.
                    </p>
                  </div>
                  <span className='track-count'>9 apps</span>
                </li>
              </ul>
            </div>
            <div className='welcome-split-media'>
              <CocktailImage
                src='/images/showcase-ui-craft.jpg'
                alt='Stacked architectural layout cards, brass ruler, matte pen, ceramic espresso cup, and green clothbound folder on limestone'
                className='welcome-cover-photo'
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Full 23-Project Interactive Curriculum */}
      <section id='curriculum' className='welcome-band'>
        <div className='container'>
          <div className='welcome-catalog-header'>
            <div>
              <p className='hero-kicker'>Full Index</p>
              <h2 className='welcome-section-title'>
                Inspect every project in the collection.
              </h2>
            </div>
            <p className='welcome-catalog-note'>
              Filter by concept or search by package, folder name, or API.
            </p>
          </div>

          <div className='welcome-filter-toolbar'>
            <div
              className='tag-filter-buttons'
              role='tablist'
              aria-label='Filter projects by topic'
            >
              {TOPIC_FILTERS.map(function (topic) {
                const active = selectedTopic === topic.key
                return (
                  <button
                    key={topic.key}
                    type='button'
                    role='tab'
                    aria-selected={active}
                    className={'tag-filter-btn' + (active ? ' is-active' : '')}
                    onClick={function () {
                      setSelectedTopic(topic.key)
                    }}
                  >
                    {topic.label}
                  </button>
                )
              })}
            </div>

            <div className='welcome-search-wrap'>
              <label htmlFor='project-search-input' className='sr-only'>
                Search projects
              </label>
              <div className='search-field welcome-search-field'>
                <svg
                  className='search-icon'
                  width='16'
                  height='16'
                  viewBox='0 0 24 24'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='1.75'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  aria-hidden='true'
                >
                  <circle cx='11' cy='11' r='7' />
                  <path d='M21 21l-4.3-4.3' />
                </svg>
                <input
                  id='project-search-input'
                  type='search'
                  value={query}
                  placeholder='Search projects, APIs, or folders...'
                  onChange={function (e) {
                    setQuery(e.target.value)
                  }}
                />
                {query && (
                  <button
                    type='button'
                    className='search-clear'
                    onClick={function () {
                      setQuery('')
                    }}
                  >
                    Clear
                  </button>
                )}
              </div>
              <span className='result-count'>
                {filteredProjects.length} of {PROJECTS_CATALOG.length}
              </span>
            </div>
          </div>

          {filteredProjects.length === 0 ? (
            <div className='state-panel'>
              <h3>No matching projects</h3>
              <p>
                Nothing in the 23-project index matched &ldquo;{query}&rdquo;
                under the selected filter.
              </p>
              <button
                type='button'
                className='btn btn-outline'
                onClick={function () {
                  setSelectedTopic('All')
                  setQuery('')
                }}
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className='projects-ledger'>
              {filteredProjects.map(function (project) {
                return (
                  <article
                    key={project.id}
                    className={
                      'project-row' + (project.liveRoute ? ' is-featured' : '')
                    }
                  >
                    <div className='project-row-num'>{project.number}</div>
                    <div className='project-row-main'>
                      <div className='project-row-heading'>
                        <h3 className='project-row-title'>{project.title}</h3>
                        <span className='project-row-folder'>
                          /{project.folder}
                        </span>
                      </div>
                      <p className='project-row-desc'>{project.description}</p>
                      <p className='project-row-meta'>
                        <span>{project.edition}</span>
                        <span className='meta-sep' aria-hidden='true'>·</span>
                        <span>{project.concepts}</span>
                        {project.envKey && (
                          <React.Fragment>
                            <span className='meta-sep' aria-hidden='true'>·</span>
                            <span className='project-env-note'>
                              Env: {project.envKey}
                            </span>
                          </React.Fragment>
                        )}
                      </p>
                    </div>
                    <div className='project-row-action'>
                      {project.liveRoute ? (
                        <div className='project-action-dual'>
                          <Link
                            to={project.liveRoute}
                            className='btn btn-primary project-demo-btn'
                          >
                            Open App
                          </Link>
                          <button
                            type='button'
                            className='btn btn-outline project-demo-btn'
                            onClick={function () {
                              setDrawerProject(project)
                            }}
                          >
                            Preview
                          </button>
                        </div>
                      ) : (
                        <button
                          type='button'
                          className='btn btn-outline project-demo-btn'
                          onClick={function () {
                            setDrawerProject(project)
                          }}
                        >
                          Interactive Demo
                        </button>
                      )}
                    </div>
                  </article>
                )
              })}
            </div>
          )}
        </div>
      </section>

      {/* 4. Featured Live Demo Band */}
      <section id='demo' className='welcome-demo-band'>
        <div className='container'>
          <div className='welcome-demo-grid'>
            <div className='welcome-demo-copy'>
              <p className='demo-kicker'>Interactive Preview · Project 15</p>
              <h2 className='demo-title'>
                Test-drive the upgraded Cocktails DB right now.
              </h2>
              <p className='demo-body'>
                Before purchasing the full 23-project archive, explore Project
                15 live in this browser. It demonstrates the exact level of
                structure, error handling, responsive layout, and API resilience
                you get across the collection.
              </p>
              <ul className='demo-highlights'>
                <li>Debounced live search with AbortController cancellation</li>
                <li>Category, alcoholic preference, and IBA / Classic tag filters</li>
                <li>Full measured ingredient lists up to 15 items with checklists</li>
                <li>Locally persisted Favorites shelf with zero login required</li>
              </ul>
              <div className='demo-actions'>
                <Link to='/cocktails' className='btn demo-btn-light'>
                  Launch Cocktails DB
                </Link>
                <Link to='/favorites' className='demo-link-light'>
                  View Favorites Shelf →
                </Link>
              </div>
            </div>

            <div className='welcome-demo-media'>
              <CocktailImage
                src='/images/hero-cocktail.jpg'
                alt='Refined amber cocktail in a coupe glass resting on a stone bar counter in warm light'
                className='welcome-cover-photo'
              />
            </div>
          </div>

          <div className='demo-screenshots'>
            <div className='demo-screenshots-header'>
              <p className='demo-kicker'>Actual Browser Captures</p>
              <p className='demo-screenshots-note'>
                Select any view to open the live interface directly.
              </p>
            </div>
            <div className='demo-screenshots-grid'>
              <Link to='/cocktails' className='demo-shot-card'>
                <div className='demo-shot-frame'>
                  <img
                    src='/screenshots/05-cocktails-catalog.png'
                    alt='Cocktails DB IBA selection filter grid showing Americano, Angel Face, and Aviation cards'
                    className='demo-shot-img'
                  />
                </div>
                <span className='demo-shot-caption'>
                  Tag &amp; category filtering · /cocktails
                </span>
              </Link>
              <Link to='/cocktail/11003' className='demo-shot-card'>
                <div className='demo-shot-frame'>
                  <img
                    src='/screenshots/06-cocktails-recipe.png'
                    alt='Negroni recipe detail view with measured ingredients checklist and IBA tags'
                    className='demo-shot-img'
                  />
                </div>
                <span className='demo-shot-caption'>
                  Recipe detail &amp; checklist · /cocktail/11003
                </span>
              </Link>
              <Link to='/about' className='demo-shot-card'>
                <div className='demo-shot-frame'>
                  <img
                    src='/screenshots/07-cocktails-about.png'
                    alt='Cocktails DB editorial About page with bar photography'
                    className='demo-shot-img'
                  />
                </div>
                <span className='demo-shot-caption'>
                  Editorial About page · /about
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Pricing & Request Access */}
      <section id='pricing' className='welcome-band welcome-band-subtle'>
        <div className='container'>
          <div className='welcome-pricing-header'>
            <p className='hero-kicker'>Licensing</p>
            <h2 className='welcome-section-title'>
              Simple one-time access for solo builders, teams, and classes.
            </h2>
            <p className='welcome-body-copy'>
              Download every project directory once and keep the complete source
              code forever. No monthly renewal or locked runtime dependencies.
            </p>
          </div>

          <div className='pricing-grid'>
            {PRICING_TIERS.map(function (tier) {
              const isSelected = selectedTier === tier.id
              return (
                <article
                  key={tier.id}
                  className={
                    'pricing-card' +
                    (tier.featured ? ' is-featured' : '') +
                    (isSelected ? ' is-selected' : '')
                  }
                >
                  <div className='pricing-card-top'>
                    <h3 className='pricing-name'>{tier.name}</h3>
                    {tier.featured && (
                      <span className='pricing-recommended'>Most chosen</span>
                    )}
                  </div>
                  <div className='pricing-price-row'>
                    <span className='pricing-amount'>{tier.price}</span>
                    <span className='pricing-cadence'>{tier.cadence}</span>
                  </div>
                  <p className='pricing-desc'>{tier.description}</p>
                  <ul className='pricing-features'>
                    {tier.includes.map(function (line) {
                      return <li key={line}>{line}</li>
                    })}
                  </ul>
                  <button
                    type='button'
                    className={
                      'btn pricing-cta ' +
                      (tier.featured ? 'btn-primary' : 'btn-outline')
                    }
                    onClick={function () {
                      handleSelectTier(tier.id)
                    }}
                  >
                    {isSelected
                      ? 'Selected — Request Below'
                      : 'Select ' + tier.name}
                  </button>
                </article>
              )
            })}
          </div>

          {/* Inline Access Request / Checkout Inquiry Form */}
          <div id='request-access' className='inquiry-panel'>
            <div className='inquiry-copy'>
              <p className='hero-kicker'>Request Access</p>
              <h3>Reserve your {activeTierObj.name}</h3>
              <p>
                Enter your details below to receive the full repository download
                package and license invoice for{' '}
                <strong>
                  {activeTierObj.name} ({activeTierObj.price})
                </strong>
                , or email{' '}
                <a
                  href={'mailto:' + SALES_CONTACT_EMAIL}
                  className='inline-mail-link'
                >
                  {SALES_CONTACT_EMAIL}
                </a>{' '}
                directly.
              </p>
              <div className='inquiry-tier-switch' role='group' aria-label='Selected license'>
                {PRICING_TIERS.map(function (tier) {
                  return (
                    <button
                      key={tier.id}
                      type='button'
                      className={
                        'tag-filter-btn' +
                        (selectedTier === tier.id ? ' is-active' : '')
                      }
                      onClick={function () {
                        setSelectedTier(tier.id)
                        setSubmittedOrder(null)
                      }}
                    >
                      {tier.name} · {tier.price}
                    </button>
                  )
                })}
              </div>
            </div>

            {submittedOrder ? (
              <div className='inquiry-confirmation' role='status'>
                <p className='hero-kicker'>Request Recorded</p>
                <h4>Thank you, {submittedOrder.name}.</h4>
                <p>
                  Your inquiry for the{' '}
                  <strong>
                    {submittedOrder.tierName} ({submittedOrder.tierPrice})
                  </strong>{' '}
                  has been prepared for <strong>{submittedOrder.email}</strong>.
                  Send it directly to{' '}
                  <a
                    href={
                      'mailto:' +
                      SALES_CONTACT_EMAIL +
                      '?subject=' +
                      encodeURIComponent(
                        'React Projects License — ' + submittedOrder.tierName
                      ) +
                      '&body=' +
                      encodeURIComponent(
                        'Name: ' +
                          submittedOrder.name +
                          '\nEmail: ' +
                          submittedOrder.email +
                          '\nLicense: ' +
                          submittedOrder.tierName +
                          ' (' +
                          submittedOrder.tierPrice +
                          ')' +
                          (submittedOrder.note
                            ? '\nNotes: ' + submittedOrder.note
                            : '')
                      )
                    }
                    className='inline-mail-link'
                  >
                    {SALES_CONTACT_EMAIL}
                  </a>{' '}
                  to complete your order.
                </p>
                <div className='inquiry-confirm-actions'>
                  <a
                    href={
                      'mailto:' +
                      SALES_CONTACT_EMAIL +
                      '?subject=' +
                      encodeURIComponent(
                        'React Projects License — ' + submittedOrder.tierName
                      ) +
                      '&body=' +
                      encodeURIComponent(
                        'Name: ' +
                          submittedOrder.name +
                          '\nEmail: ' +
                          submittedOrder.email +
                          '\nLicense: ' +
                          submittedOrder.tierName +
                          ' (' +
                          submittedOrder.tierPrice +
                          ')' +
                          (submittedOrder.note
                            ? '\nNotes: ' + submittedOrder.note
                            : '')
                      )
                    }
                    className='btn btn-primary'
                  >
                    Email {SALES_CONTACT_EMAIL}
                  </a>
                  <button
                    type='button'
                    className='btn btn-outline'
                    onClick={function () {
                      setSubmittedOrder(null)
                    }}
                  >
                    Submit another request
                  </button>
                </div>
              </div>
            ) : (
              <form
                className='inquiry-form'
                onSubmit={handleInquirySubmit}
                noValidate
              >
                <div className='form-field'>
                  <label htmlFor='inquiry-name'>Full name</label>
                  <input
                    id='inquiry-name'
                    type='text'
                    value={formState.name}
                    placeholder='Alex Rivera'
                    onChange={function (e) {
                      handleFieldChange('name', e.target.value)
                    }}
                  />
                </div>
                <div className='form-field'>
                  <label htmlFor='inquiry-email'>Work or personal email</label>
                  <input
                    id='inquiry-email'
                    type='email'
                    value={formState.email}
                    placeholder='you@example.com'
                    onChange={function (e) {
                      handleFieldChange('email', e.target.value)
                    }}
                  />
                </div>
                <div className='form-field'>
                  <label htmlFor='inquiry-note'>
                    Team size or notes (optional)
                  </label>
                  <input
                    id='inquiry-note'
                    type='text'
                    value={formState.note}
                    placeholder='Cohort size, invoicing name, or questions'
                    onChange={function (e) {
                      handleFieldChange('note', e.target.value)
                    }}
                  />
                </div>
                {formError && (
                  <p className='inquiry-error' role='alert'>
                    {formError}
                  </p>
                )}
                <button type='submit' className='btn btn-primary inquiry-submit'>
                  Request {activeTierObj.name} · {activeTierObj.price}
                </button>
                <p className='inquiry-footnote'>
                  Preview mode: form validates locally and does not process
                  payments.
                </p>
              </form>
            )}
          </div>

          {hasActiveFilter && (
            <p className='sr-only'>
              Showing {filteredProjects.length} filtered projects.
            </p>
          )}
        </div>
      </section>

      <ProjectDrawer
        project={drawerProject}
        isOpen={Boolean(drawerProject)}
        onClose={function () {
          setDrawerProject(null)
        }}
        onSelectProject={function (p) {
          setDrawerProject(p)
        }}
        allProjects={PROJECTS_CATALOG}
      />
    </div>
  )
}
