import { Card, CardContent, CardHeader } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { Table, THead, TRow, TH, TD } from "../../components/ui/Table";

export default function BookingReportsPage() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold">Booking Reports</h1>
        <div className="flex items-center gap-2">
          <Button variant="secondary">Export PDF</Button>
          <Button variant="secondary">Export Excel</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2">
          <CardHeader>
            <span className="text-sm text-gray-600">Daily/Weekly/Monthly Trends</span>
          </CardHeader>
          <CardContent>
            <div className="h-64 grid place-items-center text-gray-400">[Trends Chart Placeholder]</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <span className="text-sm text-gray-600">Popular Booking Times</span>
          </CardHeader>
          <CardContent>
            <div className="h-64 grid place-items-center text-gray-400">[Heatmap/Bar Placeholder]</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <span className="text-sm text-gray-600">Cancellation Rate</span>
        </CardHeader>
        <CardContent>
          <div className="h-64 grid place-items-center text-gray-400">[Cancellation Rate Chart Placeholder]</div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <span className="text-sm text-gray-600">Recent Bookings</span>
        </CardHeader>
        <CardContent>
          <Table>
            <THead>
              <TRow>
                <TH>ID</TH>
                <TH>Customer</TH>
                <TH>Car</TH>
                <TH>Status</TH>
              </TRow>
            </THead>
            <tbody>
              {[
                { id: "#8450", customer: "Cody Fisher", car: "Tesla Model 3", status: "Confirmed" },
                { id: "#8434", customer: "Brooklyn Simmons", car: "BMW 3 Series", status: "Cancelled" },
              ].map((r) => (
                <TRow key={r.id}>
                  <TD>{r.id}</TD>
                  <TD>{r.customer}</TD>
                  <TD>{r.car}</TD>
                  <TD>{r.status}</TD>
                </TRow>
              ))}
            </tbody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}


