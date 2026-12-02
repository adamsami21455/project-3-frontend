import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { getAllGames } from '../../services/gameService'
import './AllGames.css'

function AllGames() {
    const [games, setGames] = useState([])
    const [filters, setFilters] = useState({
        status: '',
        platform: ''
    })

    async function loadGames() {
        const response = await getAllGames(filters)
        setGames(response)
    }

    useEffect(() => {
        loadGames()
    }, [filters])

    function handleChange(event) {
        setFilters({
            ...filters,
            [event.target.name]: event.target.value
        })
    }

    return (
        <main className='games-page'>
            <div className='games-header'>
                <h1>My Games <span className='games-count'>({games.length})</span></h1>
                <Link to='/games/new' className='add-game-button'>+ Add a Game</Link>
            </div>

            <div className='games-filters'>
                <label htmlFor='status'>Status:</label>
                <select
                    id='status'
                    name='status'
                    value={filters.status}
                    onChange={handleChange}
                >
                    <option value=''>All</option>
                    <option value='Playing'>Playing</option>
                    <option value='Completed'>Completed</option>
                    <option value='Dropped'>Dropped</option>
                </select>

                <label htmlFor='platform'>Platform:</label>
                <select
                    id='platform'
                    name='platform'
                    value={filters.platform}
                    onChange={handleChange}
                >
                    <option value=''>All</option>
                    <option value='PC'>PC</option>
                    <option value='PlayStation'>PlayStation</option>
                    <option value='Xbox'>Xbox</option>
                    <option value='Switch'>Switch</option>
                    <option value='Mobile'>Mobile</option>
                    <option value='Other'>Other</option>
                </select>
            </div>

            {games.length === 0 ? (
                <p className='no-games'>No games yet</p>
            ) : (
                <ul className='games-grid'>
                    {games.map((game) => (
                        <li key={game._id} className='game-card'>
                            <Link to={`/games/${game._id}`} className='game-card-link'>
                                {game.coverImage ? (
                                    <img src={game.coverImage} alt={game.title} className='game-cover' />
                                ) : (
                                    <div className='game-cover no-cover'>{game.title}</div>
                                )}

                                <div className='game-info'>
                                    <h3 className='game-title'>{game.title}</h3>

                                    <span className={`game-status status-${game.status}`}>{game.status}</span>

                                    <p>Platform: {game.platform || 'Not set'}</p>
                                    <p>Genre: {game.genre || 'Not set'}</p>
                                    <p>Rating: {game.personalRating ? `${game.personalRating}/5` : 'Not rated'}</p>
                                </div>
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </main>
    )
}

export default AllGames
