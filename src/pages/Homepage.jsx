import { Link } from 'react-router'
import { useAuth } from '../context/AuthContext'
import './Homepage.css'

function Homepage() {
  const { user } = useAuth()

  return (
    <div className='homepage'>
      <section className='hero'>
        <h1 className='hero-title'>Game<span>Lib</span></h1>
        <p className='hero-text'>
          Your personal gaming library. Track the games you own, set your progress,
          rate them, and see what the community is playing.
        </p>

        {user ? (
          <div className='hero-buttons'>
            <Link to='/games' className='hero-button primary'>My Games</Link>
            <Link to='/games/community' className='hero-button secondary'>Community Games</Link>
          </div>
        ) : null}
      </section>
    </div>
  )
}

export default Homepage
