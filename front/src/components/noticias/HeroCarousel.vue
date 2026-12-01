<template>
  <section v-if="noticiaAtual" class="glass-card hero-card">
    <div class="hero-image-container">
      <img :src="noticiaAtual.imagem" alt="Notícia Destaque" class="hero-image" />
    </div>

    <div class="hero-content">
      <div class="hero-header-info">
        <span class="tag-highlight">DESTAQUE</span>
        <span class="date-text">{{ dataFormatada }}</span>
      </div>

      <h2>{{ noticiaAtual.titulo }}</h2>
      <p>{{ noticiaAtual.resumo }}</p>

      <button type="button" @click="emit('ler-materia', noticiaAtual)" class="btn-ler-materia">
        Ler Matéria Completa
      </button>

      <div class="carousel-controls">
        <button type="button" @click="slideAnterior" class="circle-btn" aria-label="Notícia anterior">
          ❮
        </button>

        <div class="carousel-indicators">
          <span
            v-for="(noticia, index) in noticias"
            :key="noticia.id"
            class="indicator-dot"
            :class="{ active: slideAtivo === index }"
            @click="irParaSlide(index)"
          ></span>
        </div>

        <button type="button" @click="proximoSlide" class="circle-btn" aria-label="Próxima notícia">
          ❯
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, watch } from 'vue'

const props = defineProps({
  noticias: {
    type: Array,
    default: () => []
  },
  slideAtivo: {
    type: Number,
    default: 0
  },
  formatarData: {
    type: Function,
    required: true
  }
})

const emit = defineEmits(['update:slideAtivo', 'ler-materia'])

const noticiaAtual = computed(() => {
  if (!props.noticias.length) return null
  const indiceSeguro = Math.min(props.slideAtivo, props.noticias.length - 1)
  return props.noticias[indiceSeguro]
})

const dataFormatada = computed(() => {
  return noticiaAtual.value ? props.formatarData(noticiaAtual.value.data) : ''
})

// Se o número de notícias em destaque diminuir (ex: exclusão), ajusta o índice com segurança
watch(
  () => props.noticias.length,
  (novoTamanho) => {
    if (novoTamanho === 0) {
      emit('update:slideAtivo', 0)
    } else if (props.slideAtivo >= novoTamanho) {
      emit('update:slideAtivo', 0)
    }
  }
)

const irParaSlide = (indice) => {
  emit('update:slideAtivo', indice)
}

const proximoSlide = () => {
  if (!props.noticias.length) return
  const proximo = (props.slideAtivo + 1) % props.noticias.length
  emit('update:slideAtivo', proximo)
}

const slideAnterior = () => {
  if (!props.noticias.length) return
  const anterior = (props.slideAtivo - 1 + props.noticias.length) % props.noticias.length
  emit('update:slideAtivo', anterior)
}
</script>