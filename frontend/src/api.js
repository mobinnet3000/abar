import axios from 'axios'

const API = axios.create({
  baseURL: 'http://127.0.0.1:8000/api',
})

export const getServices = () => API.get('/services/')
export const getServicesByCategory = () => API.get('/services/by_category/')
export const getPosts = () => API.get('/posts/')
export const getPost = (slug) => API.get(`/posts/${slug}/`)
export const getCompany = () => API.get('/company/')
export const sendContact = (data) => API.post('/contact/', data)
export const calculate = (data, token) =>
  API.post('/calculator/', data, { headers: token ? { Authorization: `Token ${token}` } : {} })

export default API
