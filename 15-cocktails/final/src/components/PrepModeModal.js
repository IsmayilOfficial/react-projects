import React, { useState, useEffect, useRef } from 'react'

export default function PrepModeModal({
  cocktail,
  isOpen,
  onClose,
  hasInMyBar,
  toggleMyBarIngredient,
}) {
  const [currentStep, setCurrentStep] = useState(0)
  const [checkedPours, setCheckedPours] = useState({})
  const [timerSeconds, setTimerSeconds] = useState(20)
  const [timerRunning, setTimerRunning] = useState(false)
  const [timerPreset, setTimerPreset] = useState(20)
  const timerRef = useRef(null)

  // Reset state when opened or cocktail changes
  useEffect(() => {
    if (isOpen) {
      setCurrentStep(0)
      setCheckedPours({})
      setTimerSeconds(20)
      setTimerPreset(20)
      setTimerRunning(false)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
      if (timerRef.current) {
        clearInterval(timerRef.current)
      }
    }
    return () => {
      document.body.style.overflow = ''
      if (timerRef.current) {
        clearInterval(timerRef.current)
      }
    }
  }, [isOpen, cocktail ? cocktail.id : null])

  // Timer interval handling
  useEffect(() => {
    if (timerRunning) {
      timerRef.current = setInterval(() => {
        setTimerSeconds(prev => {
          if (prev <= 1) {
            clearInterval(timerRef.current)
            setTimerRunning(false)
            return 0
          }
          return prev - 1
        })
      }, 1000)
    } else if (timerRef.current) {
      clearInterval(timerRef.current)
    }
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current)
      }
    }
  }, [timerRunning])

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return
    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        onClose()
      } else if (e.key === 'ArrowRight') {
        setCurrentStep(curr => Math.min(curr + 1, steps.length - 1))
      } else if (e.key === 'ArrowLeft') {
        setCurrentStep(curr => Math.max(curr - 1, 0))
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, cocktail])

  if (!isOpen || !cocktail) {
    return null
  }

  // Construct structured steps
  const steps = [
    {
      id: 'glassware',
      type: 'glassware',
      kicker: 'Step 1 of 4 · Station & Glassware',
      title: 'Prepare Your Glassware',
      glass: cocktail.glass || 'Cocktail glass',
      tip:
        cocktail.info === 'Alcoholic'
          ? 'Fill the ' +
            (cocktail.glass || 'cocktail glass') +
            ' with ice cubes to chill while assembling ingredients, or pull a chilled glass from the freezer.'
          : 'Prepare your ' +
            (cocktail.glass || 'glass') +
            ' and ensure quality fresh ice is at hand.',
    },
    {
      id: 'measure',
      type: 'measure',
      kicker: 'Step 2 of 4 · Measured Pour Station',
      title: 'Measure & Pour Ingredients',
      items: cocktail.ingredients || [],
      tip: 'Check off each ingredient as you measure into your shaker or mixing tin.',
    },
    {
      id: 'technique',
      type: 'technique',
      kicker: 'Step 3 of 4 · Mixing Technique & Dilution',
      title: 'Mix, Chill & Dilute',
      instructions: cocktail.instructions,
      tip: 'Use the built-in pour timer below to maintain consistent temperature and dilution.',
    },
    {
      id: 'finish',
      type: 'finish',
      kicker: 'Step 4 of 4 · Presentation & Serve',
      title: 'Strain, Garnish & Serve',
      glass: cocktail.glass,
      iba: cocktail.iba,
      tip: 'Discard the chilling ice from your serving glass, strain through a fine mesh strainer if shaken, and present immediately.',
    },
  ]

  const activeStepObj = steps[currentStep] || steps[0]

  function handleSetPreset(sec) {
    if (timerRef.current) {
      clearInterval(timerRef.current)
    }
    setTimerPreset(sec)
    setTimerSeconds(sec)
    setTimerRunning(false)
  }

  function handleToggleTimer() {
    if (timerSeconds === 0) {
      setTimerSeconds(timerPreset)
      setTimerRunning(true)
    } else {
      setTimerRunning(prev => !prev)
    }
  }

  function handleResetTimer() {
    if (timerRef.current) {
      clearInterval(timerRef.current)
    }
    setTimerRunning(false)
    setTimerSeconds(timerPreset)
  }

  function togglePourChecked(idx) {
    setCheckedPours(prev => {
      const next = Object.assign({}, prev)
      next[idx] = !prev[idx]
      return next
    })
  }

  return (
    <div
      className='prep-mode-overlay'
      role='dialog'
      aria-modal='true'
      aria-labelledby='prep-mode-title'
    >
      <div className='prep-mode-container'>
        {/* Top Header */}
        <header className='prep-mode-header'>
          <div className='prep-mode-title-wrap'>
            <span className='prep-mode-badge'>Bartender Prep Mode</span>
            <h2 id='prep-mode-title' className='prep-mode-drink-name'>
              {cocktail.name}
            </h2>
          </div>

          <div className='prep-mode-header-right'>
            <div className='prep-mode-nav-dots' aria-label='Step progress'>
              {steps.map((st, idx) => (
                <button
                  key={st.id}
                  type='button'
                  className={
                    'prep-dot-btn' + (idx === currentStep ? ' is-active' : '')
                  }
                  onClick={() => setCurrentStep(idx)}
                  aria-label={'Jump to ' + st.title}
                >
                  <span className='sr-only'>{st.title}</span>
                </button>
              ))}
            </div>
            <button
              type='button'
              className='btn btn-outline prep-exit-btn'
              onClick={onClose}
              aria-label='Exit bartender prep mode'
            >
              <span aria-hidden='true'>✕</span>
              <span>Exit (Esc)</span>
            </button>
          </div>
        </header>

        {/* Step Body */}
        <main className='prep-mode-body'>
          <p className='prep-step-kicker'>{activeStepObj.kicker}</p>
          <h1 className='prep-step-headline'>{activeStepObj.title}</h1>

          {/* STEP 1: Glassware */}
          {activeStepObj.type === 'glassware' && (
            <div className='prep-step-content prep-glass-content'>
              <div className='prep-glass-hero'>
                <div className='prep-glass-icon' aria-hidden='true'>
                  🍸
                </div>
                <div className='prep-glass-info'>
                  <span className='prep-spec-label'>Recommended Vessel</span>
                  <p className='prep-spec-value'>{activeStepObj.glass}</p>
                  <p className='prep-spec-instruction'>{activeStepObj.tip}</p>
                </div>
              </div>
              <div className='prep-glass-checklist'>
                <h3 className='prep-subhead'>Pre-flight checklist</h3>
                <ul className='prep-check-list'>
                  <li>✓ Clean shaker or mixing glass assembled</li>
                  <li>✓ Fine Hawthorne and mesh julep strainer ready</li>
                  <li>✓ Fresh, clear ice cubes retrieved</li>
                  <li>✓ Double jigger (1 oz / 2 oz or 25ml / 50ml) set up</li>
                </ul>
              </div>
            </div>
          )}

          {/* STEP 2: Ingredients Checklist with Cabinet status */}
          {activeStepObj.type === 'measure' && (
            <div className='prep-step-content prep-measure-content'>
              <p className='prep-step-intro'>{activeStepObj.tip}</p>
              <div className='prep-pour-table' role='list'>
                {activeStepObj.items.map((item, idx) => {
                  const isChecked = Boolean(checkedPours[idx])
                  const inCabinet = hasInMyBar ? hasInMyBar(item.name) : false
                  return (
                    <div
                      key={item.index || idx}
                      className={
                        'prep-pour-row' + (isChecked ? ' is-poured' : '')
                      }
                      role='listitem'
                    >
                      <button
                        type='button'
                        className='prep-pour-checkbox'
                        onClick={() => togglePourChecked(idx)}
                        aria-pressed={isChecked}
                        aria-label={
                          (isChecked ? 'Uncheck ' : 'Check ') +
                          item.name +
                          ' ' +
                          (item.measure || '')
                        }
                      >
                        <span className='prep-custom-check'>
                          {isChecked ? '✓' : ''}
                        </span>
                      </button>

                      <div
                        className='prep-pour-info'
                        onClick={() => togglePourChecked(idx)}
                      >
                        <span className='prep-pour-name'>{item.name}</span>
                        <span className='prep-pour-measure'>
                          {item.measure || 'To taste / Splash'}
                        </span>
                      </div>

                      {toggleMyBarIngredient && (
                        <div className='prep-pour-cabinet-action'>
                          <button
                            type='button'
                            className={
                              'prep-cabinet-toggle-btn' +
                              (inCabinet ? ' is-stocked' : '')
                            }
                            onClick={e => {
                              e.stopPropagation()
                              toggleMyBarIngredient(item.name)
                            }}
                            title={
                              inCabinet
                                ? 'In your My Bar cabinet'
                                : 'Add to My Bar cabinet'
                            }
                          >
                            {inCabinet ? '✓ In My Bar' : '+ Add to Bar'}
                          </button>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* STEP 3: Technique & Timer */}
          {activeStepObj.type === 'technique' && (
            <div className='prep-step-content prep-technique-content'>
              <div className='prep-technique-card'>
                <span className='prep-spec-label'>Mixologist Direction</span>
                <p className='prep-technique-text'>
                  {activeStepObj.instructions}
                </p>
              </div>

              {/* Mixology Pour/Stir Timer */}
              <div className='prep-timer-station'>
                <div className='prep-timer-header'>
                  <span className='prep-spec-label'>Dilution & Pour Timer</span>
                  <div className='prep-timer-presets'>
                    <button
                      type='button'
                      className={
                        'prep-preset-btn' +
                        (timerPreset === 15 ? ' is-active' : '')
                      }
                      onClick={() => handleSetPreset(15)}
                    >
                      15s Shake
                    </button>
                    <button
                      type='button'
                      className={
                        'prep-preset-btn' +
                        (timerPreset === 30 ? ' is-active' : '')
                      }
                      onClick={() => handleSetPreset(30)}
                    >
                      30s Stir
                    </button>
                    <button
                      type='button'
                      className={
                        'prep-preset-btn' +
                        (timerPreset === 45 ? ' is-active' : '')
                      }
                      onClick={() => handleSetPreset(45)}
                    >
                      45s Chill
                    </button>
                  </div>
                </div>

                <div
                  className={
                    'prep-timer-display' +
                    (timerSeconds === 0 ? ' is-done' : '') +
                    (timerRunning ? ' is-ticking' : '')
                  }
                >
                  <span className='prep-timer-digits'>
                    00:{timerSeconds < 10 ? '0' + timerSeconds : timerSeconds}
                  </span>
                  <span className='prep-timer-label'>
                    {timerSeconds === 0
                      ? 'Time! Strain & serve immediately.'
                      : timerRunning
                      ? 'Mixing in progress...'
                      : 'Timer ready'}
                  </span>
                </div>

                <div className='prep-timer-controls'>
                  <button
                    type='button'
                    className={
                      'btn ' + (timerRunning ? 'btn-outline' : 'btn-primary')
                    }
                    onClick={handleToggleTimer}
                  >
                    {timerRunning
                      ? 'Pause Timer'
                      : timerSeconds === 0
                      ? 'Restart'
                      : 'Start Timer'}
                  </button>
                  <button
                    type='button'
                    className='btn btn-outline'
                    onClick={handleResetTimer}
                  >
                    Reset
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: Garnish & Serve */}
          {activeStepObj.type === 'finish' && (
            <div className='prep-step-content prep-finish-content'>
              <div className='prep-finish-hero'>
                <div className='prep-finish-badge' aria-hidden='true'>
                  ✨
                </div>
                <h3 className='prep-finish-heading'>Cocktail Ready</h3>
                <p className='prep-finish-copy'>{activeStepObj.tip}</p>
                {activeStepObj.iba && (
                  <p className='prep-finish-iba'>
                    <strong>Official IBA Standard:</strong> {activeStepObj.iba}
                  </p>
                )}
                <div className='prep-finish-drink-summary'>
                  <span>Served in: {activeStepObj.glass}</span>
                  <span className='meta-sep' aria-hidden='true'>·</span>
                  <span>{cocktail.name}</span>
                </div>
              </div>
            </div>
          )}
        </main>

        {/* Footer Navigation */}
        <footer className='prep-mode-footer'>
          <div className='prep-footer-left'>
            <button
              type='button'
              className='btn btn-outline'
              onClick={() => setCurrentStep(curr => Math.max(curr - 1, 0))}
              disabled={currentStep === 0}
            >
              <span aria-hidden='true'>← </span>Previous step
            </button>
          </div>

          <div className='prep-footer-middle'>
            <span className='prep-step-indicator'>
              Step {currentStep + 1} of {steps.length}
            </span>
            <span className='prep-hotkey-hint'>
              Tip: Use Left/Right arrow keys to navigate
            </span>
          </div>

          <div className='prep-footer-right'>
            {currentStep < steps.length - 1 ? (
              <button
                type='button'
                className='btn btn-primary'
                onClick={() =>
                  setCurrentStep(curr => Math.min(curr + 1, steps.length - 1))
                }
              >
                Next step <span aria-hidden='true'>→</span>
              </button>
            ) : (
              <button
                type='button'
                className='btn btn-primary'
                onClick={onClose}
              >
                Finish &amp; Close
              </button>
            )}
          </div>
        </footer>
      </div>
    </div>
  )
}
