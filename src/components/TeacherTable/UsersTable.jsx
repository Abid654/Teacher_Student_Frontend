
import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import Style from "./UsersTable.module.css";

function UsersTable() {
  const [users, setUsers] = useState([]);
  const [editUser, setEditUser] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  // Fetch all users
  // const fetchUsers = async () => {
  //   try {
  //     const res = await axios.get("http://localhost:5000/users/get");
  //     setUsers(res.data);
  //   } catch (err) {
  //     toast.error("Failed to fetch users");
  //   }
  // };

  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/teacher/get");
      
      // console.log("API Response:", res.data);

      const data = Array.isArray(res.data) ? res.data : res.data.users;
      setUsers(data || []);
    } catch (err) {
      toast.error("Failed to fetch users");
    }
  };

  const location = useLocation();

  useEffect(() => {
    fetchUsers();
  }, [location.state?.refresh]);

  // Delete
  // const handleDelete = async (email) => {
  //   try {
  //     await axios.delete(`http://localhost:5000/users/delete/${email}`);
  //     toast.success("User deleted!");
  //     fetchUsers();
  //   } catch (err) {
  //     toast.error("Failed to delete user");
  //   }
  // };
const handleDelete = async (email) => {
  try {
    await axios.delete(`http://localhost:5000/teacher/delete/${email}`);
    toast.success("User deleted!");

    if (editUser && editUser.email === email) {
      setEditUser(null);
      setFormData({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
      });
    }

    fetchUsers();
  } catch (err) {
    toast.error("Failed to delete user");
  }
};


  // Edit
  const handleEdit = (user) => {
    setEditUser(user);
    setFormData({ ...user });
  };

  // Update
  const handleUpdate = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      return toast.error("Passwords do not match!");
    }

    try {
      await axios.put("http://localhost:5000/teacher/update", formData);
      toast.success("User updated!");
      setEditUser(null);
      fetchUsers();
    } catch (err) {
      toast.error("Update failed!");
    }
  };

  return (
    <div className={Style.tableContainer}>
      <h2>All Teachers</h2>

      {editUser && (
        <form onSubmit={handleUpdate} style={{ marginBottom: "20px" }}>
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            readOnly
            style={{ backgroundColor: "#f0f0f0", cursor: "not-allowed" }}
          />
          <input
            type="text"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })
            }
          />
          <input
            type="text"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={(e) =>
              setFormData({ ...formData, confirmPassword: e.target.value })
            }
          />
          <button type="submit" className={Style.editBtn}>
            Update
          </button>
          <button
            type="button"
            className={Style.deleteBtn}
            onClick={() => setEditUser(null)}
          >
            Cancel
          </button>
        </form>
      )}

      <table className={Style.userTable}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Password</th>
            <th>Confirm Password</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.length === 0 ? (
            <tr>
              <td colSpan="5">No users found</td>
            </tr>
          ) : (
            users.map((user, idx) => (
              <tr key={idx}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td></td>
                <td></td>
                {/* <td>{user.password}</td>
                <td>{user.confirmPassword}</td> */}
                <td>
                  <button
                    className={Style.editBtn}
                    onClick={() => handleEdit(user)}
                  >
                    Edit
                  </button>
                  <button
                    className={Style.deleteBtn}
                    onClick={() => handleDelete(user.email)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default UsersTable;
