import { Card, CardContent, CardHeader } from "../../components/ui/Card";
import { Table, THead, TRow, TH, TD } from "../../components/ui/Table";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";

export default function PendingBookingsPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-lg font-semibold">Pending Bookings</h1>
      <Card>
        <CardHeader>
          <span className="text-sm text-gray-600">Awaiting Approval</span>
        </CardHeader>
        <CardContent>
          <Table>
            <THead>
              <TRow>
                <TH>ID</TH>
                <TH>Customer</TH>
                <TH>Car</TH>
                <TH>Duration</TH>
                <TH className="text-right">Price</TH>
                <TH>Status</TH>
                <TH className="text-right">Actions</TH>
              </TRow>
            </THead>
            <tbody>
              {[
                { id: "#8510", customer: "Devon Lane", car: "Tesla Model 3", duration: "2 days", price: "$158" },
                { id: "#8509", customer: "Theresa Webb", car: "BMW 3 Series", duration: "3 days", price: "$237" },
              ].map((b) => (
                <TRow key={b.id}>
                  <TD>{b.id}</TD>
                  <TD>{b.customer}</TD>
                  <TD>{b.car}</TD>
                  <TD>{b.duration}</TD>
                  <TD className="text-right">{b.price}</TD>
                  <TD><Badge color="yellow">Pending</Badge></TD>
                  <TD className="text-right">
                    <Button size="sm" className="mr-1">Approve</Button>
                    <Button size="sm" variant="secondary">Cancel</Button>
                  </TD>
                </TRow>
              ))}
            </tbody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}


