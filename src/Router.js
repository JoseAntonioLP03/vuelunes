import { createRouter , createWebHistory} from 'vue-router';
import HomeComponent from './components/HomeComponent.vue';
import CollatzComponent from './components/CollatzComponent.vue';
import TablaMultiplicar from './components/TablaMultiplicar.vue';


//UN ARRAY CON LAS RUTAS
const myRoutes = [
    {path:"/",component: HomeComponent},
    {path:"/collage",component: CollatzComponent},
    {path:"/tablamultiplicar",component: TablaMultiplicar},
]

//CREAMOS UNA VARIANLE PARA EL router INDICANDO EL TIPO DE NAVEGACION Y LAS RUTAS
const router =createRouter({
    history: createWebHistory(),
    routes: myRoutes
})

//LA CONSTANTE router ES LA QUE UTILIZARA EL FICHERO main.js
//DEBEMOS EXPORTARLA PARA QUE SEA UTILIZADA
export default router;