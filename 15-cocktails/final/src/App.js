import React, { useEffect } from 'react'
import {
  BrowserRouter as Router,
  Route,
  Switch,
  useLocation,
} from 'react-router-dom'
import Welcome from './pages/Welcome'
import Home from './pages/Home'
import MyBar from './pages/MyBar'
import Favorites from './pages/Favorites'
import About from './pages/About'
import SingleCocktail from './pages/SingleCocktail'
import ErrorPage from './pages/Error'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(
    function () {
      if (typeof window !== 'undefined' && window.scrollTo) {
        window.scrollTo(0, 0)
      }
    },
    [pathname]
  )
  return null
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className='app-shell'>
        <Navbar />
        <main className='app-main'>
          <Switch>
            <Route exact path='/'>
              <Welcome />
            </Route>
            <Route path='/cocktails'>
              <Home />
            </Route>
            <Route path='/my-bar'>
              <MyBar />
            </Route>
            <Route path='/favorites'>
              <Favorites />
            </Route>
            <Route path='/about'>
              <About />
            </Route>
            <Route path='/cocktail/:id'>
              <SingleCocktail />
            </Route>
            <Route path='*'>
              <ErrorPage />
            </Route>
          </Switch>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App

