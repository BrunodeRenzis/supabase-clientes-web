import supabase from "./supabase"
export async function createUserProfile(data){
    const {error} = await supabase.from('user_profiles').insert(data);
    if(error){
        console.error("[user-profiles.js createUserProfile] Error al crear usuario");
        throw error;
    }
}

export async function updateUserProfile(id,data){
    const {error} = await supabase.from('user_profiles').update(data).eq('id',id);

    if(error){
        console.error("[user-profiles.js updateUserProfile] Error al editar usuario");
        throw error;
    }
}

export async function getUserProfileById(id){
    const {data,error} = await supabase.from('user_profiles').select().eq('id',id);

    if(error){
        console.error("[user-profiles.js getUserProfileById] Error al traer usuario");
        throw error;
    }
    return data[0];
}