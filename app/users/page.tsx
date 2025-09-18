"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader } from "../components/ui/Card";
import { Button } from "../components/ui/Button";

// Sub-pages
const userSubPages = [
  { key: "add-user", label: "Add User" },
  { key: "blocked-users", label: "Blocked Users" },
];

type User = {
  id: number;
  name: string;
  email: string;
  role: string;
  status: "Approved" | "Not Approved" | "Blocked";
};

// Dummy data
const initialUsers: User[] = [
  { id: 1, name: "John Doe", email: "john@example.com", role: "Admin", status: "Approved" },
  { id: 2, name: "Jane Smith", email: "jane@example.com", role: "Manager", status: "Not Approved" },
  { id: 3, name: "Bob Johnson", email: "bob@example.com", role: "Staff", status: "Approved" },
  { id: 4, name: "Alice Brown", email: "alice@example.com", role: "Staff", status: "Not Approved" },
];

export default function UsersPage() {
  const [activeSubPage, setActiveSubPage] = useState<string>("add-user");
  const [users, setUsers] = useState<User[]>(initialUsers);

  const approveUser = (id: number) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, status: "Approved" } : u))
    );
  };

  const revokeUser = (id: number) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, status: "Not Approved" } : u))
    );
  };

  const blockUser = (id: number) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, status: "Blocked" } : u))
    );
  };

  const notApprovedUsers = users.filter((u) => u.status === "Not Approved");

  return (
    <div className="space-y-4">
      <h1 className="text-lg font-semibold">User Management</h1>

      {/* Subpage Navigation */}
      <Card>
        <CardHeader>
          <span className="text-sm text-gray-600">Manage Users</span>
        </CardHeader>
        <CardContent className="flex space-x-4 flex-wrap">
          {userSubPages.map((sub) => (
            <Button
              key={sub.key}
              variant={activeSubPage === sub.key ? "default" : "outline"}
              onClick={() => setActiveSubPage(sub.key)}
            >
              {sub.label}
            </Button>
          ))}
        </CardContent>

        {/* Pending Approval Requests */}
        <CardContent className="mt-4">
          <h2 className="font-medium mb-2">Pending Approval Requests</h2>
          {notApprovedUsers.length === 0 ? (
            <p>No pending requests.</p>
          ) : (
            <ul className="space-y-2 mb-4">
              {notApprovedUsers.map((user) => (
                <li
                  key={user.id}
                  className="flex justify-between items-center p-2 border rounded"
                >
                  <span>
                    {user.name} ({user.email})
                  </span>
                  <div className="flex space-x-2">
                    <Button size="sm" onClick={() => approveUser(user.id)}>
                      Approve
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => blockUser(user.id)}
                    >
                      Block
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {/* All Users Table */}
          <h2 className="font-medium mb-2">All Users</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full table-auto border border-gray-200">
              <thead className="bg-gray-100">
                <tr className="text-center">
                  <th className="px-4 py-2 border">ID</th>
                  <th className="px-4 py-2 border">Name</th>
                  <th className="px-4 py-2 border">Email</th>
                  <th className="px-4 py-2 border">Role</th>
                  <th className="px-4 py-2 border">Status</th>
                  <th className="px-4 py-2 border">Action</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id} className="text-center">
                    <td className="px-4 py-2 border">{user.id}</td>
                    <td className="px-4 py-2 border">{user.name}</td>
                    <td className="px-4 py-2 border">{user.email}</td>
                    <td className="px-4 py-2 border">{user.role}</td>
                    <td
                      className={`px-4 py-2 border font-medium ${
                        user.status === "Approved"
                          ? "text-green-600"
                          : user.status === "Not Approved"
                          ? "text-red-600"
                          : "text-gray-600"
                      }`}
                    >
                      {user.status}
                    </td>
                    <td className="px-4 py-2 border space-x-2">
                      {user.status === "Approved" ? (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => revokeUser(user.id)}
                        >
                          Revoke
                        </Button>
                      ) : user.status === "Not Approved" ? (
                        <div className="flex space-x-2 justify-center">
                          <Button size="sm" onClick={() => approveUser(user.id)}>
                            Approve
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => blockUser(user.id)}
                          >
                            Block
                          </Button>
                        </div>
                      ) : (
                        <span>Blocked</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Add User Page */}
      {activeSubPage === "add-user" && (
        <Card>
          <CardHeader>
            <span className="text-sm text-gray-600">Add New User</span>
          </CardHeader>
          <CardContent>
            <p>Form to add a new user will go here...</p>
          </CardContent>
        </Card>
      )}

      {/* Blocked Users Page */}
      {activeSubPage === "blocked-users" && (
        <Card>
          <CardHeader>
            <span className="text-sm text-gray-600">Blocked Users</span>
          </CardHeader>
          <CardContent>
            <p>List of blocked users will go here...</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
