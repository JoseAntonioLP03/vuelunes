import { createApp } from 'vue'
import App from './App.vue'
import router from './Router'

var app = createApp(App)
app.config.globalProperties.$filters = {
    //CREAMOS DOS METODOS QUE RECIBIRAN "ALGO"
    //Y DEVOLVERAN UN RESULTADO
    coloresCollatz(numero) {
        if (numero % 2 === 0) {
            return "<span style='color: green;'>"+numero+"</span>"
        } else {
            return "<span style='color: red;'>"+numero+"</span>"
        }
    },
    getOperacion(numero , contador){
        return numero+"*"+contador
    },
    getResultado(numero , contador){
        return numero * contador
    }
}

app.use(router).mount('#app')
