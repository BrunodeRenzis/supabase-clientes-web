import { useTemplateRef,nextTick } from "vue";

export default function useScrollToBottom(ref){
   const container = useTemplateRef(ref);

   async function moveScrollToBottom(){
     await nextTick();
     container.value.scrollTop = container.value.scrollHeight;
   }

   return{
    moveScrollToBottom
   }
}