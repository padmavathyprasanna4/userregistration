// reducers/UserReducer.jsx

const initialState = {
  users: [
    // { id, name, email, age, createdAt }
  ],
};

export const UserReducer = (state = initialState, action) => {
  switch (action.type) {
    case "ADD_USER": {
      const user = action.payload; // {id, name, email, age, createdAt}
      return {
        ...state,
        users: [user, ...state.users],
      };
    }

    case "REMOVE_USER": {
      const id = action.payload;
      return {
        ...state,
        users: state.users.filter((u) => u.id !== id),
      };
    }

    case "CLEAR_USERS": {
      return { ...state, users: [] };
    }

    default:
      return state;
  }
};
