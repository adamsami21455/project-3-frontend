import { useState, useEffect } from "react"
import { useParams, useNavigate, Link } from "react-router"
import { getOneReview, updateOneReview } from "../../services/reviewService"
import { useAuth } from "../../context/AuthContext"

function EditReview() {

    const [formData, setFormData] = useState(null)
    const [error, setError] = useState('')

    const { gameId, reviewId } = useParams()
    const navigate = useNavigate()
    const { user } = useAuth()

    async function loadReview() {
        try {
            const review = await getOneReview(reviewId)

            if (user._id !== review.author._id) {
                navigate(`/games/${gameId}`)
                return
            }

            setFormData({
                rating: review.rating,
                body: review.body
            })
        } catch (err) {
            console.log(err)
            setError(err?.response?.data?.message)
        }
    }

    useEffect(() => {
        loadReview()
    }, [reviewId])

    function handleChange(event) {
        setError('')
        setFormData({
            ...formData,
            [event.target.name]: event.target.value
        })
    }

    async function handleSubmit(event) {
        event.preventDefault()

        try {
            await updateOneReview(reviewId, {
                rating: Number(formData.rating),
                body: formData.body
            })

            navigate(`/games/${gameId}`)
        } catch (err) {
            console.log(err)
            setError(err?.response?.data?.message)
        }
    }

    return (
        <div>
            <h1>Edit Review</h1>

            <p className="error">{error}</p>

            {formData ?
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

                    <button>Update Review</button>

                    <Link to={`/games/${gameId}`}>Cancel</Link>

                </form>
                : null}

        </div>
    )
}

export default EditReview
