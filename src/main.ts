import '@/app/assets/style.css'
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './app/App.vue'
import router from './router'
import { useUserStore } from './entities/user/model/store'

const app = createApp(App)

const pinia = createPinia()
app.use(pinia)

const user = useUserStore(pinia)
await user.initAuth()

app.use(router)
app.mount('#app')
