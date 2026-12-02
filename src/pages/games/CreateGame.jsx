import { useState } from "react"
import { useNavigate } from "react-router"
import { createGame } from "../../services/gameService"
import "./GameForm.css"

function CreateGame() {
    const navigate = useNavigate()
    const [error, setError] = useState('')
    const [formData, setFormData] = useState({
        title: '',
        platform: 'PC',
        genre: '',
        status: 'Playing',
        personalRating: '',
        coverImage: '',
        notes: ''
    })

    function handleChange(event) {
        setFormData({
            ...formData,
            [event.target.name]: event.target.value
        })
    }

    async function handleSubmit(event) {
        event.preventDefault()

        try {
            await createGame({
                ...formData,
                personalRating: formData.personalRating === ""
                    ? undefined : Number(formData.personalRating)
            })
            navigate('/games')
        } catch (err) {
            setError(err?.response?.data?.message || 'Could not add the game. Please try again.')
        }

    }
    return (
        <main className="game-form-card">
            <h1>Add a Game</h1>

            <p className="error">{error}</p>

            <form onSubmit={handleSubmit}>

                <label>Title</label>
                <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    required />


                <label>Platform</label>
                <select
                    name="platform"
                    value={formData.platform}
                    onChange={handleChange}
                >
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

                <button type="submit">Add Game</button>


            </form>
        </main>
    )
}

export default CreateGame
