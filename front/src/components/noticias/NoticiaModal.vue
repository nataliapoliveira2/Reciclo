<template>
  <transition name="fade">
    <div v-if="noticia" class="modal-overlay" @click.self="emit('close')">
      <article class="glass-card modal-content">
        <button type="button" class="modal-close-btn" @click="emit('close')" aria-label="Fechar notícia">
          ✕
        </button>

        <span class="date-text">{{ dataFormatada }}</span>
        <h2 class="modal-title">{{ noticia.titulo }}</h2>

        <div class="modal-img-container">
          <img :src="noticia.imagem" :alt="noticia.titulo" />
        </div>

        <div class="modal-body">
          <p class="modal-resumo">{{ noticia.resumo }}</p>
          <p class="modal-texto">{{ noticia.conteudo }}</p>
        </div>

        <div v-if="isAdminLogado" class="admin-card-actions">
          <button type="button" class="btn-card-edit" @click="emit('editar', noticia)">
            Editar
          </button>
          <button type="button" class="btn-card-delete" @click="emit('excluir', noticia)">
            Excluir
          </button>
        </div>
      </article>
    </div>
  </transition>
</template>

<script setup>
import { computed } from 'vue'
import { useAuth } from '@/composables/useAuth'

const props = defineProps({
  noticia: {
    type: Object,
    default: null
  },
  formatarData: {
    type: Function,
    required: true
  }
})

const emit = defineEmits(['close', 'editar', 'excluir'])

const { isAdminLogado } = useAuth()

const dataFormatada = computed(() => {
  return props.noticia ? props.formatarData(props.noticia.data) : ''
})
</script>