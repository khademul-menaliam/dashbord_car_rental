import { Card, CardContent, CardHeader } from "../../components/ui/Card";
import { Table, THead, TRow, TH, TD } from "../../components/ui/Table";
import { Badge } from "../../components/ui/Badge";

export default function CancelledBookingsPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-lg font-semibold">Cancelled Bookings</h1>
      <Card>
        <CardHeader>
          <span className="text-sm text-gray-600">Cancellations</span>
        </CardHeader>
        <CardContent>
          <Table>
            <THead>
              <TRow>
                <TH>ID</TH>
                <TH>Customer</TH>
                <TH>Car</TH>
                <TH>Reason</TH>
                <TH>Refund</TH>
                <TH>Status</TH>
              </TRow>
            </THead>
            <tbody>
              {[
                { id: "#8435", customer: "Eleanor Pena", car: "Toyota Corolla", reason: "Schedule conflict", refund: "Processed" },
                { id: "#8434", customer: "Brooklyn Simmons", car: "BMW 3 Series", reason: "Price", refund: "Pending" },
              ].map((b) => (
                <TRow key={b.id}>
                  <TD>{b.id}</TD>
                  <TD>{b.customer}</TD>
                  <TD>{b.car}</TD>
                  <TD>{b.reason}</TD>
                  <TD>
                    {b.refund === "Processed" ? <Badge color="green">Processed</Badge> : <Badge color="yellow">Pending</Badge>}
                  </TD>
                  <TD><Badge color="red">Cancelled</Badge></TD>
                </TRow>
              ))}
            </tbody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}


