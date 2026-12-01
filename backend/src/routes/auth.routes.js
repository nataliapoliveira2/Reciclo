import { Router } from 'express'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import 'dotenv/config'
import { db } from '../config/db.js'
import { autenticarAdmin } from '../middlewares/auth.js'

const router = Router()
const JWT_SECRET = process.env.JWT_SECRET || 'reciclo_dev_secret'
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '8h'

router.post('/login', async (req, res, next) => {
  try {
    const email = String(req.body?.email || '').trim().toLowerCase()
    const senha = String(req.body?.senha || '')

    if (!email || !senha) {
      return res.status(400).json({ message: 'Informe e-mail e senha.' })
    }

    const usuario = db
      .prepare('SELECT id, email, senha_hash, role FROM usuarios WHERE lower(email) = ?')
      .get(email)

    if (!usuario) {
      return res.status(401).json({ message: 'Credenciais inválidas.' })
    }

    const senhaConfere = await bcrypt.compare(senha, usuario.senha_hash)
    if (!senhaConfere) {
      return res.status(401).json({ message: 'Credenciais inválidas.' })
    }

    const dadosPublicos = {
      id: usuario.id,
      email: usuario.email,
      role: usuario.role
    }

    const token = jwt.sign(dadosPublicos, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN })

    return res.json({
      token,
      usuario: dadosPublicos
    })
  } catch (err) {
    return next(err)
  }
})

router.post('/logout', (_req, res) => {
  // Com JWT stateless, o cliente descarta o token; endpoint confirma o encerramento
  return res.json({ message: 'Logout realizado com sucesso.' })
})

router.get('/me', autenticarAdmin, (req, res) => {
  return res.json({ usuario: req.usuario })
})

export default router