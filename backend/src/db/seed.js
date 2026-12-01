import bcrypt from 'bcrypt'
import 'dotenv/config'
import { db, inicializarDb } from '../config/db.js'

const ADMIN_EMAIL = (process.env.SEED_ADMIN_EMAIL || 'admin@reciclo.ifb.edu.br').trim().toLowerCase()
const ADMIN_PASSWORD = process.env.SEED_ADMIN_PASSWORD || 'Reciclo@2026'
const SALT_ROUNDS = 10

const noticiasIniciais = [
  {
    titulo: 'Mutirão de compostagem e coleta seletiva no Campus Brasília',
    resumo: 'Estudantes e servidores participam de ação prática para reduzir resíduos orgânicos e separar recicláveis.',
    conteudo:
      'O projeto RECICLO promoveu um mutirão no Campus Brasília voltado à separação correta de resíduos sólidos e à compostagem de restos orgânicos. A iniciativa integra ações educativas do IFB com práticas diárias de sustentabilidade e redução do descarte em aterros.',
    data: '2026-11-18',
    imagem: '/ImgNoticia1.jpg'
  },
  {
    titulo: 'Realidade Aumentada auxilia na identificação de materiais recicláveis',
    resumo: 'Nova experiência interativa mostra como o aplicativo RECICLO orienta o descarte correto em tempo real.',
    conteudo:
      'Com recursos de Realidade Aumentada, o aplicativo RECICLO ajuda a comunidade acadêmica a reconhecer diferentes tipos de embalagens e resíduos antes do descarte. O objetivo é tornar a triagem mais rápida, intuitiva e alinhada às metas Lixo Zero.',
    data: '2026-11-24',
    imagem: '/ImgNoticia2.jpg'
  },
  {
    titulo: 'Oficina Lixo Zero reúne projetos sustentáveis do IFB',
    resumo: 'Encontro apresenta soluções de reaproveitamento de materiais e educação ambiental para o campus.',
    conteudo:
      'Durante a oficina Lixo Zero, equipes apresentaram protótipos, métricas de redução de resíduos e estratégias de engajamento estudantil. O portal de notícias passa a centralizar os comunicados, resultados e próximas atividades abertas à comunidade.',
    data: '2026-11-29',
    imagem: '/ImgNoticia3.jpg'
  }
]

async function seedAdmin() {
  const existente = db
    .prepare('SELECT id FROM usuarios WHERE lower(email) = ?')
    .get(ADMIN_EMAIL)

  if (existente) {
    console.log(`Usuário admin já existe (${ADMIN_EMAIL}). Ignorando criação duplicada.`)
    return
  }

  const senhaHash = await bcrypt.hash(ADMIN_PASSWORD, SALT_ROUNDS)

  db.prepare(
    `INSERT INTO usuarios (email, senha_hash, role)
     VALUES (?, ?, 'admin')`
  ).run(ADMIN_EMAIL, senhaHash)

  console.log(`Usuário admin criado: ${ADMIN_EMAIL}`)
}

function seedNoticias() {
  const totalAtual = db.prepare('SELECT COUNT(*) AS total FROM noticias').get()?.total || 0

  if (totalAtual > 0) {
    console.log(`Tabela noticias já possui ${totalAtual} registro(s). Nenhuma notícia duplicada inserida.`)
    return
  }

  const inserir = db.prepare(
    `INSERT INTO noticias (titulo, resumo, conteudo, data, imagem)
     VALUES (@titulo, @resumo, @conteudo, @data, @imagem)`
  )

  const inserirTodas = db.transaction((itens) => {
    for (const item of itens) {
      inserir.run(item)
    }
  })

  inserirTodas(noticiasIniciais)
  console.log(`${noticiasIniciais.length} notícias iniciais inseridas com sucesso.`)
}

async function runSeed() {
  try {
    inicializarDb()
    await seedAdmin()
    seedNoticias()
    console.log('Seed concluído.')
  } catch (err) {
    console.error('Erro ao executar o seed:', err)
    process.exitCode = 1
  }
}

runSeed()