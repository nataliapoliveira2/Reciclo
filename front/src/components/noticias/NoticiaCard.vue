<template>
  <article class="glass-card mini-card clickable" @click="emit('selecionar', noticia)">
    <div class="mini-card-img-wrapper">
      <img :src="noticia.imagem" :alt="noticia.titulo" class="mini-card-img" />
    </div>

    <div class="mini-card-content">
      <span class="date-text small-date">{{ dataFormatada }}</span>
      <h4 class="mini-card-title">{{ noticia.titulo }}</h4>
      <p class="mini-card-summary">{{ noticia.resumo }}</p>

      <div v-if="isAdminLogado" class="admin-card-actions" @click.stop>
        <button type="button" class="btn-card-edit" @click="emit('editar', noticia)">
          Editar
        </button>
        <button type="button" class="btn-card-delete" @click="emit('excluir', noticia)">
          Excluir
        </button>
      </div>
    </div>
  </article>
</template>

<script setup>
import { useAuth } from '@/composables/useAuth'

defineProps({
  noticia: {
    type: Object,
    required: true
  },
  dataFormatada: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['selecionar', 'editar', 'excluir'])

const { isAdminLogado } = useAuth()
</script>