import './style.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router/index.js'
import { createPinia } from 'pinia'
import FullCalendar from '@fullcalendar/vue3'

const app = createApp(App)
app.use(createPinia())
app.use(router)

app.mount('#app')
