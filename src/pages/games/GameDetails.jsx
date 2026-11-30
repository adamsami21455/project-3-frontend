import { useState, useEffect } from "react"
import { useParams, Link, useNavigate } from "react-router"
import { getOneGame, deleteOneGame } from "../../services/gameService"
import { createReview, deleteOneReview } from "../../services/reviewService"
import { useAuth } from "../../context/AuthContext"

function GameDetails() {

    const [game, setGame] = useState(null)
    const [reviews, setReviews] = useState([])
    const [formData, setFormData] = useState({
        rating: 5,
        body: ''
    })

    const navigate = useNavigate()
    const { user } = useAuth()
    const { gameId } = useParams()

    function handleChange(event) {
        setFormData({
            ...formData,
            [event.target.name]: event.target.value
        })
    }

    async function loadGame() {
        const response = await getOneGame(gameId)
        setGame(response.game)
        setReviews(response.reviews)
    }

    async function handleDeleteGame() {
        await deleteOneGame(gameId)
        navigate('/games')
    }

    async function handleSubmit(event) {
        event.preventDefault()

        await createReview(gameId, formData)

        loadGame()

        setFormData({
            rating: 5,
            body: ''
        })
    }

    async function handleDeleteReview(reviewId) {
        await deleteOneReview(reviewId)
        loadGame()
    }

    useEffect(() => {
        loadGame()
    }, [gameId])

    return (
        <div>
            <h1>Game Details</h1>

            {game ?
                <>
                    <h2>{game.title}</h2>

                    {game.coverImage ?
                        <img
                            src={game.coverImage}
                            alt={game.title}
                            width="300"
                        />
                        : null}

                    <p><b>Platform:</b> {game.platform}</p>
                    <p><b>Genre:</b> {game.genre}</p>
                    <p><b>Status:</b> {game.status}</p>
                    <p><b>Rating:</b> {game.personalRating}</p>
                    <p><b>Notes:</b> {game.notes}</p>
                    <p>By: {game.owner.username}</p>

                    {user._id === game.owner._id ?
                        <>
                            <button onClick={handleDeleteGame}>
                                Delete Game
                            </button>

                            <Link to={`/games/${gameId}/edit`}>
                                Edit Game
                            </Link>
                        </>
                        : null}

                    <h2>Reviews</h2>

                    <form onSubmit={handleSubmit}>

                        <label htmlFor="rating">Rating:</label>
                        <select
                            id="rating"
                            name="rating"
                            value={formData.rating}
                            onChange={handleChange}
                        >
                            <option value="1">1</option>
                            <option value="2">2</option>
                            <option value="3">3</option>
                            <option value="4">4</option>
                            <option value="5">5</option>
                        </select>

                        <label htmlFor="body">Review:</label>
                        <textarea
                            id="body"
                            name="body"
                            value={formData.body}
                            onChange={handleChange}
                            required
                        />

                        <button>Create Review</button>

                    </form>

                    {reviews.map((oneReview) =>
                        <div key={oneReview._id}>

                            <p>{oneReview.body}</p>
                            <p>Rating: {oneReview.rating}/5</p>
                            <p>By: {oneReview.author.username}</p>

                            {user._id === oneReview.author._id ?
                                <>
                                    <button onClick={() => handleDeleteReview(oneReview._id)}>
                                        Delete Review
                                    </button>

                                    <Link to={`/games/${gameId}/reviews/${oneReview._id}/edit`}>
                                        Edit Review
                                    </Link>
                                </>
                                : null}

                        </div>
                    )}

                    <Link to="/games">Back to My Games</Link>

                </>
                : null}

        </div>
    )
}

export default GameDetails