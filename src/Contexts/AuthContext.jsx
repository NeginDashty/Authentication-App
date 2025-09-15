import React from 'react'
import { useReducer , useContext , createContext , useEffect } from 'react';
import { auth , db , storage } from '../Services/Firebase';
import { onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, updateProfile } from 'firebase/auth';
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { doc, setDoc } from 'firebase/firestore';
import { authReducer ,initialState } from '../Hooks/UseAuthReducer';

export const AuthContext=createContext();

export function useAuth(){
    return useContext(AuthContext);
}

export function AuthProvider({children}) {
    const [state,dispatch]=useReducer(authReducer,initialState);

    useEffect(()=>{
      dispatch({type:'loading'});

      const unsub=onAuthStateChanged(auth,(user)=>{
        if(user)dispatch({type:'set_user',payload:user});
        else dispatch({type:'logout'});
      });
      return ()=> unsub;
    },[])

    async function register({ firstName, lastName, email, password, profileFile, idFile, videoFile }) {
      try {
        dispatch({type:'loading'});
        const cred=await createUserWithEmailAndPassword(auth,email,password);
        const user=cred.user;

        const upload=async (file,path)=>{
          const storageRef = ref(storage, `${path}/${user.uid}_${file.name}`);
          const snap=await uploadBytesResumable(storageRef,file);
          return await getDownloadURL(snap.ref);
        }
        const profileURL=profileFile ? await upload(profileFile,'profiles') : null;
        const idUrl=idFile ? await upload(idFile,'ids') : null;
        const videoUrl= videoFile ? await upload(videoFile, 'videos'):null;
        await setDoc(doc(db,'users',user.uid),{
          uid:user.uid,
          email,
          firstName,
          lastName,
          profileURL,
          idUrl,
          videoUrl,
          createdAt:new Date().toISOString()
        });
        await updateProfile(user, { displayName: `${firstName} ${lastName}`, photoURL: profileURL || null });
        dispatch({type:'set_user',payload:user})
        return { ok: true };
      } catch (error) {
        dispatch({type:'error',payload:error.message});
        return  { ok: false, error: error.message };
      }
    }

    async function login(email,password) {
      try {
        dispatch({type:'loading'});
        const cred=await signInWithEmailAndPassword(auth,email,password);
        dispatch({type:'set_user',payload:cred.user});
        return { ok: true };
      } catch (error) {
         dispatch({ type: 'ERROR', payload: err.message });
      return { ok: false, error: error.message };
      }
    }
     async function logOut() {
     await signOut(auth);
     dispatch({type:'logout'});
     }

     const value={
      user:state.user,
      loading:state.loading,
      error:state.error,
      register,
      login,
      logOut
     }
  return (
    <>
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
    </>
  )
}

