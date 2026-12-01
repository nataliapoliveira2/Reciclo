<template>
  <transition name="fade">
    <div v-if="aberto" class="modal-overlay" @click.self="fechar">
      <div class="glass-card form-modal-box">
        <button type="button" class="modal-close-btn" @click="fechar" aria-label="Fechar formulário">
          ✕
        </button>

        <div class="form-modal-header">
          <span class="tag-highlight">{{ noticiaEdicao ? 'EDITAR POSTAGEM' : 'NOVA POSTAGEM' }}</span>
          <h2>{{ noticiaEdicao ? 'Editar Notícia' : 'Criar Nova Notícia' }}</h2>
        </div>

        <form @submit.prevent="salvar" class="noticia-form" novalidate>
          <div class="form-group">
            <label for="noticia-titulo">Título *</label>
            <input
              id="noticia-titulo"
              v-model.trim="form.titulo"
              type="text"
              placeholder="Ex: Mutirão de compostagem no Campus Brasília"
              :class="{ 'input-erro': erros.titulo }"
              @input="limparErro('titulo')"
            />
            <span v-if="erros.titulo" class="campo-erro">{{ erros.titulo }}</span>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="noticia-data">Data *</label>
              <input
                id="noticia-data"
                v-model="form.data"
                type="date"
                :class="{ 'input-erro': erros.data }"
                @input="limparErro('data')"
              />
              <span v-if="erros.data" class="campo-erro">{{ erros.data }}</span>
            </div>

            <div class="form-group">
              <label for="noticia-imagem">Imagem (caminho ou URL)</label>
              <input
                id="noticia-imagem"
                v-model.trim="form.imagem"
                type="text"
                placeholder="/ImgNoticia1.jpg ou https://..."
                :class="{ 'input-erro': erros.imagem }"
                @input="aoAlterarImagem"
              />
              <span v-if="erros.imagem" class="campo-erro">{{ erros.imagem }}</span>
            </div>
          </div>

          <!-- Pré-visualização da imagem -->
          <div class="preview-box">
            <span class="preview-label">Pré-visualização da capa</span>
            <div class="preview-frame">
              <img
                v-if="form.imagem && !erroCarregarImagem"
                :src="form.imagem"
                alt="Pré-visualização da capa da notícia"
                class="preview-img"
                @error="erroCarregarImagem = true"
              />
              <div v-else class="preview-placeholder">
                <span>Sem imagem válida para exibir</span>
                <small>Use um arquivo de <code>public/</code> (ex: <code>/ImgNoticia1.jpg</code>) ou URL <code>http(s)://</code></small>
              </div>
            </div>
          </div>

          <div class="form-group">
            <label for="noticia-resumo">Resumo *</label>
            <textarea
              id="noticia-resumo"
              v-model.trim="form.resumo"
              rows="2"
              placeholder="Breve descrição que aparece nos cards e no carrossel..."
              :class="{ 'input-erro': erros.resumo }"
              @input="limparErro('resumo')"
            ></textarea>
            <span v-if="erros.resumo" class="campo-erro">{{ erros.resumo }}</span>
          </div>

          <div class="form-group">
            <label for="noticia-conteudo">Conteúdo completo *</label>
            <textarea
              id="noticia-conteudo"
              v-model.trim="form.conteudo"
              rows="6"
              placeholder="Escreva o texto completo da notícia..."
              :class="{ 'input-erro': erros.conteudo }"
              @input="limparErro('conteudo')"
            ></textarea>
            <span v-if="erros.conteudo" class="campo-erro">{{ erros.conteudo }}</span>
          </div>

          <div class="form-actions">
            <button type="button" class="btn-cancelar" @click="fechar">Cancelar</button>
            <button type="submit" class="btn-salvar">
              {{ noticiaEdicao ? 'Salvar Alterações' : 'Publicar Notícia' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { reactive, ref, watch } from 'vue'

const props = defineProps({
  aberto: {
    type: Boolean,
    default: false
  },
  noticiaEdicao: {
    type: Object,
    default: null
  }
})

const emit = defineEmits(['close', 'salvar'])

const hojeIso = () => new Date().toISOString().slice(0, 10)

const form = reactive({
  titulo: '',
  data: hojeIso(),
  imagem: '/ImgNoticia1.jpg',
  resumo: '',
  conteudo: ''
})

const erros = reactive({
  titulo: '',
  data: '',
  imagem: '',
  resumo: '',
  conteudo: ''
})

const erroCarregarImagem = ref(false)

const limparErros = () => {
  erros.titulo = ''
  erros.data = ''
  erros.imagem = ''
  erros.resumo = ''
  erros.conteudo = ''
}

const limparErro = (campo) => {
  erros[campo] = ''
}

const aoAlterarImagem = () => {
  erroCarregarImagem.value = false
  limparErro('imagem')
}

const aplicarDados = (noticia) => {
  limparErros()
  erroCarregarImagem.value = false

  const temDados = Boolean(noticia && (noticia.id || noticia.titulo || noticia.conteudo))
  form.titulo = temDados ? (noticia.titulo ?? '') : ''
  form.data = temDados ? (noticia.data ?? hojeIso()) : hojeIso()
  form.imagem = temDados ? (noticia.imagem ?? '/ImgNoticia1.jpg') : '/ImgNoticia1.jpg'
  form.resumo = temDados ? (noticia.resumo ?? '') : ''
  form.conteudo = temDados ? (noticia.conteudo ?? '') : ''
}

watch(
  [() => props.aberto, () => props.noticiaEdicao],
  ([estaAberto, noticia]) => {
    if (!estaAberto) return
    aplicarDados(noticia)
  },
  { immediate: true, flush: 'post' }
)

const imagemValida = (valor) => {
  if (!valor) return true // campo opcional; usa padrão se vazio
  const ehCaminhoRelativo = valor.startsWith('/') || valor.startsWith('./')
  if (ehCaminhoRelativo) return true

  try {
    const url = new URL(valor)
    return url.protocol === 'http:' || url.protocol === 'https:'
  } catch {
    return false
  }
}

const validarFormulario = () => {
  limparErros()
  let valido = true

  if (!form.titulo || form.titulo.length < 5) {
    erros.titulo = 'Informe um título com pelo menos 5 caracteres.'
    valido = false
  }

  if (!form.data) {
    erros.data = 'Selecione a data da notícia.'
    valido = false
  }

  if (!imagemValida(form.imagem)) {
    erros.imagem = 'Informe um caminho (ex: /ImgNoticia1.jpg) ou URL válida (http/https).'
    valido = false
  }

  if (!form.resumo || form.resumo.length < 15) {
    erros.resumo = 'O resumo deve ter pelo menos 15 caracteres.'
    valido = false
  }

  if (!form.conteudo || form.conteudo.length < 30) {
    erros.conteudo = 'O conteúdo completo deve ter pelo menos 30 caracteres.'
    valido = false
  }

  return valido
}

const fechar = () => {
  limparErros()
  emit('close')
}

const salvar = () => {
  if (!validarFormulario()) return

  emit('salvar', {
    ...form,
    imagem: form.imagem || '/ImgNoticia1.jpg'
  })
  emit('close')
}
</script>

<style scoped>
.form-modal-box {
  position: relative;
  width: 100%;
  max-width: 640px;
  max-height: 90vh;
  overflow-y: auto;
  padding: 32px;
  background: rgba(255, 255, 255, 0.96);
}

.form-modal-header {
  margin-bottom: 20px;
}

.form-modal-header h2 {
  color: #123e47;
  font-size: 24px;
  font-weight: 800;
  margin-top: 10px;
}

.noticia-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1.5fr;
  gap: 14px;
}

@media (max-width: 600px) {
  .form-row {
    grid-template-columns: 1fr;
  }
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-group label {
  color: #123e47;
  font-size: 13px;
  font-weight: 700;
}

.form-group input,
.form-group textarea {
  padding: 11px 13px;
  border-radius: 12px;
  border: 1.5px solid rgba(18, 62, 71, 0.2);
  background: #ffffff;
  color: #123e47;
  font-size: 14px;
  font-family: inherit;
  outline: none;
  resize: vertical;
  transition: border-color 0.2s;
}

.form-group input:focus,
.form-group textarea:focus {
  border-color: #258599;
}

.form-group input.input-erro,
.form-group textarea.input-erro {
  border-color: #dc2626;
  background: rgba(220, 38, 38, 0.03);
}

.campo-erro {
  color: #b91c1c;
  font-size: 12px;
  font-weight: 600;
}

.preview-box {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.preview-label {
  color: #123e47;
  font-size: 12px;
  font-weight: 700;
}

.preview-frame {
  width: 100%;
  height: 180px;
  border-radius: 14px;
  overflow: hidden;
  border: 1.5px dashed rgba(18, 62, 71, 0.25);
  background: rgba(37, 133, 153, 0.06);
  display: flex;
  align-items: center;
  justify-content: center;
}

.preview-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.preview-placeholder {
  padding: 16px;
  text-align: center;
  color: #123e47;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.preview-placeholder span {
  font-size: 13px;
  font-weight: 700;
}

.preview-placeholder small {
  font-size: 11.5px;
  opacity: 0.8;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 8px;
}

.btn-cancelar {
  padding: 11px 18px;
  border-radius: 12px;
  border: 1px solid rgba(18, 62, 71, 0.25);
  background: transparent;
  color: #123e47;
  font-weight: 700;
  cursor: pointer;
}

.btn-salvar {
  padding: 11px 22px;
  border-radius: 12px;
  border: none;
  background: #258599;
  color: #ffffff;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.2s;
}

.btn-salvar:hover {
  background: #1c6b7c;
}
</style>