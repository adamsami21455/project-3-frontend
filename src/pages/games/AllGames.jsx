import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { getAllGames } from '../../services/gameService'

function AllGames() {
  const [games, setGames] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filters, setFilters] = useState({
    status: '',
    platform: '',
  })

  useEffect(() => {
    async function fetchGames() {
      try {
        setLoading(true)
        setError('')

        const activeFilters = {}
        if (filters.status) activeFilters.status = filters.status
        if (filters.platform) activeFilters.platform = filters.platform

        const allGames = await getAllGames(activeFilters)
        setGames(allGames)
      } catch (err) {
        console.log(err)
        setError(err?.response?.data?.message || 'Could not load your games')
      } finally {
        setLoading(false)
      }
    }

    fetchGames()
  }, [filters])

  function handleChange(event) {
    setFilters({ ...filters, [event.target.name]: event.target.value })
  }

  return (
    <main>
      <h1>My Games</h1>

      <Link to='/games/new'>Add a Game</Link>

      <div>
        <label htmlFor='status'>Status:</label>
        <select id='status' name='status' value={filters.status} onChange={handleChange}>
          <option value=''>All</option>
          <option value='Playing'>Playing</option>
          <option value='Completed'>Completed</option>
          <option value='Dropped'>Dropped</option>
        </select>

        <label htmlFor='platform'>Platform:</label>
        <select id='platform' name='platform' value={filters.platform} onChange={handleChange}>
          <option value=''>All</option>
          <option value='PC'>PC</option>
          <option value='PlayStation'>PlayStation</option>
          <option value='Xbox'>Xbox</option>
          <option value='Switch'>Switch</option>
          <option value='Mobile'>Mobile</option>
          <option value='Other'>Other</option>
        </select>
      </div>

      <p className='error'>{error}</p>

      {loading ? (
        <p>Loading...</p>
      ) : games.length === 0 ? (
        <p>No games yet</p>
      ) : (
        <ul>
          {games.map((game) => (
            <li key={game._id}>
              <Link to={`/games/${game._id}`}>{game.title}</Link>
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

export default AllGames
