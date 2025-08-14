import axios from 'axios'
import { toast } from 'react-hot-toast'

const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
})

// Interceptor para adicionar token de autenticação
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth-token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Interceptor para tratamento de respostas e erros
api.interceptors.response.use(
  (response) => {
    return response
  },
  (error) => {
    if (error.response) {
      const { status, data } = error.response
      
      switch (status) {
        case 401:
          // Token expirado ou inválido
          localStorage.removeItem('auth-token')
          window.location.href = '/login'
          break
        case 403:
          toast.error('Acesso negado. Você não tem permissão para esta ação.')
          break
        case 404:
          toast.error('Recurso não encontrado.')
          break
        case 422:
          // Erro de validação
          if (data.errors) {
            const errorMessages = Object.values(data.errors).flat()
            errorMessages.forEach((message: any) => toast.error(String(message)))
          } else {
            toast.error(data.message || 'Erro de validação.')
          }
          break
        case 500:
          toast.error('Erro interno do servidor. Tente novamente mais tarde.')
          break
        default:
          toast.error(data.message || 'Ocorreu um erro inesperado.')
      }
    } else if (error.request) {
      toast.error('Erro de conexão. Verifique sua internet.')
    } else {
      toast.error('Erro inesperado.')
    }
    
    return Promise.reject(error)
  }
)

export default api
