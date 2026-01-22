import axios from 'axios'

export const http = axios.create({
  baseURL: 'https://localhost:7024/api',
  headers: {
    'Content-Type': 'application/json',
  },
})

http.interceptors.response.use(
  response => response,
  error => {
    const message =
      error.response?.data?.error ??
      error.response?.data?.message ??
      'Erro inesperado na comunicação com a API'

    console.error('[API ERROR]', message)

    return Promise.reject(new Error(message))
  }
)
