<script setup>

import MainH1 from '../components/MainH1.vue'
import useAuthUserState from '../composables/useAuthUserState';
const {user} = useAuthUserState();


/*let unsubAuth = ()=>{}

    export default {
        name:'MyProfile',
        components:{MainH1},
        data(){
            return{
                user:{
                    id:null,
                    email:null,
                    display_name:null,
                    bio:null,
                    career:null
                }
            }
        },
        mounted(){
            unsubAuth = subscribeToUserState(newUserState => this.user = newUserState)
        },
        unmounted(){
            unsubAuth();
        }
    }*/
</script>
<template>
    <div class="flex gap-4 items-end">
        <MainH1>Mi Perfil</MainH1>
        <RouterLink to="/mi-perfil/edit" class="mb-4 text-blue-700">Editar</RouterLink>
    </div>
    <dl>
        <dt class="font-bold">Email</dt>
        <dd class="font-bold">{{user.email}}</dd>
        <dt class="font-bold">Nombre de usuario</dt>
        <dd class="font-bold">{{user.display_name || "Usuario sin especificar"}}</dd>
        <dt class="font-bold">Carrera</dt>
        <dd class="font-bold">{{user.career}}</dd>
    </dl>
</template>