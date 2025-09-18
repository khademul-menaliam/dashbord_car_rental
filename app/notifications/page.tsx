import { Card, CardContent, CardHeader } from "../components/ui/Card";

export default function NotificationsPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-lg font-semibold">Notifications</h1>
      <Card>
        <CardHeader>
          <span className="text-sm text-gray-600">Alerts</span>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2"><span>🔔</span> New booking received #8425</li>
            <li className="flex items-center gap-2"><span>💳</span> Payment reminder for #8419</li>
            <li className="flex items-center gap-2"><span>🛠️</span> Maintenance due for BMW 3 Series</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}


