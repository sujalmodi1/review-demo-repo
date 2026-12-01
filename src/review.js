const initialState = {
  user: {
    name: "John",
    age: 25,
  },
};

function userReducer(state = initialState, action) {
  switch (action.type) {
    case "UPDATE_NAME": {
      state.user.name = action.payload;
      return state;
    }

    default:
      return state;
  }
}

export default userReducer;
