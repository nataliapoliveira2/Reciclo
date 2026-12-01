import { Router } from 'express'
import { db } from '../config/db.js'
import { autenticarAdmin } from '../middlewares/auth.js'

const router = Router()

router.get('/', (_req, res) => {
  const rows = db
    .prepare('SELECT id, titulo, resumo, conteudo, data, imagem FROM noticias ORDER BY data DESC, id DESC')
    .all()
  res.json(rows)
})

router.post('/', autenticarAdmin, (req, res) => {
  const { titulo, resumo, conteudo, data, imagem } = req.body

  if (!titulo || !resumo || !conteudo || !data) {
    return res.status(400).json({ message: 'Campos obrigatórios: titulo, resumo, conteudo, data.' })
  }

  const info = db
    .prepare(
      `INSERT INTO noticias (titulo, resumo, conteudo, data, imagem)
       VALUES (?, ?, ?, ?, ?)`
    )
    .run(titulo, resumo, conteudo, data, imagem || '/ImgNoticia1.jpg')

  const criada = db
    .prepare('SELECT id, titulo, resumo, conteudo, data, imagem FROM noticias WHERE id = ?')
    .get(info.lastInsertRowid)

  res.status(201).json(criada)
})

router.put('/:id', autenticarAdmin, (req, res) => {
  const id = Number(req.params.id)
  const atual = db.prepare('SELECT id FROM noticias WHERE id = ?').get(id)

  if (!atual) {
    return res.status(404).json({ message: 'Notícia não encontrada.' })
  }

  const { titulo, resumo, conteudo, data, imagem } = req.body

  db.prepare(
    `UPDATE noticias
     SET titulo = ?, resumo = ?, conteudo = ?, data = ?, imagem = ?, atualizado_em = datetime('now')
     WHERE id = ?`
  ).run(titulo, resumo, conteudo, data, imagem || '/ImgNoticia1.jpg', id)

  const atualizada = db
    .prepare('SELECT id, titulo, resumo, conteudo, data, imagem FROM noticias WHERE id = ?')
    .get(id)

  res.json(atualizada)
})

router.delete('/:id', autenticarAdmin, (req, res) => {
  const id = Number(req.params.id)
  const resultado = db.prepare('DELETE FROM noticias WHERE id = ?').run(id)

  if (resultado.changes === 0) {
    return res.status(404).json({ message: 'Notícia não encontrada.' })
  }

  res.status(204).send()
})

export default router