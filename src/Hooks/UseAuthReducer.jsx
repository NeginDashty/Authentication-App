

export const initialState={
    user:null,
    loading:false,
    error:null
};

export function authReducer(state,action){
    switch (action.type) {
    case 'loading':
        return{...state,loading:true,error:null};
    case 'set_user':
        const existUser=state.user.find((user)=>user.id===action.payload.id);
        if(existUser)return state;
        return{...state,user:[state.user,action.payload],loading:false}
    case 'error':
        return{...state,error:action.payload,loading:false};
    case 'logout':
        return{...state,user:null,loading:false};
        default:
            break;
    }
}

