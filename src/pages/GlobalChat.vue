<script setup>
import { nextTick,ref,useTemplateRef,onMounted } from "vue";
import MainH1 from "../components/MainH1.vue";
import {
  loadLastGlobalChatMessages,
  saveGlobalChatMessage,
  subscribeToGlobalChatMewMessages,
} from "../services/global-chat";
import { subscribeToUserState } from "../services/auth";
import { RouterLink } from "vue-router";
import MainLoader from "../components/MainLoader.vue";
import useAuthUserState from "../composables/useAuthUserState";
import useScrollToBottom from "../composables/useScrollToBottom";

const {user} = useAuthUserState();
const {messages, loadingMessages} = useGlobalChatMessages();
const {newMessage, sendMessage} = useGlobalChatForm(user);

function useGlobalChatMessages(){
  const messages = ref([]);
  const loadingMessages = ref(true);
  const {moveScrollToBottom} = useScrollToBottom('chatContainer');

  onMounted(async ()=>{
    try{
      messages.value = await loadLastGlobalChatMessages();
      loadingMessages.value = false;
      subscribeToGlobalChatMewMessages(async newMessage => {
        messages.value.push(newMessage);
        await nextTick();
        moveScrollToBottom();
      });
      await nextTick();
      moveScrollToBottom();
    } catch(error){
      console.error("Error loading messages:", error);
    }
  });

  return {messages, loadingMessages};
}

function useGlobalChatForm(user){
  const newMessage = ref({
    body:"",
  });
  async function sendMessage(){
    if (!newMessage.value.body.trim()) return;
    try{
      await saveGlobalChatMessage({
        user_id:user.value.id,
        email:user.value.email,
        body: newMessage.value.body,
      });
      newMessage.value.body = "";
    } catch(error){
      console.error("Error sending message:", error);
    }
  }
  return { newMessage, sendMessage };
}

/*export default {
  name: "GlobalChat",
  components: { MainH1,MainLoader },
  data() {
    return {
      loader:true,
      messages: [],
      newMessage: {
        body: "",
      },
      user:{
        id:null,
        email:null,
        bio:null,
        career:null,
        display_name:null
      }
    };
  },
  methods: {
    async addMessage(event) {
      await saveGlobalChatMessage({
        user_id: this.user.id,
        email: this.user.email,
        body: this.newMessage.body,
      });

      this.newMessage.body = "";
      this.newMessage.email = "";
    },
  },
  async mounted() {
    unsubAuth = subscribeToUserState(newUserData=>this.user=newUserData);
    subscribeToGlobalChatMewMessages(async (newMessageReceived) => {
      this.messages.push(newMessageReceived);
      await nextTick();
      this.$refs.chatContainer.scrollTop =
        this.$refs.chatContainer.scrollHeight;
    });
    try {
      this.messages = await loadLastGlobalChatMessages();
      this.loader = false;
      //Next Tick espera el próximo batch de instrucciones a ejecutar y ejecuta un frame de "redraw" antes de ejecutar la actuailización del scroll
      await nextTick();
      this.$refs.chatContainer.scrollTop =
        this.$refs.chatContainer.scrollHeight;
    } catch (error) {}
  },
  unmounted(){
    unsubAuth();
  }
};*/
</script>

<template>
  <div v-if="!loadingMessages">
    <MainH1>Chat global</MainH1>
    <div class="flex gap-4">
      <section
        class="w-9/12 h-100 overflow-auto p4 border border-gray-400 rounded"
        ref="chatContainer"
      >
        <h2 class="sr-only">Lista de mensajes</h2>
        <ul class="flex flex-col gap-4 p-2">
          <li v-for="message in messages" :key="message.id" class="mb-4">
            <div>
              <RouterLink :to="`/usuario/${message.user_id}`" class="font-bold text-blue-700 underline">{{ message.email }} </RouterLink>
              <b> dijo:</b>
            </div>
            <div>{{ message.body }}</div>
            <div>{{ message.created_at }}</div>
          </li>
        </ul>
      </section>
      <section class="w-3/12">
        <h2 class="text-xl">Enviar un mensaje</h2>
        <form
          action="#"
          @submit.prevent="
            () => {
              sendMessage();
            }
          "
        >
          <div class="mb-4">
            <div class="block mb-2">Email</div>
            <div class="font-bold">{{ user.email }}</div>
          </div>
          <div class="mb-4">
            <label for="body" class="block mb-2">Mensaje</label>
            <textarea
              id="body"
              type="email"
              class="p-2 border border-gray-400 rounded"
              placeholder="Ingrese su email"
              v-model="newMessage.body"
            ></textarea>
          </div>
          <button
            type="submit"
            class="transition duration-300 px-4 py-2 rounded bg-blue-600 text-white cursor-pointer hover:bg-blue-500"
          >
            Enviar
          </button>
        </form>
      </section>
    </div>
  </div>
  <div v-else>
    <MainLoader></MainLoader>
  </div>
</template>
