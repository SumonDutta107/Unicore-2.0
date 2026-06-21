import axios from 'axios'

let _accessToken = null
let _refreshPromise = null

export function setAccessToken(token) {
  _accessToken = token
}

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
})

api.interceptors.request.use(config => {
  if (_accessToken) {
    config.headers.Authorization = `Bearer ${_accessToken}`
  }
  return config
})

api.interceptors.response.use(
  res => res,
  async err => {
    const original = err.config
    if (err.response?.status === 401 && !original._retry) {
      original._retry = true
      if (!_refreshPromise) {
        _refreshPromise = axios
          .post('/api/auth/refresh', {}, { withCredentials: true })
          .then(res => {
            _accessToken = res.data.accessToken
            return _accessToken
          })
          .catch(e => {
            _accessToken = null
            window.location.href = '/login'
            throw e
          })
          .finally(() => { _refreshPromise = null })
      }
      try {
        const token = await _refreshPromise
        original.headers.Authorization = `Bearer ${token}`
        return api(original)
      } catch {
        return Promise.reject(err)
      }
    }
    const msg = err.response?.data?.message || err.message || 'Request failed'
    return Promise.reject(new Error(msg))
  }
)

export default api
