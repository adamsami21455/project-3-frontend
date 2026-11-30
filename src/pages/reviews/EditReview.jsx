import { useState, useEffect } from "react"
import { useParams, useNavigate, Link } from "react-router"
import { getOneReview, updateOneReview } from "../../services/reviewService"

function EditReview() {
    const [formData, setFormData] = useState(null)

    const { gameId, reviewId } = useParams()
    const navigate = useNavigate()

    async function loadReview() {
        const response = await getOneReview(reviewId)

        setFormData({
            rating: response.rating,
            body: response.body
        })
    }

    useEffect(() => {
        loadReview()
    }, [reviewId])

    function handleChange(event) {
        setFormData({
            ...formData,
            [event.target.name]: event.target.value
        })
    }

    async function handleSubmit(event) {
        event.preventDefault()

        await updateOneReview(reviewId, formData)

        navigate(`/games/${gameId}`)
    }

    return (
        <div>
            <h1>Edit Review</h1>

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

                    <button type="submit">Update Review</button>

                    <Link to={`/games/${gameId}`}>Cancel</Link>

                </form>
                : null
            }
        </div>
    )
}
 
export default EditReview 

// test