import api from './api'

async function getAllGames(filters) {
    const response = await api.get('/games', { params: filters })
    return response.data
}

export {
    getAllGames
}
