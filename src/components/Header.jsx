import logo from '../assets/afod-logo.webp'
import { Link, useLocation } from 'react-router'
import { HugeiconsIcon } from '@hugeicons/react'
import { useState, useEffect } from 'react'
import { Sun02Icon, Moon02Icon, MenuSquareIcon } from '@hugeicons/core-free-icons'

const MOBILE_QUERY = '(max-width: 719px)'

export default function Header({hasHistory}) {
  const mql = window.matchMedia(MOBILE_QUERY)
  const { pathname } = useLocation()
  const [isDark, setIsDark] = useState(
    () => document.documentElement.classList.contains('dark-theme')
  )
  const [isHidden, setIsHidden] = useState(
    () => mql.matches
  )

  useEffect(() => {
    const breakpointChange = (e) => { 
      setIsHidden(e.matches)
    }
    mql.addEventListener('change', breakpointChange)
    return () => mql.removeEventListener('change', breakpointChange)
  }, [])

  const applyDarkMode = (bool) => {
    const root = document.documentElement
    root.classList.remove("dark-theme", "light-theme")
    root.classList.add(`${bool ? "dark" : "light"}-theme`)
    root.style.colorScheme = bool ? "dark" : "light"
  }

  const toggleNav = () => {
    setIsHidden(!isHidden)
  }

  const toggleTheme = () => {
    applyDarkMode(!isDark)
    setIsDark(!isDark)
  }

  useEffect(() => {
    if (mql.matches) setIsHidden(true)
  }, [pathname])

  return (
    <header className='header'>
      <Link className='site-title' to={hasHistory ? "/dashboard" : "/"}><img height="20px" src={`${import.meta.env.BASE_URL}${logo}`} /><span>A Frisson of Discovery</span></Link>
      <nav>
        <button className="transparent" onClick={toggleTheme}><HugeiconsIcon icon={isDark ? Sun02Icon : Moon02Icon} /></button>
        <button id='nav-toggle' className="transparent" onClick={toggleNav}><HugeiconsIcon icon={MenuSquareIcon} /></button>
        <ul className={isHidden ? "" : "shown"}>
          <li><Link to="/games">Games</Link></li>
          <li><Link to="/profile">Profile</Link></li>
          <li><Link to="/about">About</Link></li>
        </ul>
      </nav>
    </header>
  )
}