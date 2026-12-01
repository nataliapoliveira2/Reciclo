import { ref, computed } from 'vue'
import { noticiasService } from '@/services/noticiasService'

const noticias = ref([])
const carregando = ref(false)
const erro = ref(null)

export function useNoticias() {
  const carregarNoticias = async () => {
    carregando.value = true
    erro.value = null

    try {
      noticias.value = await noticiasService.listar()
    } catch (err) {
      erro.value = err.message || 'Falha ao carregar notícias.'
    } finally {
      carregando.value = false
    }
  }

  const criarNoticia = async (dados) => {
    const nova = await noticiasService.criar(dados)
    noticias.value = [nova, ...noticias.value]
    return nova
  }

  const atualizarNoticia = async (id, dados) => {
    const atualizada = await noticiasService.atualizar(id, dados)
    noticias.value = noticias.value.map((item) =>
      item.id === id ? atualizada : item
    )
    return atualizada
  }

  const excluirNoticia = async (id) => {
    await noticiasService.excluir(id)
    noticias.value = noticias.value.filter((item) => item.id !== id)
  }

  const noticiasOrdenadas = computed(() =>
    [...noticias.value].sort((a, b) =>
      String(b.data).localeCompare(String(a.data))
    )
  )

  const noticiasDestaque = computed(() => noticiasOrdenadas.value.slice(0, 3))

  const formatarData = (dataIso) => {
    if (!dataIso) return ''
    const [ano, mes, dia] = String(dataIso).slice(0, 10).split('-')
    if (!ano || !mes || !dia) return dataIso
    return `${dia}/${mes}/${ano}`
  }

  return {
    noticias,
    noticiasOrdenadas,
    noticiasDestaque,
    carregando,
    erro,
    carregarNoticias,
    criarNoticia,
    atualizarNoticia,
    excluirNoticia,
    formatarData
  }
}