import { ref, onMounted, onUnmounted } from 'vue'
import { subscribeToUserState } from '../services/auth'

export default function useAuthUserState(){
    let unsubAuth = ()=>{}
    const user = ref({
    id: null,
    email: null,
    display_name: null,
    bio: null,
    career: null,
  });

  onMounted(async () => {
    unsubAuth = subscribeToUserState(newUserState => user.value = newUserState)
  });

  onUnmounted(() => {
    unsubAuth();
  });

  return {
    user,
  }
}