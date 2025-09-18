import { Card, CardContent, CardHeader } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";

export default function RevenueReportsPage() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold">Revenue Reports</h1>
        <div className="flex items-center gap-2">
          <Input type="date" />
          <Input type="date" />
          <Button variant="secondary">Apply</Button>
          <Button variant="secondary">Export</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <span className="text-sm text-gray-600">Monthly Comparison</span>
          </CardHeader>
          <CardContent>
            <div className="h-64 grid place-items-center text-gray-400">[Bar Chart Placeholder]</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <span className="text-sm text-gray-600">Yearly Trend</span>
          </CardHeader>
          <CardContent>
            <div className="h-64 grid place-items-center text-gray-400">[Line Chart Placeholder]</div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


