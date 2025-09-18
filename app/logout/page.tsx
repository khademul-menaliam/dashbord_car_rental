import { Card, CardContent, CardHeader } from "../components/ui/Card";
import { Button } from "../components/ui/Button";

export default function LogoutPage() {
  return (
    <div className="max-w-md">
      <Card>
        <CardHeader>
          <span className="text-sm text-gray-700 font-medium">Logout</span>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-700 mb-4">Are you sure you want to logout?</p>
          <div className="flex items-center justify-end gap-2">
            <Button variant="secondary">Cancel</Button>
            <Button>Logout</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}


