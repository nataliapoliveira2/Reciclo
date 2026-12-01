<template>
  <div class="page-container">
    <main class="background-premium">
      <div class="content-wrapper">
        <AppHeader @abrir-login="modalLoginAberto = true" />

        <div class="page-titles">
          <h1>Portal de Notícias <strong>RECICLO</strong></h1>
          <p>Acompanhe as atualizações sustentáveis do Campus Brasília</p>
        </div>

        <HeroCarousel
          :noticias="noticiasDestaque"
          v-model:slide-ativo="slideAtivo"
          :formatar-data="formatarData"
          @ler-materia="abrirNoticia"
        />

        <div class="section-divider">
          <h3>Últimas Atualizações</h3>
          <div class="yellow-line"></div>

          <button
            v-if="isAdminLogado"
            type="button"
            class="btn-ler-materia"
            style="margin-top: 16px;"
            @click="abrirNovaNoticia"
          >
            + Nova Postagem
          </button>
        </div>

        <section class="news-grid">
          <NoticiaCard
            v-for="noticia in noticiasOrdenadas"
            :key="noticia.id"
            :noticia="noticia"
            :data-formatada="formatarData(noticia.data)"
            @selecionar="abrirNoticia"
            @editar="abrirEdicaoNoticia"
            @excluir="handleExcluirNoticia"
          />
        </section>

        <NoticiaModal
          :noticia="noticiaAberta"
          :formatar-data="formatarData"
          @close="fecharNoticia"
          @editar="abrirEdicaoNoticia"
          @excluir="handleExcluirNoticia"
        />

        <LoginModal
          :aberto="modalLoginAberto"
          @close="modalLoginAberto = false"
        />

        <NoticiaFormModal
          :aberto="modalFormAberto"
          :noticia-edicao="noticiaEmEdicao"
          @close="fecharFormNoticia"
          @salvar="handleSalvarNoticia"
        />
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import '@/assets/css/portal.css'
import { useNoticias } from '@/composables/useNoticias'
import { useAuth } from '@/composables/useAuth'
import AppHeader from '@/components/layout/AppHeader.vue'
import HeroCarousel from '@/components/noticias/HeroCarousel.vue'
import NoticiaCard from '@/components/noticias/NoticiaCard.vue'
import NoticiaModal from '@/components/noticias/NoticiaModal.vue'
import LoginModal from '@/components/auth/LoginModal.vue'
import NoticiaFormModal from '@/components/noticias/NoticiaFormModal.vue'

const {
  noticiasOrdenadas,
  noticiasDestaque,
  carregando,
  erro,
  carregarNoticias,
  criarNoticia,
  atualizarNoticia,
  excluirNoticia,
  formatarData
} = useNoticias()

const { isAdminLogado } = useAuth()

const modalLoginAberto = ref(false)
const modalFormAberto = ref(false)
const noticiaEmEdicao = ref(null)
const slideAtivo = ref(0)
const noticiaAberta = ref(null)

onMounted(() => {
  carregarNoticias()
})

const abrirNovaNoticia = () => {
  noticiaEmEdicao.value = null
  modalFormAberto.value = true
}

const abrirEdicaoNoticia = (item) => {
  noticiaEmEdicao.value = { ...item }
  modalFormAberto.value = true
}

const fecharFormNoticia = () => {
  modalFormAberto.value = false
  noticiaEmEdicao.value = null
}

const handleSalvarNoticia = async (dados) => {
  try {
    if (noticiaEmEdicao.value) {
      await atualizarNoticia(noticiaEmEdicao.value.id, dados)
    } else {
      await criarNoticia(dados)
    }
  } catch (err) {
    window.alert(err.message || 'Erro ao salvar a notícia no servidor.')
  }
}

const handleExcluirNoticia = async (item) => {
  const confirmou = window.confirm(`Deseja realmente excluir a notícia "${item.titulo}"?`)
  if (!confirmou) return

  try {
    await excluirNoticia(item.id)
    if (noticiaAberta.value?.id === item.id) {
      fecharNoticia()
    }
  } catch (err) {
    window.alert(err.message || 'Erro ao excluir a notícia no servidor.')
  }
}

const abrirNoticia = (item) => {
  noticiaAberta.value = item
  document.body.style.overflow = 'hidden'
}

const fecharNoticia = () => {
  noticiaAberta.value = null
  document.body.style.overflow = 'auto'
}
</script>