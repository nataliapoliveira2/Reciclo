import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import { inicializarDb } from './config/db.js'
import noticiasRoutes from './routes/noticias.routes.js'
import authRoutes from './routes/auth.routes.js'

const app = express()
const port = process.env.PORT || 3000

app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173'
}))
app.use(express.json())

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', database: 'sqlite' })
})

app.use('/api/auth', authRoutes)
app.use('/api/noticias', noticiasRoutes)

app.use((err, _req, res, _next) => {
  console.error(err)
  res.status(err.status || 500).json({
    message: err.message || 'Erro interno do servidor'
  })
})

inicializarDb()

app.listen(port, () => {
  console.log(`API RECICLO rodando em http://localhost:${port}`)
})