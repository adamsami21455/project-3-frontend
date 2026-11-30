import api from './api'

async function getAllGames(filters) {
    const response = await api.get('/games', { params: filters })
    return response.data
}

async function getCommunityGames() {
    const response = await api.get('/games/community')
    return response.data
}

async function createGame(formData) {
    const response = await api.post('/games', formData)
    return response.data
}

async function getOneGame(gameId) {
    const response = await api.get(`/games/${gameId}`)
    return response.data
}

async function updateOneGame(gameId, formData) {
    const response = await api.put(`/games/${gameId}`, formData)
    return response.data
}

async function deleteOneGame(gameId) {
    const response = await api.delete(`/games/${gameId}`)
    return response.data
}

export {
    getAllGames,
    getCommunityGames,
    createGame,
    getOneGame,
    updateOneGame,
    deleteOneGame
}
 /// testing testing testing
 