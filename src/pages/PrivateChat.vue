<script setup>
import MainH1 from "../components/MainH1.vue";
import MainLoader from "../components/MainLoader.vue";
import { subscribeToUserState } from "../services/auth";
import {
  sendPrivateChatMessage,
  subscribeToPrivateChatNewMessages,
  loadPrivateChatMessages,
  getPrivateChat
} from "../services/private-chat";
import { getUserProfileById } from "../services/user-profiles";
import { nextTick } from 'vue';
import useAuthUserState from '../composables/useAuthUserState'

const {user:userAuth} = useAuthUserState();

/*export default {
  name: "PrivateChat",
  components: { MainH1, MainLoader },
  data() {
    return {
      userAuth: {
        id: null,
        email: null,
        display_name: null,
        bio: null,
        career: null,
      },
      userChat: {
        id: null,
        email: null,
        display_name: null,
        bio: null,
        career: null,
      },
      loadingUser: true,
      messages: [],
      loadingMessages: true,
      newMessage: {
        body: "",
      },
      unsubscribe: null
    };
  },
  methods: {
    async sendMessage() {
      if (!this.newMessage.body.trim()) return;
      
      try {
        await sendPrivateChatMessage(
          this.userAuth.id,
          this.userChat.id,
          this.newMessage.body
        );
        this.newMessage.body = "";
      } catch (error) {
        console.error("Error al enviar mensaje:", error);
      }
    },
    async loadMessages(chat_id) {
      try {
        this.messages = await loadPrivateChatMessages(chat_id);
        this.loadingMessages = false;
        await nextTick();
        this.scrollToBottom();
      } catch (error) {
        console.error("Error al cargar mensajes:", error);
        this.loadingMessages = false;
      }
    },
    scrollToBottom() {
      if (this.$refs.chatContainer) {
        this.$refs.chatContainer.scrollTop = this.$refs.chatContainer.scrollHeight;
      }
    }
  },
  async mounted() {
    try {
      const userAuthPromise = new Promise((resolve) => {
        subscribeToUserState((userData) => {
          this.userAuth = userData;
          resolve(userData);
        });
      });

      this.loadingMessages = true;
      this.userChat = await getUserProfileById(this.$route.params.id);
      const userAuth = await userAuthPromise;

      if (userAuth.id && this.userChat.id) {
        // Primero cargamos los mensajes existentes
        const chat_id = await getPrivateChat(userAuth.id, this.userChat.id);
        await this.loadMessages(chat_id);

        // Luego nos suscribimos a nuevos mensajes
        this.unsubscribe = await subscribeToPrivateChatNewMessages(
          userAuth.id,
          this.userChat.id,
          (newMessage) => {
            this.messages.push(newMessage);
            nextTick(() => this.scrollToBottom());
          }
        );
      }

      this.loadingUser = false;
    } catch (error) {
      console.error("Error en mounted:", error);
      this.loadingUser = false;
      this.loadingMessages = false;
    }
  },
  beforeUnmount() {
    if (this.unsubscribe) {
      this.unsubscribe();
    }
  }
};*/
</script>

<template>
  <div v-if="!loadingUser && !loadingMessages">
    <MainH1>Chat con {{ userChat.display_name }}</MainH1>
    <section
      class="h-[500px] overflow-auto mb-4 p-4 border border-gray-400 rounded"
      ref="chatContainer"
    >
      <h2 class="sr-only">Lista de mensajes</h2>
      <ul class="flex flex-col gap-4 p-2">
        <li 
          v-for="message in messages" 
          :key="message.id" 
          class="mb-4 p-3 rounded-lg max-w-[80%]"
          :class="{
            'bg-blue-100 ml-auto': message.sender_id === userAuth.id,
            'bg-gray-100': message.sender_id !== userAuth.id
          }"
        >
          <div class="font-medium mb-1">
            {{ message.sender_id === userAuth.id ? 'Tú' : userChat.display_name }}
          </div>
          <div class="text-gray-800">{{ message.body }}</div>
          <div class="text-xs text-gray-500 mt-1">
            {{ new Date(message.created_at).toLocaleString() }}
          </div>
        </li>
      </ul>
    </section>
    <section>
      <h2 class="sr-only">Enviar un mensaje</h2>
      <form
        class="flex items-stretch gap-4"
        @submit.prevent="sendMessage"
      >
        <div class="w-full">
          <label for="body" class="sr-only">Mensaje</label>
          <textarea
            id="body"
            class="w-full p-2 border border-gray-400 rounded"
            placeholder="Escribe tu mensaje..."
            v-model="newMessage.body"
            rows="3"
          ></textarea>
        </div>
        <button 
          type="submit"
          class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-500 transition-colors"
        >
          Enviar
        </button>
      </form>
    </section>
  </div>
  <div v-else>
    <MainLoader></MainLoader>
  </div>
</template>
