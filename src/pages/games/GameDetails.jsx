import { useState, useEffect, useContext } from "react"
import { useParams, Link, useNavigate } from "react-router"

import {getOneGame,  deleteOneGame} from "../../services/gameService"

import {createReview,deleteOneReview} from "../../services/reviewService"

import { AuthContext } from "../../context/AuthContext"


function GameDetails() {

    const [game, setGame] = useState(null)
    const [reviews, setReviews] = useState([])
    const [error, setError] = useState("")

    const [formData, setFormData] = useState({
        rating: 5,
        body: ""
    })

    const { gameId } = useParams()
    const { user } = useContext(AuthContext)
    const navigate = useNavigate()


    async function loadGame() {
        try {
            setError("")
            const response = await getOneGame(gameId)

            setGame(response.game)
            setReviews(response.reviews)

        } catch (err) {
            console.log(err)
            setError("Failed to load game")
        }
    }


    useEffect(() => {
        loadGame()
    }, [gameId])


    async function handleDeleteGame() {

        if (!window.confirm("Are you sure you want to delete this game?")) {
            return
        }

        try {
            await deleteOneGame(gameId)

            navigate('/games')

        } catch (err) {
            console.log(err)
            setError(err.response?.data?.message || "Failed to delete game")
        }
    }


    function handleChange(event) {
        setFormData({
            ...formData,
            [event.target.name]: event.target.value
        })
    }


    async function handleCreateReview(event) {
        event.preventDefault()

        try {
            await createReview(gameId, {
                rating: Number(formData.rating),
                body: formData.body
            })

            setFormData({
                rating: 5,
                body: ""
            })

            await loadGame()

        } catch (err) {
            console.log(err)
            setError(err.response?.data?.message || "Failed to create review")
        }
    }


    async function handleDeleteReview(reviewId) {

        if (!window.confirm("Are you sure you want to delete this review?")) {
            return
        }

        try {
            await deleteOneReview(reviewId)

            await loadGame()

        } catch (err) {
            console.log(err)
            setError(err.response?.data?.message || "Failed to delete review")
        }
    }


    return (
        <div>
            <h1>Game Details</h1>

            {error && <p>{error}</p>}

            {game ?
                <>
                    <h2>{game.title}</h2>

                    {game.coverImage &&
                        <img
                            src={game.coverImage}
                            alt={game.title}
                            width="300"
                        />
                    }

                    <p>Platform: {game.platform}</p>
                    <p>Genre: {game.genre}</p>
                    <p>Status: {game.status}</p>
                    <p>Personal Rating: {game.personalRating || "Not rated"}</p>
                    <p>Notes: {game.notes}</p>
                    <p>Added by: {game.owner?.username}</p>


                    {user && user._id === game.owner?._id &&
                        <>
                            <Link to={`/games/${gameId}/edit`}>
                                Edit Game
                            </Link>

                            <button onClick={handleDeleteGame}>
                                Delete Game
                            </button>
                        </>
                    }

                    <hr />

                    <h2>Reviews</h2>

                    {reviews.length === 0 &&
                        <p>No reviews yet</p>
                    }

                    {reviews.map((oneReview) =>
                        <div key={oneReview._id}>

                            <h3>{oneReview.author?.username}</h3>

                            <p>Rating: {oneReview.rating}/5</p>
                            <p>{oneReview.body}</p>

                            {user && user._id === oneReview.author?._id &&
                                <>
                                    <Link to={`/games/${gameId}/reviews/${oneReview._id}/edit`}>
                                        Edit Review
                                    </Link>

                                    <button onClick={() => handleDeleteReview(oneReview._id)}>
                                        Delete Review
                                    </button>
                                </>
                            }

                        </div>
                    )}

                    <hr />

                    <h2>Write a Review</h2>

                    <form onSubmit={handleCreateReview}>

                        <label>Rating</label>

                        <select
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

                        <label>Review</label>

                        <textarea
                            name="body"
                            value={formData.body}
                            onChange={handleChange}
                            required
                        />

                        <button type="submit">
                            Submit Review
                        </button>

                    </form>

                    <Link to="/games">Back to Library</Link>

                </>
                :
                !error && <p>Loading game...</p>
            }

        </div>
    )
}

export default GameDetails