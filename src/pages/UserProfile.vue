<script setup>
import MainH1 from '../components/MainH1.vue';
import { getUserProfileById } from '../services/user-profiles';
import { ref,onMounted,onUnmounted } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const {user,loading} = useUserProfile(route.params.id);

function useUserProfile(id){
    const user = ref({
      id: null,
      email: null,
      display_name: null,
      bio: null,
      career: null,
    });
    
    const loading = ref(false);
    
    
    onMounted(async () => {
      loading.value = true;
      try {
        user.value = await getUserProfileById(id);
      } catch (error) {
        console.error(error);
      } finally {
        loading.value = false;
      }
    });

    return {
        user,
        loading,
        
    }
}

    /*export default {
        name:'UserProfile',
        components:{MainH1},
        data(){
            return{
                user:{
                    id:null,
                    email:null,
                    display_name:null,
                    bio:null,
                    career:null
                },
                loading:false
            }
        },
        async mounted(){
            try{
                this.loading = true;
                this.user = await getUserProfileById(this.$route.params.id);
                this.loading = false;
            } catch(error){

            }
        }
    }*/
</script>
<template>
    <MainH1>Perfil de {{ user.display_name }}</MainH1>

    <dl class="mb-4">
        <dt class="mb-0.5 font-bold">Email</dt>
        <dd class="mb-4 font-bold">{{user.email}}</dd>
        <dt class="mb-0.5 font-bold">Nombre de usuario</dt>
        <dd class="mb-4 font-bold">{{user.display_name}}</dd>
        <dt class="mb-0.5 font-bold">Carrera</dt>
        <dd class="mb-4 font-bold">{{user.career}}</dd>
    </dl>

    <hr class="mb-4">
    <RouterLink :to="`/usuario/${user.id}/chat`" class="text-blue-700">Iniciar conversación privada con {{ user.display_name }}</RouterLink>
</template>