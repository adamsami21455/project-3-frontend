import { useState, useEffect } from "react"
import { Link } from "react-router"
import { getCommunityGames } from "../../services/gameService"
import "./AllGames.css"
import "./CommunityGames.css"

function CommunityGames() {

    const [games, setGames] = useState([])

    async function loadGames() {
        const response = await getCommunityGames()
        setGames(response)
    }

    useEffect(() => {
        loadGames()
    }, [])

    return (
        <div>
            <div className="games-header">
                <h1>Community Games</h1>
                <p className="games-subtitle">{games.length} games from all players</p>
            </div>

            {games.length === 0 ? (
                <p className="no-games">No games in the community yet</p>
            ) : (
                <ul className="games-grid">
                    {games.map((oneGame) =>
                        <li key={oneGame._id} className="game-card">

                            {oneGame.coverImage ? (
                                <img src={oneGame.coverImage} alt={oneGame.title} className="game-cover" />
                            ) : (
                                <div className="game-cover no-cover">No Cover</div>
                            )}

                            <Link to={`/games/${oneGame._id}`} className="game-title">
                                {oneGame.title}
                            </Link>

                            <p className="game-owner">by {oneGame.owner.username}</p>

                            <p>Status: {oneGame.status}</p>
                            <p>Platform: {oneGame.platform || 'Not set'}</p>
                            <p>Genre: {oneGame.genre || 'Not set'}</p>
                            <p>Rating: {oneGame.personalRating ? `${oneGame.personalRating}/5` : 'Not rated'}</p>

                            <Link to={`/games/${oneGame._id}`} className="see-more">
                                See more
                            </Link>

                        </li>
                    )}
                </ul>
            )}

        </div>
    )
}

export default CommunityGames
