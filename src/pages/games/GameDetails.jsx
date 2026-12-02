import { useState, useEffect } from "react"
import { useParams, Link, useNavigate } from "react-router"
import { getOneGame, deleteOneGame } from "../../services/gameService"
import { createReview, deleteOneReview } from "../../services/reviewService"
import { useAuth } from "../../context/AuthContext"
import "./GameDetails.css"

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

    function showStars(rating) {
        return '★'.repeat(rating) + '☆'.repeat(5 - rating)
    }

    useEffect(() => {
        loadGame()
    }, [gameId])

    return (
        <div>
            <Link to="/games" className="back-link">← Back to My Games</Link>

            {game ?
                <>
                    <section className="details">

                        {game.coverImage ?
                            <img
                                src={game.coverImage}
                                alt={game.title}
                                className="details-cover"
                            />
                            : <div className="details-cover no-cover">No Cover</div>}

                        <div className="details-info">
                            <h1>{game.title}</h1>
                            <p className="details-owner">Added by {game.owner.username}</p>

                            <p><b>Platform:</b> {game.platform || 'Not set'}</p>
                            <p><b>Genre:</b> {game.genre || 'Not set'}</p>
                            <p><b>Status:</b> {game.status}</p>
                            <p><b>Rating:</b> {game.personalRating ? `${game.personalRating}/5` : 'Not rated'}</p>

                            {game.notes ?
                                <p className="details-notes">{game.notes}</p>
                                : null}

                            {user._id === game.owner._id ?
                                <div className="details-buttons">
                                    <Link to={`/games/${gameId}/edit`} className="edit-button">
                                        Edit Game
                                    </Link>

                                    <button onClick={handleDeleteGame} className="delete-button">
                                        Delete Game
                                    </button>
                                </div>
                                : null}
                        </div>

                    </section>

                    <section className="reviews">
                        <h2>Reviews ({reviews.length})</h2>

                        <form onSubmit={handleSubmit} className="review-form">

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

                        {reviews.length === 0 ?
                            <p className="no-reviews">No reviews yet. Be the first!</p>
                            : null}

                        {reviews.map((oneReview) =>
                            <div key={oneReview._id} className="review-card">

                                <div className="review-top">
                                    <span className="review-author">{oneReview.author.username}</span>
                                    <span className="review-stars">{showStars(oneReview.rating)}</span>
                                </div>

                                <p>{oneReview.body}</p>

                                {user._id === oneReview.author._id ?
                                    <div className="review-buttons">
                                        <Link to={`/games/${gameId}/reviews/${oneReview._id}/edit`}>
                                            Edit Review
                                        </Link>

                                        <button onClick={() => handleDeleteReview(oneReview._id)} className="delete-button">
                                            Delete Review
                                        </button>
                                    </div>
                                    : null}

                            </div>
                        )}
                    </section>

                </>
                : null}

        </div>
    )
}

export default GameDetails
