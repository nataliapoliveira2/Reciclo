import jwt from 'jsonwebtoken'
import 'dotenv/config'

const JWT_SECRET = process.env.JWT_SECRET || 'reciclo_dev_secret'

export function autenticarAdmin(req, res, next) {
  const authHeader = req.headers.authorization || ''
  const [esquema, token] = authHeader.split(' ')

  if (esquema !== 'Bearer' || !token) {
    return res.status(401).json({ message: 'Token de autenticação ausente ou inválido.' })
  }

  try {
    const payload = jwt.verify(token, JWT_SECRET)

    if (payload.role !== 'admin') {
      return res.status(403).json({ message: 'Acesso restrito a administradores.' })
    }

    req.usuario = payload
    return next()
  } catch {
    return res.status(401).json({ message: 'Sessão expirada ou token inválido.' })
  }
}