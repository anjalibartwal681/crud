import { useEffect, useState } from "react";
import UserForm from "./userForm.jsx";
import {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
} from "../api/userService";
import { userFormFields } from "../config/formConfig";

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);

  const fetchUsers = async () => {
    const data = await getUsers();
    setUsers(data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleSubmit = async (data) => {
    if (editingUser) {
      const updatedFields = {};

      Object.keys(data).forEach((key) => {
        if (data[key] !== editingUser[key]) {
          updatedFields[key] = data[key];
        }
      });

      if (Object.keys(updatedFields).length > 0) {
        await updateUser(editingUser.id, updatedFields);
      }

      setEditingUser(null);
    } else {
      await createUser(data);
    }

    fetchUsers();
  };

 const handleDelete = async (id) => {
  await deleteUser(id);


  if (editingUser && editingUser.id === id) {
    setEditingUser(null);
  }

  fetchUsers();
};


  return (
    <div className="container">
      <UserForm
        onSubmit={handleSubmit}
        defaultValues={editingUser}
        onCancel={() => setEditingUser(null)}
      />

      <h2>User List</h2>

      {users.length === 0 ? (
        <p>No users found. Please add a user.</p>
      ) : (
        <table>
          <thead>
            <tr>
             
              {userFormFields.map((field) => (
                <th key={field.name}>{field.label}</th>
              ))}
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
            
                {userFormFields.map((field) => (
                  <td key={field.name}>
                    {user[field.name] || "-"}
                  </td>
                ))}
                <td>
                  <button onClick={() => setEditingUser(user)}>
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(user.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default UserList;
