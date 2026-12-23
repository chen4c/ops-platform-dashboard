import { createApp } from 'vue'
import {
  ElCard,
  ElCol,
  ElContainer,
  ElHeader,
  ElMain,
  ElProgress,
  ElRow,
  ElSwitch,
  ElTable,
  ElTableColumn,
  ElTag,
} from 'element-plus'
import 'element-plus/dist/index.css'
import 'element-plus/theme-chalk/dark/css-vars.css'
import './style.css'
import App from './App.vue'

const app = createApp(App)

app
  .use(ElCard)
  .use(ElCol)
  .use(ElContainer)
  .use(ElHeader)
  .use(ElMain)
  .use(ElProgress)
  .use(ElRow)
  .use(ElSwitch)
  .use(ElTable)
  .use(ElTableColumn)
  .use(ElTag)
  .mount('#app')
