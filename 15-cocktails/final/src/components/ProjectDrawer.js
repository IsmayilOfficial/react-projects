import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import ProjectRunnerDispatcher from './projectRunners/InteractiveRunners'

export default function ProjectDrawer({
  project,
  isOpen,
  onClose,
  onSelectProject,
  allProjects,
}) {
  const [activeTab, setActiveTab] = useState('demo') // 'demo' | 'arch'

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      setActiveTab('demo')
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen, project ? project.id : null])

  useEffect(() => {
    if (!isOpen) return
    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  if (!isOpen || !project) {
    return null
  }

  const currentIndex = allProjects
    ? allProjects.findIndex(p => p.id === project.id)
    : -1
  const prevProject =
    allProjects && currentIndex > 0 ? allProjects[currentIndex - 1] : null
  const nextProject =
    allProjects && currentIndex < allProjects.length - 1
      ? allProjects[currentIndex + 1]
      : null

  return (
    <div
      className='project-drawer-overlay'
      role='dialog'
      aria-modal='true'
      aria-labelledby='drawer-title'
    >
      <div className='project-drawer-backdrop' onClick={onClose} />
      <div className='project-drawer-panel'>
        {/* Top Header */}
        <header className='project-drawer-header'>
          <div className='drawer-header-main'>
            <div className='drawer-num-badge'>{project.number}</div>
            <div className='drawer-title-group'>
              <h2 id='drawer-title' className='drawer-title'>
                {project.title}
              </h2>
              <p className='drawer-folder-path'>/{project.folder}/final</p>
            </div>
          </div>

          <div className='drawer-header-actions'>
            {/* Quick switcher */}
            <div className='drawer-nav-group'>
              <button
                type='button'
                className='drawer-nav-arrow'
                onClick={() => prevProject && onSelectProject(prevProject)}
                disabled={!prevProject}
                title={prevProject ? 'Previous: ' + prevProject.title : ''}
                aria-label='Previous project'
              >
                ←
              </button>
              <span className='drawer-nav-counter'>
                {project.number} / {allProjects ? allProjects.length : 23}
              </span>
              <button
                type='button'
                className='drawer-nav-arrow'
                onClick={() => nextProject && onSelectProject(nextProject)}
                disabled={!nextProject}
                title={nextProject ? 'Next: ' + nextProject.title : ''}
                aria-label='Next project'
              >
                →
              </button>
            </div>

            <button
              type='button'
              className='drawer-close-btn'
              onClick={onClose}
              aria-label='Close interactive project drawer'
            >
              ✕
            </button>
          </div>
        </header>

        {/* Tab Switcher */}
        <div className='drawer-tabs-bar' role='tablist'>
          <button
            type='button'
            role='tab'
            aria-selected={activeTab === 'demo'}
            className={
              'drawer-tab-btn' + (activeTab === 'demo' ? ' is-active' : '')
            }
            onClick={() => setActiveTab('demo')}
          >
            Live Interactive Demo
          </button>
          <button
            type='button'
            role='tab'
            aria-selected={activeTab === 'arch'}
            className={
              'drawer-tab-btn' + (activeTab === 'arch' ? ' is-active' : '')
            }
            onClick={() => setActiveTab('arch')}
          >
            Source Architecture &amp; Notes
          </button>
        </div>

        {/* Main Content Area */}
        <main className='drawer-content-body'>
          {activeTab === 'demo' ? (
            <div className='drawer-demo-container'>
              {project.id === 15 ? (
                <div className='runner-card cocktails-spotlight-card'>
                  <div className='runner-header-row'>
                    <h3 className='runner-card-title'>Project 15: Cocktails DB</h3>
                    <span className='runner-meta-tag'>Full Flagship App</span>
                  </div>
                  <p className='spotlight-body'>
                    Cocktails DB is the flagship application of this 23-project
                    collection, running full-featured in this web instance with
                    real API data, debounced search, ingredient checklists,
                    tasting notes, dark luxury theme, and My Bar cabinet
                    inventory.
                  </p>
                  <div className='spotlight-actions'>
                    <Link
                      to='/cocktails'
                      className='btn btn-primary'
                      onClick={onClose}
                    >
                      Open Cocktails DB Catalog
                    </Link>
                    <Link
                      to='/my-bar'
                      className='btn btn-outline'
                      onClick={onClose}
                    >
                      Open My Bar Cabinet
                    </Link>
                  </div>
                </div>
              ) : (
                <ProjectRunnerDispatcher project={project} />
              )}
            </div>
          ) : (
            <div className='drawer-arch-container'>
              <div className='arch-section'>
                <h4 className='arch-heading'>Project Overview</h4>
                <p className='arch-copy'>{project.description}</p>
              </div>

              <div className='arch-section'>
                <h4 className='arch-heading'>Key Technical Concepts</h4>
                <div className='arch-tags-list'>
                  {project.concepts.split('·').map((concept, idx) => (
                    <span key={idx} className='arch-tag'>
                      {concept.trim()}
                    </span>
                  ))}
                </div>
              </div>

              <div className='arch-section'>
                <h4 className='arch-heading'>Directory Layout</h4>
                <div className='arch-tree-box'>
                  <pre>
{`/${project.folder}/
  ├── setup/          # Bare starter code for hands-on practice
  │   ├── src/
  │   └── package.json
  └── final/          # Production-grade completed reference
      ├── src/
      │   ├── App.js
      │   ├── index.css
      │   └── data.js
      └── package.json`}
                  </pre>
                </div>
              </div>

              <div className='arch-section'>
                <h4 className='arch-heading'>How to Run Locally</h4>
                <div className='arch-code-snippet'>
                  <code>
                    cd {project.folder}/final && npm install && npm start
                  </code>
                </div>
                <p className='arch-hint'>
                  Runs directly on port 3000 with zero external database configuration required.
                </p>
              </div>
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className='project-drawer-footer'>
          <div className='drawer-footer-info'>
            <span className='drawer-edition-badge'>{project.edition} Edition</span>
            <span className='meta-sep'>·</span>
            <span>{project.topic}</span>
          </div>
          <div className='drawer-footer-actions'>
            <button
              type='button'
              className='btn btn-outline'
              onClick={onClose}
            >
              Close Drawer
            </button>
          </div>
        </footer>
      </div>
    </div>
  )
}
