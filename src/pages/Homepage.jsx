import { Link } from 'react-router'
import { useAuth } from '../context/AuthContext'
import './Homepage.css'

function Homepage() {
  const { user } = useAuth()

  return (
    <div className='homepage'>
      <section className='hero'>
        <h1 className='hero-title'>Game<span>Vault</span></h1>
        <p className='hero-text'>
          Your personal gaming library. Track the games you own, set your progress,
          rate them, and see what the community is playing.
        </p>

        {user ? (
          <div className='hero-buttons'>
            <Link to='/games' className='hero-button primary'>My Games</Link>
            <Link to='/games/community' className='hero-button secondary'>Community Games</Link>
          </div>
        ) : (
          <div className='hero-buttons'>
            <Link to='/sign-up' className='hero-button primary'>Get Started</Link>
            <Link to='/sign-in' className='hero-button secondary'>Sign In</Link>
          </div>
        )}
      </section>

      <h2 className='section-title'>What you can do</h2>

      <section className='features'>
        <div className='feature-card'>
          <h3>Build Your Library</h3>
          <p>Add every game you own with its platform, genre and cover art.</p>
        </div>

        <div className='feature-card'>
          <h3>Track Your Progress</h3>
          <p>Mark games as Playing, Completed or Dropped and give them a rating.</p>
        </div>

        <div className='feature-card'>
          <h3>Review Games</h3>
          <p>Leave reviews on games in the community and read what others think.</p>
        </div>
      </section>
    </div>
  )
}

export default Homepage
