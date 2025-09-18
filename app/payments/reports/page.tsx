import { Card, CardContent, CardHeader } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { Table, THead, TRow, TH, TD } from "../../components/ui/Table";

export default function PaymentReportsPage() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold">Payment Reports</h1>
        <div className="flex items-center gap-2">
          <Button variant="secondary">Export PDF</Button>
          <Button variant="secondary">Export Excel</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2">
          <CardHeader>
            <span className="text-sm text-gray-600">Total Revenue</span>
          </CardHeader>
          <CardContent>
            <div className="h-64 grid place-items-center text-gray-400">[Revenue Line Chart Placeholder]</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <span className="text-sm text-gray-600">Completed vs Pending</span>
          </CardHeader>
          <CardContent>
            <div className="h-64 grid place-items-center text-gray-400">[Pie/Bar Chart Placeholder]</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <span className="text-sm text-gray-600">Payment History</span>
        </CardHeader>
        <CardContent>
          <Table>
            <THead>
              <TRow>
                <TH>Date</TH>
                <TH>Booking</TH>
                <TH>Amount</TH>
                <TH>Method</TH>
                <TH>Status</TH>
              </TRow>
            </THead>
            <tbody>
              {[
                { date: "2025-09-07", booking: "#8420", amount: "$129.00", method: "Card", status: "Paid" },
                { date: "2025-09-08", booking: "#8421", amount: "$49.00", method: "Card", status: "Pending" },
              ].map((r) => (
                <TRow key={r.booking}>
                  <TD>{r.date}</TD>
                  <TD>{r.booking}</TD>
                  <TD>{r.amount}</TD>
                  <TD>{r.method}</TD>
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


