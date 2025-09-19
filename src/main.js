import "./style.css"

// Icons
import "primeicons/primeicons.css"

// Toast
import Toast from "vue-toastification"
import "vue-toastification/dist/index.css"

// Router
import router from "./router"

// App create
import { createApp } from "vue"
import App from "./App.vue"

const app = createApp(App)

app.use(router)
app.use(Toast)

app.mount("#app")
