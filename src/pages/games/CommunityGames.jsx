import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { getCommunityGames } from '../../services/gameService'

function CommunityGames() {
  const [games, setGames] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function fetchGames() {
      try {
        const communityGames = await getCommunityGames()
        setGames(communityGames)
      } catch (err) {
        console.log(err)
        setError(err?.response?.data?.message || 'Could not load community games')
      } finally {
        setLoading(false)
      }
    }

    fetchGames()
  }, [])

  return (
    <main>
      <h1>Community Games</h1>

      <p className='error'>{error}</p>

      {loading ? (
        <p>Loading...</p>
      ) : games.length === 0 ? (
        <p>No games in the community yet</p>
      ) : (
        <ul>
          {games.map((game) => (
            <li key={game._id}>
              <Link to={`/games/${game._id}`}>{game.title}</Link>
              <p>Added by: {game.owner?.username || 'Unknown'}</p>
              <p>Platform: {game.platform || 'Not set'}</p>
              <p>Genre: {game.genre || 'Not set'}</p>
              <p>Status: {game.status}</p>
              <p>Rating: {game.personalRating ? `${game.personalRating}/5` : 'Not rated'}</p>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}

export default CommunityGames
