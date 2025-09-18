import { Card, CardContent, CardHeader } from "../../components/ui/Card";
import { Table, THead, TRow, TH, TD } from "../../components/ui/Table";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";

export default function PendingPaymentsPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-lg font-semibold">Pending Payments</h1>
      <Card>
        <CardHeader>
          <span className="text-sm text-gray-600">Awaiting Payment</span>
        </CardHeader>
        <CardContent>
          <Table>
            <THead>
              <TRow>
                <TH>Booking ID</TH>
                <TH>Customer</TH>
                <TH>Amount</TH>
                <TH>Method</TH>
                <TH>Due Date</TH>
                <TH>Status</TH>
                <TH className="text-right">Actions</TH>
              </TRow>
            </THead>
            <tbody>
              {[
                { id: "#8422", customer: "Jane Cooper", amount: "$49.00", method: "Card", due: "2025-09-10" },
                { id: "#8423", customer: "Wade Warren", amount: "$79.00", method: "Bank", due: "2025-09-11" },
              ].map((p) => (
                <TRow key={p.id}>
                  <TD>{p.id}</TD>
                  <TD>{p.customer}</TD>
                  <TD>{p.amount}</TD>
                  <TD>{p.method}</TD>
                  <TD>{p.due}</TD>
                  <TD><Badge color="yellow">Pending</Badge></TD>
                  <TD className="text-right"><Button size="sm">Mark as Paid</Button></TD>
                </TRow>
              ))}
            </tbody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}


