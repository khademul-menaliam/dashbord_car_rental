"use client";
import { Card, CardContent, CardHeader } from "../../components/ui/Card";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";
import { useRouter } from "next/navigation";

export default function AppSettingsPage() {
  const router = useRouter();
  return (
    <div className="space-y-4">
      <h1 className="text-lg font-semibold">App Settings</h1>
      <Card>
        <CardHeader>
          <span className="text-sm text-gray-600">Configuration</span>
        </CardHeader>
        <CardContent>
          <form className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-600 mb-1">Currency</label>
              <Input placeholder="USD" />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">Language</label>
              <Input placeholder="English" />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">Date Format</label>
              <Input placeholder="YYYY-MM-DD" />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">Theme</label>
              <select className="h-10 px-3 rounded-md border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-full">
                <option>Light</option>
                <option>Dark</option>
                <option>System</option>
              </select>
            </div>
            <div className="lg:col-span-2">
              <label className="block text-sm text-gray-600 mb-1">Notification Preferences</label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
                <label className="inline-flex items-center gap-2"><input type="checkbox" defaultChecked /> Email Alerts</label>
                <label className="inline-flex items-center gap-2"><input type="checkbox" /> SMS Alerts</label>
                <label className="inline-flex items-center gap-2"><input type="checkbox" defaultChecked /> Push Notifications</label>
              </div>
            </div>
            <div className="lg:col-span-2 flex items-center justify-end gap-2 pt-2">
              <Button type="button" variant="secondary" onClick={() => router.push("/settings")}>Cancel</Button>
              <Button type="submit">Save</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}


