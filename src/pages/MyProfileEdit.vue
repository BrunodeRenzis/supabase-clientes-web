<script>
import MainH1 from "../components/MainH1.vue";
import { subscribeToUserState, updateAuthProfile } from "../services/auth";

let unsubAuth = ()=>{}
export default {
  name: "MyProfileEdit",
  components: {MainH1},
  data() {
    return {
      user: {
        id: null,
        email: null,
        display_name: null,
        bio: null,
        career: null,
      },
      profile: {
        display_name: null,
        bio: null,
        career: null,
      },
      updating: false,
    };
  },
  methods: {
    async handleSubmit() {
        try{
            this.updating = true;
            console.log('Submitting profile:', this.profile);
            await updateAuthProfile({
                ...this.profile
            });
            this.updating = false;

        }
        catch(error){
            console.error('Error updating profile:', error);
            this.updating = false;
        }
    },
  },
  mounted() {
    unsubAuth = subscribeToUserState((newUserState) => {
        this.user = newUserState;
        this.profile = {
            bio: this.user.bio,
            career: this.user.career,
            display_name: this.user.display_name
        }
    });
  },
  unmounted(){
    unsubAuth();
  }
};
</script>
<template>
  <MainH1>Editar mi Perfil</MainH1>
  <form
    action="#"
    @submit.prevent="handleSubmit"
  >
  <div class="mb-4">
      <label for="body" class="block mb-2">Biografía</label>
      <textarea
        id="bio"
        class="p-2 border border-gray-400 rounded"
        placeholder="Ingrese su email"
        v-model="profile.bio"
      ></textarea>
    </div>
    <div class="mb-4">
      <label for="display_name" class="block mb-2">Nombre de usuario</label>
      <input
        type="text"
        class="p-2 border border-gray-400 rounded"
        id="display_name"
        placeholder="Ingrese su nombre de usuario"
        v-model="profile.display_name"
      />
    </div>

    <div class="mb-4">
      <label for="display_name" class="block mb-2">Carrera</label>
      <input
        type="text"
        class="p-2 border border-gray-400 rounded"
        id="career"
        placeholder="Ingrese su carrera"
        v-model="profile.career"
      />
    </div>

    <button
      type="submit"
      class="transition duration-300 px-4 py-2 rounded bg-blue-600 text-white cursor-pointer hover:bg-blue-500"
    >
      Enviar
    </button>
  </form>
</template>
