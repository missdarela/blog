import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import { createPinia } from 'pinia'
import router from './router'

const pinia = createPinia()

import component from 'element-plus/es/components/tree-select/src/tree-select-option.mjs'


import { OhVueIcon, addIcons } from "oh-vue-icons";
import { HiSolidExternalLink } from "oh-vue-icons/icons";

addIcons(HiSolidExternalLink);

const app =  createApp(App)

app.use(router)
app.use(pinia)
app.mount('#app')




