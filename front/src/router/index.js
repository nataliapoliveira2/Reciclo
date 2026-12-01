import { createRouter, createWebHistory } from 'vue-router'
import PortalNoticiasView from '@/views/PortalNoticiasView.vue'
import ApresentacaoAppView from '@/views/ApresentacaoAppView.vue'

const routes = [
  {
    path: '/',
    name: 'portal',
    component: PortalNoticiasView,
    meta: {
      titulo: 'Portal de Notícias RECICLO | IFB'
    }
  },
  {
    path: '/app-ra',
    name: 'app-ra',
    component: ApresentacaoAppView,
    meta: {
      titulo: 'Reciclo Realidade Aumentada | IFB'
    }
  },
  {
    // Qualquer rota desconhecida volta para o portal
    path: '/:pathMatch(.*)*',
    redirect: { name: 'portal' }
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

router.afterEach((to) => {
  if (to.meta?.titulo) {
    document.title = to.meta.titulo
  }
})

export default router