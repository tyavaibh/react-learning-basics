import { useState } from "react";
import UserForm from "../../components/UserForm/UserForm";

const Users = () => {
  const initialUsers = [
    { id: 1, userName: "Aman", email: "aman@test.com", mobile: "9999999999" },
    { id: 2, userName: "Riya", email: "riya@test.com", mobile: "8888888888" },
  ];

  const [users, setUsers] = useState(initialUsers);
  const [editUser, setEditUser] = useState(null);

  const handleDelete = (id) => {
    let del = users.filter((user) => user.id !== id);
    setUsers([...del]);
  };

  const handleEdit = (id) => {
    let user = users.find((user) => user.id === id);
    setEditUser(user);
  };

  return (
    <div>
      <h1>Users Page</h1>
      <div>
        {users.map((user) => {
          return (
            <div key={user.id}>
              <p>{user.userName}</p>
              <p>{user.email}</p>
              <p>{user.mobile}</p>
              <button onClick={() => handleDelete(user.id)}>Delete</button>
              <button onClick={() => handleEdit(user.id)}>Edit</button>
            </div>
          );
        })}
      </div>
      <UserForm
        setUsers={setUsers}
        editUser={editUser}
        setEditUser={setEditUser}
      />
    </div>
  );
};

export default Users;
