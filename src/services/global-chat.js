import supabase from '../services/supabase'
const globalChatChannel = supabase.channel('global-chat',{
    config:{
        broadcast: {self:true}
    }
})

/*export async function saveGlobalChatMessage(data){
    globalChatChannel.send({
        type:'broadcast',
        event:'new-message',
        payload:{
            ...data
        }
    });
}*/


/**Versión con postgres 
 * 
 * Crear una tabla en la base de datos de supabase.
*/

export async function loadLastGlobalChatMessages(){
    const {data, error} = await supabase
    .from('global_chat')
    .select();

    if(error){
        console.error("[global-chat.js loadLastGlobalChatMessage] Error al traer los mensajes: ",error);
        throw error;
    }

    return data;
}

export async function saveGlobalChatMessage(data){
    //Para hacer consultas a la base de datos vamos a hacer una llamada a from para decirle con que tabla quiero interactuar
    debugger;
    console.log(data);
    
    const {error} = await supabase
    .from("global_chat")
    .insert({
        user_id:data.user_id,
        email:data.email,
        body:data.body
    });

    if(error){
        console.error("[global-chat,js saveGlobalChatMessage] Error al insertar el registro: ",error);
        throw error;
    }
}

export async function subscribeToGlobalChatMewMessages(callback){
    //Para poder escuchar los cambios en la base de datos, tenemos que sumarnos a algún canal, no importa cual.
    const chatChannel = supabase.channel('global-chat',{
        config: {
            broadcast: {
                self: true
            },
        },
    });
    chatChannel.on(
        'postgres_changes', //Escuchamos eventos de cambios en la base de datos
        {
            //El evento tiene que ser uno de los posibles valores sql: insert, upgrade, update, delete o *
            event: 'INSERT',
            schema: 'public',
            table:'global_chat'
        },
        data=>{
            //Los datos del registro insertado llegan en la propiedad "new"
            callback(data.new)
        }
    );
    chatChannel.subscribe();
}

/**Versión con broadcast */

/*export async function subscribeToGlobalChatMewMessages(callback){
        //Seteamos un listener para recibir los mensajes emitido sen tuempo real por el canal.
        globalChatChannel.on('broadcast',{event:'new-message'},payload=>{        
            console.log("algo");
            
            callback(payload.payload);
        })
        globalChatChannel.subscribe();
}*/

/*
Broadcast vs postgres changes

con supabase tenemos 2 apis para hacer el chat

Broadcast
Postgres changes

Broadcast tiene mayor performance, a mayor volumen de usuarios suscriptos, como contra no incluye ningún tipo de persistencia de los datos.
*/