import { httpRequest } from './httpClient'

function normalizarNoticia(item) {
  return {
    id: item.id,
    titulo: item.titulo ?? '',
    resumo: item.resumo ?? '',
    conteudo: item.conteudo ?? '',
    data: item.data ?? '',
    imagem: item.imagem || '/ImgNoticia1.jpg'
  }
}

export const noticiasService = {
  async listar() {
    const dados = await httpRequest('/noticias')
    const lista = Array.isArray(dados) ? dados : (dados?.items || [])
    return lista.map(normalizarNoticia)
  },

  async criar(payload) {
    const criado = await httpRequest('/noticias', {
      method: 'POST',
      body: JSON.stringify(payload)
    })
    return normalizarNoticia(criado)
  },

  async atualizar(id, payload) {
    const atualizado = await httpRequest(`/noticias/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload)
    })
    return normalizarNoticia(atualizado)
  },

  async excluir(id) {
    await httpRequest(`/noticias/${id}`, {
      method: 'DELETE'
    })
  }
}