import { Card, CardContent, CardHeader } from "../../components/ui/Card";
import { Table, THead, TRow, TH, TD } from "../../components/ui/Table";
import { Button } from "../../components/ui/Button";

export default function UsersManagementPage() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold">User Management</h1>
        <Button>+ Add New User</Button>
      </div>
      <Card>
        <CardHeader>
          <span className="text-sm text-gray-600">Admins & Managers</span>
        </CardHeader>
        <CardContent>
          <Table>
            <THead>
              <TRow>
                <TH>Name</TH>
                <TH>Email</TH>
                <TH>Role</TH>
                <TH className="text-right">Actions</TH>
              </TRow>
            </THead>
            <tbody>
              {[
                { name: "Admin One", email: "admin1@example.com", role: "Admin" },
                { name: "Manager Two", email: "manager2@example.com", role: "Manager" },
              ].map((u) => (
                <TRow key={u.email}>
                  <TD>{u.name}</TD>
                  <TD>{u.email}</TD>
                  <TD>{u.role}</TD>
                  <TD className="text-right">
                    <Button size="sm" variant="ghost" className="mr-1">Edit</Button>
                    <Button size="sm" variant="ghost">Delete</Button>
                  </TD>
                </TRow>
              ))}
            </tbody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}


