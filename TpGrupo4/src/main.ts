import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router' // 1. Importamos el router que acabamos de crear

const app = createApp(App)

app.use(router) // 2. Le decimos a nuestra app de Vue que lo use

app.mount('#app')