"use client";

import { useState } from "react";
import { Card, CardHeader, CardContent } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";

type User = {
  id: number;
  name: string;
  email: string;
  role: string;
  status: "Approved" | "Not Approved";
};

export default function AddUserPage() {
  const [users, setUsers] = useState<User[]>([]); // dummy state array
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Staff");
  const [status, setStatus] = useState<"Approved" | "Not Approved">("Not Approved");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const resetForm = () => {
    setName("");
    setEmail("");
    setPassword("");
    setRole("Staff");
    setStatus("Not Approved");
    setError("");
    setSuccess("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    // Validation
    if (!name || !email || !password || !role || !status) {
      setError("All fields are required.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    // Add new user to state
    const newUser: User = {
      id: users.length + 1,
      name,
      email,
      role,
      status,
    };
    setUsers((prev) => [...prev, newUser]);
    setSuccess("User added successfully!");
    resetForm();
  };

  return (
    <div className="space-y-4">
      <h1 className="text-lg font-semibold">Add New User</h1>

      <Card>
        <CardHeader>
          <span className="text-sm text-gray-600">User Information</span>
        </CardHeader>
        <CardContent>
          {error && <p className="text-red-600 mb-2">{error}</p>}
          {success && <p className="text-green-600 mb-2">{success}</p>}

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="flex flex-col">
              <label className="mb-1 font-medium">Name</label>
              <input
                type="text"
                className="border rounded px-3 py-2 focus:outline-none focus:ring focus:border-blue-300"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="flex flex-col">
              <label className="mb-1 font-medium">Email</label>
              <input
                type="email"
                className="border rounded px-3 py-2 focus:outline-none focus:ring focus:border-blue-300"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="flex flex-col">
              <label className="mb-1 font-medium">Password</label>
              <input
                type="password"
                className="border rounded px-3 py-2 focus:outline-none focus:ring focus:border-blue-300"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="flex flex-col">
              <label className="mb-1 font-medium">Role</label>
              <select
                className="border rounded px-3 py-2 focus:outline-none focus:ring focus:border-blue-300"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                <option value="Admin">Admin</option>
                <option value="Manager">Manager</option>
                <option value="Staff">Staff</option>
              </select>
            </div>

            <div className="flex flex-col">
              <label className="mb-1 font-medium">Status</label>
              <select
                className="border rounded px-3 py-2 focus:outline-none focus:ring focus:border-blue-300"
                value={status}
                onChange={(e) =>
                  setStatus(e.target.value as "Approved" | "Not Approved")
                }
              >
                <option value="Approved">Approved</option>
                <option value="Not Approved">Not Approved</option>
              </select>
            </div>

            <div className="flex space-x-2">
              <Button type="submit">Add User</Button>
              <Button type="button" variant="outline" onClick={resetForm}>
                Cancel
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Optional: show list of added users */}
      {users.length > 0 && (
        <Card>
          <CardHeader>
            <span className="text-sm text-gray-600">Added Users</span>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {users.map((user) => (
                <li key={user.id} className="p-2 border rounded flex justify-between">
                  <span>
                    {user.name} ({user.email}) - {user.role} - {user.status}
                  </span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
