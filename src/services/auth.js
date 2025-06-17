import supabase from "./supabase";
import { createUserProfile, getUserProfileById, updateUserProfile } from "./user-profiles";

export async function register(email,password){
    const { data,error } = await supabase.auth.signUp({email,password});

    if(error){
        console.error("[auth.js register] Error al crear una cuenta",error);
        throw error;
    } else{
        console.log("Usuario registrado",data);
        
    }

    try{
        await createUserProfile({
            id:data.user.id,
            email,
        })
    } catch(errorProfile){
        throw errorProfile;
    }

    //Guaramos los adtos de usuario autentificado y notificamos a los observers.
    updateUser({
        id:data.user.id,
        email:data.user.email,
    })
}

export async function login(email,password){
    const {data,error} = await supabase.auth.signInWithPassword({email,password});
    if(error){
        console.error("[auth.js register] Error al loguear una cuenta",error);
        throw error;
    } else{
        console.log("Usuario logueado",data);
    }
    updateUser({
        id:data.user.id,
        email:data.user.email,
    })
    loadUserExtendedProfile();
    return data.user;

}

export async function logout(){
    supabase.auth.signOut();
    user = {
        ...user,
        id:null,
        email:null,
    }
    updateUser({
        id:null,
        email:null,
        bio:null,
        display_name:null,
        career:null
    })
}


//definimos una variable que contenga losdatos del usuario (es el subject)
let user = {
    id:null,
    email:null,
    display_name:null,
    bio:null,
    career:null
}

//Definimos un array para guardar la lista de observadores que quieren ser notificados de los cambios.
let observers = [];
loadInitialUserState();
if(localStorage.getItem('user')){
    user = JSON.parse(localStorage.getItem('user'));
}
async function loadInitialUserState(){
    const {data} = await supabase.auth.getUser();
    if(!data.user) return;
    //Hay un usuario autenticado y dejamos piiendo que se traigan los datos faltantes.
    await loadUserExtendedProfile();
    updateUser({
        id:data.user.id,
        email:data.user.email,
    })
}

async function loadUserExtendedProfile(){
    
    try{
        const profileData = await getUserProfileById(user.id)    
        updateUser({
            display_name:profileData.display_name,
            bio:profileData.bio,
            career:profileData.career
        });
    } catch(error){
        console.error("[auth.js loadUserExtendedProfile] Error al traer data de una cuenta",error);
        throw error;
    }
}

/***************** ******
Métodos para el observer
/***************** ****/
/**
 * Suscribe a un observer que se va a ejecutar caa vez que los datos del usuario autenticado cambien. 
 * El observer debe ser una fucnion que va a recibir como argumento el objetocon los datos del usuarioo
 * @param {({})=>void} callback 
 */
export function subscribeToUserState(callback){
    //Agregamos el callback al stack de observers
    observers.push(callback);
    notify(callback);

    return ()=> observers = observers.filter(obs => obs !== callback)
}
/**
 * Invoca un observer y le pasa los datos del usuario.
 * @param {*} callback 
 */
function notify(callback){
    callback({...user})
}
/**
 * Notifica a todos los obseevers
 * Se ejecuta cada ve que el valor de la variable user cambie.
 */
function notifyAll(){
    observers.forEach(callback=>notify(callback))
}

function updateUser(data){
    user = {
        ...user,
        ...data
    }
    if(user.id !== null){
        localStorage.setItem('user',JSON.stringify(user));
    } else{
        localStorage.removeItem('user');
    }
    notifyAll();
}

export async function updateAuthProfile(data){
    try{
        await updateUserProfile(user.id,data);
        updateUser(data);
    } catch(error){
        console.error("[auth.js updateAuthProfile] Error al updatear data de una cuenta",error);
        throw error;
    }
}

export async function updateAuthUserPassword(password){
    try{
        await supabase.auth.updateUser({password});
        updateUser(data);
    } catch(error){
        console.error("[auth.js updateAuthUserPassword] Error al actualizar password del usuario autenticado.",error);
        throw error;
    }
}