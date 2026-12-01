import { httpRequest, setAuthToken, getAuthToken } from './httpClient'

const SESSION_KEY = 'reciclo_admin_auth'
const USE_MOCK = import.meta.env.VITE_USE_MOCK !== 'false'

export const authService = {
  async login({ email, senha }) {
    if (USE_MOCK) {
      const usuarioMock = { email, role: 'admin', mock: true }
      setAuthToken('mock-token-dev')
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(usuarioMock))
      return usuarioMock
    }

    const data = await httpRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, senha })
    })

    if (data?.token) {
      setAuthToken(data.token)
    }

    const usuario = data?.usuario || { email, role: 'admin' }
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(usuario))
    return usuario
  },

  async logout() {
    if (!USE_MOCK) {
      try {
        await httpRequest('/auth/logout', { method: 'POST' })
      } catch {
        // Ignora erro de rede ao encerrar sessão local
      }
    }

    setAuthToken(null)
    sessionStorage.removeItem(SESSION_KEY)
  },

  recuperarSessao() {
    try {
      const raw = sessionStorage.getItem(SESSION_KEY)
      return raw ? JSON.parse(raw) : null
    } catch {
      return null
    }
  },

  possuiToken() {
    return Boolean(getAuthToken())
  }
}