import {legacy_createStore as createStore} from "redux";
import {shmitterReducer} from "../reducers/shmitterReducer.js";

const initialState = {
    user:{
        name: 'Monster',
        avatar: 'https://gravatar.com/avatar/000?d=monsterid',
    },
    stats:{
        followers: 42,
        following: 10,
    }
};

export const store = createStore(shmitterReducer, initialState);