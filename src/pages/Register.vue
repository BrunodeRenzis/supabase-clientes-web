<script setup>
import MainH1 from "../components/MainH1.vue";
import { register } from "../services/auth";

const {user,loading,handleSubmit} = useRegisterForm();

function useRegisterForm() {
  const user = ref({
    email: "",
    password: "",
  });

  const loading = ref(false);

  async function handleSubmit() {
    try {
      loading.value = true;
      await register(user.value.email, user.value.password);
    } catch (error) {
      console.error(error);
    } finally {
      loading.value = false;
    }
  }

  return {
    user,
    loading,
    handleSubmit,
  };
}

/*export default {
  name: "Register",
  components: { MainH1 },
  data() {
    return {
      user: {
        email: "",
        password: "",
      },
      loading: false,
    };
  },
  methods: {
    async handleSubmit() {
      try {
        this.loading = true;
        await register(this.user.email, this.user.password);
        this.loading = false;
      } catch (error) {
        console.error(error);
      }
    },
  },
};*/
</script>

<template>
  <div>
    <MainH1>Crear una nueva cuenta</MainH1>

    <form
      action="#"
      @submit.prevent="
        () => {
          handleSubmit();
        }
      "
    >
      <label for="email" class="block mb-2">Email</label>
      <input
        type="email"
        class="p-2 border border-gray-400 rounded"
        id="email"
        placeholder="Ingrese su email"
        v-model="user.email"
      />
      <label for="email" class="block mb-2">Contraseña</label>
      <input
        type="password"
        class="p-2 border border-gray-400 rounded"
        id="password"
        placeholder="Ingrese su contraseña"
        v-model="user.password"
      />
      <button
        type="submit"
        class="transition duration-300 px-4 py-2 rounded bg-blue-600 text-white cursor-pointer hover:bg-blue-500"
        onclick=""
      >
        Enviar
      </button>
    </form>
  </div>
</template>
