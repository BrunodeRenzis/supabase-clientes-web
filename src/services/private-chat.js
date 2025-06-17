import supabase from "./supabase";

//Cachear los ids de las chats privados, para evitar tener que buscarlos múltiples veces.
//Se creará un objeto que guarda los id, que asignan como clave un string conformado como "userId1_userId2".

let privateChatIdsCache = {};

//levantamos del caché los id almacenados
if(localStorage.getItem('privateChatIds')){
    privateChatIdsCache = JSON.parse(localStorage.getItem("privateChatIds"))
}

async function fetchPrivateChat(sender_id,receiver_id){
    //Se deben ordenar los id para que siempre tengan el mismo orden
    const userIds = [sender_id,receiver_id].sort();
    const {data,error} = await supabase
    .from('private_chats')
    .select('id')
    .eq('user_id1',userIds[0])
    .eq('user_id2',userIds[1]);
    if(error){
        console.error("[private-chat.js fetchPrivateChat] Error al traer el chat privado");
        throw error;
        
    }

    return data.length>0 ? data[0].id : null;
}

export async function loadPrivateChatMessages(chat_id) {
    const { data, error } = await supabase
        .from('private_messages')
        .select('*')
        .eq('chat_id', chat_id)
        .order('created_at', { ascending: true });

    if (error) {
        console.error("[private-chat.js loadPrivateChatMessages] Error al cargar mensajes:", error);
        throw error;
    }

    return data;
}

async function createPrivateChat(sender_id,receiver_id){
    const userIds = [sender_id,receiver_id].sort();
    const {data,error} = await supabase
    .from('private_chats')
    .insert({
        user_id1:userIds[0],
        user_id2: userIds[1]
    })
    //Con el select retornamos el id insertado
    .select()
    if(error){
        console.error("[private-chat.js createPrivateChat] Error al crear el chat privado");
        throw error;
        
    }

    return data[0].id;
}


export async function getPrivateChat(sender_id,receiver_id){
    const cacheKey = [sender_id,receiver_id].sort().join('_');
    if(privateChatIdsCache[cacheKey]) return privateChatIdsCache[cacheKey];

    let chat_id = await fetchPrivateChat(sender_id,receiver_id);
    if(!chat_id){
        chat_id = createPrivateChat(sender_id,receiver_id);
    }
    //guardamos el id en el cache
    privateChatIdsCache[cacheKey] = chat_id;
    localStorage.setItem('privateChatIds',JSON.stringify(privateChatIdsCache));
    return chat_id;
}

export async function sendPrivateChatMessage(sender_id,receiver_id,body){
    const chat_id = await getPrivateChat(sender_id,receiver_id);
    const {error} = await supabase
    .from('private_messages')
    .insert({
        chat_id,
        sender_id,
        body,
    })
    if(error){
        console.error("[private-chat.js sendPrivateChatMessage] Error al enviar el mensaje de chat privado",error);
        
    }
}

export async function subscribeToPrivateChatNewMessages(sender_id,receiver_id,callback){
    const chat_id = await getPrivateChat(sender_id,receiver_id);
    const privateChannel = supabase.channel('private-chats');
    privateChannel.on(
        'postgres_changes',
        {
            event:'INSERT',
            schema:'public',
            table:'private_messages',
            filter:'chat_id=eq.'+chat_id
        },
        payload =>{
            callback(payload.new);
        }
    );
    privateChannel.subscribe();
}