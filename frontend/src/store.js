import { createStore } from 'redux';

const initialState = {
  currentUser: null
};

function rootReducer(state = initialState, action) {
  switch (action.type) {
    case 'LOGIN_USER':
      return { ...state, currentUser: action.payload };

    case 'LOGOUT_USER':
      return { ...state, currentUser: null };

    default:
      return state;
  }
}

const store = createStore(rootReducer);

export default store;
