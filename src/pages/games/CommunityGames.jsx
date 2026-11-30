import { useState, useEffect } from "react"
import { Link } from "react-router"
import { getCommunityGames } from "../../services/gameService"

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
            <h1>Community Games</h1>

            {games.map((oneGame) =>
                <div key={oneGame._id}>

                    <h2>{oneGame.title}</h2>

                    {oneGame.coverImage ?
                        <img
                            src={oneGame.coverImage}
                            alt={oneGame.title}
                            width="200"
                        />
                        : null}

                    <p>Platform: {oneGame.platform}</p>
                    <p>Genre: {oneGame.genre}</p>
                    <p>Status: {oneGame.status}</p>
                    <p>Rating: {oneGame.personalRating}</p>
                    <p>By: {oneGame.owner.username}</p>

                    <Link to={`/games/${oneGame._id}`}>
                        See more
                    </Link>

                </div>
            )}

        </div>
    )
}

export default CommunityGames