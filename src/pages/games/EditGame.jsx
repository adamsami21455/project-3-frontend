import { useState, useEffect } from "react"
import { useParams, useNavigate, Link } from "react-router"
import { getOneGame, updateOneGame } from "../../services/gameService"
import { useAuth } from "../../context/AuthContext"

function EditGame() {

    const [formData, setFormData] = useState(null)

    const { gameId } = useParams()
    const navigate = useNavigate()
    const { user } = useAuth()

    async function loadGame() {
        const response = await getOneGame(gameId)
        const game = response.game

        if (user._id !== game.owner._id) {
            navigate(`/games/${gameId}`)
            return
        }

        setFormData({
            title: game.title,
            platform: game.platform || '',
            genre: game.genre || '',
            status: game.status,
            personalRating: game.personalRating || '',
            coverImage: game.coverImage || '',
            notes: game.notes || ''
        })
    }

    useEffect(() => {
        loadGame()
    }, [gameId])

    function handleChange(event) {
        setFormData({
            ...formData,
            [event.target.name]: event.target.value
        })
    }

    async function handleSubmit(event) {
        event.preventDefault()

        await updateOneGame(gameId, {
            ...formData,
            platform: formData.platform || null,
            personalRating: formData.personalRating === ''
                ? null : Number(formData.personalRating)
        })

        navigate(`/games/${gameId}`)
    }

    return (
        <div>
            <h1>Edit Game</h1>

            {formData ?
                <form onSubmit={handleSubmit}>

                    <label>Title</label>
                    <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        required
                    />

                    <label>Platform</label>
                    <select
                        name="platform"
                        value={formData.platform}
                        onChange={handleChange}
                    >
                        <option value="">Not set</option>
                        <option value="PC">PC</option>
                        <option value="PlayStation">PlayStation</option>
                        <option value="Xbox">Xbox</option>
                        <option value="Switch">Switch</option>
                        <option value="Mobile">Mobile</option>
                        <option value="Other">Other</option>
                    </select>

                    <label>Genre</label>
                    <input
                        type="text"
                        name="genre"
                        value={formData.genre}
                        onChange={handleChange}
                    />

                    <label>Status</label>
                    <select
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                    >
                        <option value="Playing">Playing</option>
                        <option value="Completed">Completed</option>
                        <option value="Dropped">Dropped</option>
                    </select>

                    <label>Personal Rating</label>
                    <input
                        type="number"
                        name="personalRating"
                        min="1"
                        max="5"
                        value={formData.personalRating}
                        onChange={handleChange}
                    />

                    <label>Cover Image URL</label>
                    <input
                        type="url"
                        name="coverImage"
                        value={formData.coverImage}
                        onChange={handleChange}
                    />

                    <label>Notes</label>
                    <textarea
                        name="notes"
                        value={formData.notes}
                        onChange={handleChange}
                    />

                    <button>Update Game</button>

                    <Link to={`/games/${gameId}`}>Cancel</Link>

                </form>
                : null}

        </div>
    )
}

export default EditGame