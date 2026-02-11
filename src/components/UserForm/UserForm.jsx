import { useState, useEffect } from "react";

const UserForm = ({ setUsers, editUser, setEditUser }) => {
    
  const [formData, setFormData] = useState({
    userName: "",
    mobile: "",
    email: "",
  });

  const handleChange = (e, fieldName) => {
    setFormData((prev) => {
      return { ...prev, [fieldName]: e.target.value };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editUser) {
      setUsers((prev) =>
        prev.map((user) => {
          return user.id === editUser.id ? { ...user, ...formData } : user;
        }),
      );
      setEditUser(null);
      setFormData({
        userName: "",
        mobile: "",
        email: "",
      });
    } else {
      const newUser = {
        id: Date.now(),
        ...formData,
      };
      setUsers((prev) => [...prev, newUser]);
      setFormData({
        userName: "",
        mobile: "",
        email: "",
      });
    }
  };

  useEffect(() => {
    editUser && setFormData(editUser);
  }, [editUser]);

  return (
    <form action="" onSubmit={handleSubmit}>
      <input
        value={formData.userName}
        placeholder="userName"
        onChange={(e) => handleChange(e, "userName")}
      />
      <input
        value={formData.mobile}
        placeholder="Mobile"
        onChange={(e) => handleChange(e, "mobile")}
      />
      <input
        value={formData.email}
        placeholder="Email"
        onChange={(e) => handleChange(e, "email")}
      />
      <button type="submit">{editUser ? "Update User" : "Add User"}</button>
    </form>
  );
};

export default UserForm;
