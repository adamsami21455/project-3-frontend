import api from './api'

async function getAllReviews(gameId) {
    const response = await api.get(`/games/${gameId}/reviews`)
    return response.data
}

async function getOneReview(reviewId) {
    const response = await api.get(`/reviews/${reviewId}`)
    return response.data
}

async function createReview(gameId, formData) {
    const response = await api.post(`/games/${gameId}/reviews`, formData)
    return response.data
}

async function updateOneReview(reviewId, formData) {
    const response = await api.put(`/reviews/${reviewId}`, formData)
    return response.data
}

async function deleteOneReview(reviewId) {
    const response = await api.delete(`/reviews/${reviewId}`)
    return response.data
}

export {
    getAllReviews,
    getOneReview,
    createReview,
    updateOneReview,
    deleteOneReview
}