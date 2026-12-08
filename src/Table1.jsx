
import { useState } from "react";

function Table1() {
    const [users, setUsers] = useState([]);
    const [name, setName] = useState("");
    const [username, setUsername] = useState("");
    const [editId, setEditId] = useState(null);
    const handleAdd = () => {
        if (!name || !username) {
            alert("Enter all details");
            return;
        }

        if (editId !== null) {
            setUsers(users.map((user) =>
                user.id === editId
                    ? { ...user, name, username }
                    : user
            ));
            setEditId(null);
        } else {
            setUsers([...users, {
                id: Date.now(),
                name,
                username
            }]);
        }

        setName("");
        setUsername("");
    };

    const handleEdit = (user) => {
        setName(user.name);
        setUsername(user.username);
        setEditId(user.id);
    };

    const handleDelete = (id) => {
        setUsers(users.filter((user) => user.id !== id));
    };

    return (
        <div className="container">
            <h1>CRUD Operations</h1>

            <input
                type="text"
                placeholder="Enter Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <input
                type="text"
                placeholder="Enter Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
            />
            <button onClick={handleAdd}>
                {editId !== null ? "Update" : "Add"}
            </button>
            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Username</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((user) => (
                        <tr key={user.id}>
                            <td>{user.name}</td>
                            <td>{user.username}</td>
                            <td>
                                <button onClick={() => handleEdit(user)}>
                                    Edit
                                </button>
                                <button onClick={() => handleDelete(user.id)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Table1;
