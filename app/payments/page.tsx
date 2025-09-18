import { Card, CardContent, CardHeader } from "../components/ui/Card";
import { Table, THead, TRow, TH, TD } from "../components/ui/Table";
import { Badge } from "../components/ui/Badge";

export default function PaymentsPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-lg font-semibold">Payments</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2">
          <CardHeader>
            <span className="text-sm text-gray-600">Payment History</span>
          </CardHeader>
          <CardContent>
            <Table>
              <THead>
                <TRow>
                  <TH>Amount</TH>
                  <TH>Method</TH>
                  <TH>Date</TH>
                  <TH>Status</TH>
                </TRow>
              </THead>
              <tbody>
                {[
                  { amount: "$129.00", method: "Card", date: "2025-09-06", status: "Paid" },
                  { amount: "$49.00", method: "Card", date: "2025-09-07", status: "Pending" },
                  { amount: "$79.00", method: "Bank", date: "2025-09-08", status: "Refunded" },
                ].map((p) => (
                  <TRow key={p.amount + p.date}>
                    <TD>{p.amount}</TD>
                    <TD>{p.method}</TD>
                    <TD>{p.date}</TD>
                    <TD>
                      {p.status === "Paid" && <Badge color="green">Paid</Badge>}
                      {p.status === "Pending" && <Badge color="yellow">Pending</Badge>}
                      {p.status === "Refunded" && <Badge color="red">Refunded</Badge>}
                    </TD>
                  </TRow>
                ))}
              </tbody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <span className="text-sm text-gray-600">Pending Payments</span>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm">
              <li className="flex justify-between">
                <span>#8422 - Jane Cooper</span>
                <span className="text-gray-600">$49.00</span>
              </li>
              <li className="flex justify-between">
                <span>#8423 - Wade Warren</span>
                <span className="text-gray-600">$79.00</span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <span className="text-sm text-gray-600">Revenue Analytics</span>
        </CardHeader>
        <CardContent>
          <div className="h-56 grid place-items-center text-gray-400">[Revenue Chart Placeholder]</div>
        </CardContent>
      </Card>
    </div>
  );
}


