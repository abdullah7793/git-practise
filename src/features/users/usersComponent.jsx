import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  fetchUsers,
  addUser,
  deleteUser,
  updateUser,
} from "../../redux/slices/usersSlice";

const UsersComponent = () => {
  const dispatch = useDispatch();
  const { list, status, error } = useSelector((state) => state.users);
  const [newUser, setNewUser] = useState({ name: "", email: "" });

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);





  // Handle adding new user
  const handleAdd = async () => {
if (!newUser.name.trim()) {
  alert("Please enter a name");
  return;
}
if (!newUser.email.trim()) {
  alert("Please enter an email");
  return;
}
   
// if (!newUser.email.includes("@")) {
//   alert("Please give a proper email including @");
//   return;
// }





try {
      await dispatch(addUser(newUser)).unwrap();
    
    
      setNewUser({ name: "", email: "" });
    } catch (err) {
      console.error("Add user failed:", err);
    }
  };

  // Handle updating user
  const handleUpdate = async (user) => {
    const updated = { ...user, name: user.name + " 🚀" };
    try {
      await dispatch(updateUser(updated)).unwrap();
    } catch (err) {
      console.error("Update failed:", err);
    }
  };

  // Handle deleting user
  const handleDelete = async (id) => {
    try {
      await dispatch(deleteUser(id)).unwrap();
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  // Render UI
  if (status === "loading")
    return <p className="p-4 text-gray-600">Loading users...</p>;
  if (error) return <p className="p-4 text-red-500">Error: {error}</p>;

  return (
    <div className="p-4 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4 text-center">User Management</h1>

      <div className="flex gap-2 mb-4">
        <input
          className="border p-2 flex-1 rounded"
          placeholder="Name"
          value={newUser.name}
          onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
        />
        <input
          className="border p-2 flex-1 rounded"
          placeholder="Email"
          value={newUser.email}
          onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
        />
        <button
          onClick={handleAdd}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Add
        </button>
      </div>

      <ul>
        {list.length === 0 ? (
          <li className="text-gray-500 text-center">No users found.</li>
        ) : (
          list.map((user) => (
            <li
              key={user.id}
              className="border p-3 my-2 rounded flex justify-between items-center"
            >
              <div>
                <p className="font-semibold">{user.name}</p>
                <p className="text-sm text-gray-600">{user.email}</p>
              </div>
              <div className="space-x-2">
                <button
                  onClick={() => handleUpdate(user)}
                  className="bg-yellow-400 px-3 py-1 rounded hover:bg-yellow-500"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(user.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                >
                  Delete
                </button>
              </div>
            </li>
          ))
        )}
      </ul>
    </div>
  );
};

export default UsersComponent;
