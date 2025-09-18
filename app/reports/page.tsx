import { Card, CardContent, CardHeader } from "../components/ui/Card";
import { Button } from "../components/ui/Button";

export default function ReportsPage() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold">Reports & Analytics</h1>
        <div className="flex items-center gap-2">
          <Button variant="secondary">Export PDF</Button>
          <Button variant="secondary">Export Excel</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2">
          <CardHeader>
            <span className="text-sm text-gray-600">Booking Trends</span>
          </CardHeader>
          <CardContent>
            <div className="h-64 grid place-items-center text-gray-400">[Bookings Chart Placeholder]</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <span className="text-sm text-gray-600">Popular Cars</span>
          </CardHeader>
          <CardContent>
            <div className="h-64 grid place-items-center text-gray-400">[Popular Cars Chart Placeholder]</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <span className="text-sm text-gray-600">Revenue Analysis</span>
        </CardHeader>
        <CardContent>
          <div className="h-64 grid place-items-center text-gray-400">[Revenue Analysis Chart Placeholder]</div>
        </CardContent>
      </Card>
    </div>
  );
}


