import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { useAuth } from '../context/AuthContext'

function Navbar() {
  const { logout, user } = useAuth()
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  function toggleTheme() {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }

  return (
    <nav>
      <Link to='/'>Homepage</Link>
      {user
        ?
        (<>
          <Link to='/games'>My Games</Link>
          <Link to='/games/community'>Community Games</Link>
          <Link to='/games/new'>Add a Game</Link>
          <button onClick={logout}>Sign Out</button>
        </>) :
        (<>
          <Link to='/sign-up'>Sign Up</Link>
          <Link to='/sign-in'>Sign In</Link>
        </>)}
      <button onClick={toggleTheme} className='theme-toggle'>
        {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
      </button>
    </nav>
  )
}

export default Navbar
