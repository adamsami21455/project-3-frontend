import api from './api'

async function getAllGames(filters) {
    const response = await api.get('/games', { params: filters })
    return response.data
}

async function getCommunityGames() {
    const response = await api.get('/games/community')
    return response.data
}

export {
    getAllGames,
    getCommunityGames
}
 /// testing testing testing
 