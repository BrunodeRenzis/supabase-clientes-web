import { createRouter, createWebHistory } from "vue-router";
import { subscribeToUserState } from "../services/auth";
// import Home from '../pages/Home.vue';

// Definimos la lista de rutas de nuestra aplicación.
const routes = [
    { path: '/',                component: () => import('../pages/Home.vue'), },
    { path: '/ingresar',        component: () => import('../pages/Login.vue'), },
    { path: '/registro',        component: () => import('../pages/Register.vue'), },
    { path: '/chat-global',     component: () => import('../pages/GlobalChat.vue'), meta:{requiresAuth:true}},
    { path: '/mi-perfil',     component: () => import('../pages/MyProfile.vue'), meta:{requiresAuth:true}},
    { path: '/mi-perfil/edit',     component: () => import('../pages/MyProfileEdit.vue'), meta:{requiresAuth:true}},
    { path: '/usuario/:id',     component: () => import('../pages/UserProfile.vue'), meta:{requiresAuth:true}},
    { path: '/usuario/:id/chat',     component: () => import('../pages/PrivateChat.vue'), meta:{requiresAuth:true}},
];

// Creamos el router con createRouter.
// Esta función recibe un objeto de configuración que necesita tener 2 parámetros:
// 1. routes: la lista de rutas de nuestra aplicación.
// 2. history: el tipo de historial que queremos utilizar. Puede ser createWebHistory() o createWebHashHistory().
// createWebHistory() trabaja con URLs "comunes", donde el path se agrega al dominio. Requiere tener un servidor en Node.js
//  propiamente configurado para funcionar correctamente al refrescar la página.
//  Por ejemplo: http:///localhost:5173/chat-global
// createWebHashHistory() trabaja con URLs agregando un hash (#) para el path. Este modo funciona bien con el refresco
//  de la página, incluso sin un servidor en Node.js configurado.
//  Por ejemplo: http:///localhost:5173/#/chat-global
const router = createRouter({
    routes, // routes: routes
    history: createWebHistory(),
});

let user = {
    id:null,
    email:null
}
subscribeToUserState(newUserData=>user = newUserData)

//Se configura el navigation guard para que se ejecute en cada renderizado a una ruta que incluye la carga inicial de la página.
//Pasamos un callback que va a recibir 2 parámetros:
//Un objeto normalizedRoute de la ruta a la que queremos acceder
//Un objeto normalizedRoute de la ruta de la que venimos, si aplica
router.beforeEach((to,from)=>{
    if(to.meta.requiresAuth && user.id === null){
        //Redireccionamos al login
        return "/ingresar";
    }
    console.log("From route",from);
    console.log("To route",to);
    
})

// Para terminar, exportamos el router.
export default router;