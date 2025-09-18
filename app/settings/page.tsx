import { Card, CardContent, CardHeader } from "../components/ui/Card";
import { Input } from "../components/ui/Input";
import { Button } from "../components/ui/Button";

export default function SettingsPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-lg font-semibold">Settings</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <span className="text-sm text-gray-600">Profile</span>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div>
                <label className="block text-sm text-gray-600 mb-1">Name</label>
                <Input placeholder="Your name" />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Email</label>
                <Input placeholder="you@example.com" type="email" />
              </div>
              <Button className="mt-2">Save</Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <span className="text-sm text-gray-600">Application</span>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div>
                <label className="block text-sm text-gray-600 mb-1">Currency</label>
                <Input placeholder="USD" />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Timezone</label>
                <Input placeholder="UTC" />
              </div>
              <Button className="mt-2" variant="secondary">Update</Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <span className="text-sm text-gray-600">Users & Roles</span>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-600">Manage users, roles, and permissions here.</p>
        </CardContent>
      </Card>
    </div>
  );
}


