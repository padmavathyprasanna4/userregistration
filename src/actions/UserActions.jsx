// actions/UserActions.jsx

export const addUser = ({ name, email, age }) => {
  const cleanName = String(name ?? "").trim();
  const cleanEmail = String(email ?? "").trim();
  const cleanAge = age === "" || age === null || age === undefined ? "" : Number(age);

  return {
    type: "ADD_USER",
    payload: {
      id: Date.now(), // simple unique id
      name: cleanName,
      email: cleanEmail,
      age: cleanAge,
      createdAt: new Date().toISOString(),
    },
  };
};

export const removeUser = (id) => ({
  type: "REMOVE_USER",
  payload: id,
});

export const clearUsers = () => ({
  type: "CLEAR_USERS",
});
