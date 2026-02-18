const USERS_KEY = "users";

export const getUsers = () => {
  return new Promise((resolve) => {
    const users = JSON.parse(localStorage.getItem(USERS_KEY)) || [];
    resolve(users);
  });
};

export const createUser = (data) => {
  return new Promise((resolve) => {
    const users = JSON.parse(localStorage.getItem(USERS_KEY)) || [];
    const newUser = { ...data, id: Date.now() };
    localStorage.setItem(USERS_KEY, JSON.stringify([...users, newUser]));
    resolve(newUser);
  });
};

export const updateUser = async (id, updatedFields) => {
  let users = JSON.parse(localStorage.getItem(USERS_KEY)) || [];

  users = users.map((user) => {
    if (user.id === id) {
      return {
        ...user,          // keep existing data
        ...updatedFields, // override only changed fields
      };
    }
    return user;
  });

  localStorage.setItem(USERS_KEY, JSON.stringify(users));

  return new Promise((resolve) =>
    setTimeout(() => resolve(true), 500)
  );
};


export const deleteUser = (id) => {
  return new Promise((resolve) => {
    let users = JSON.parse(localStorage.getItem(USERS_KEY)) || [];
    users = users.filter((u) => u.id !== id);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    resolve(true);
  });
};
