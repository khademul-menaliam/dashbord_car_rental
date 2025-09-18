import { Card, CardContent, CardHeader } from "../../components/ui/Card";
import { Table, THead, TRow, TH, TD } from "../../components/ui/Table";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";

export default function ConfirmedBookingsPage() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold">Confirmed Bookings</h1>
        <div className="flex items-center gap-2">
          <Input placeholder="Search" className="w-48" />
          <Button variant="secondary">Filters</Button>
        </div>
      </div>
      <Card>
        <CardHeader>
          <span className="text-sm text-gray-600">All Confirmed</span>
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
                { id: "#8450", customer: "Cody Fisher", car: "Tesla Model 3", duration: "2 days", price: "$158" },
                { id: "#8449", customer: "Savannah Nguyen", car: "BMW 3 Series", duration: "5 days", price: "$395" },
              ].map((b) => (
                <TRow key={b.id}>
                  <TD>{b.id}</TD>
                  <TD>{b.customer}</TD>
                  <TD>{b.car}</TD>
                  <TD>{b.duration}</TD>
                  <TD className="text-right">{b.price}</TD>
                  <TD><Badge color="green">Confirmed</Badge></TD>
                  <TD className="text-right">
                    <Button size="sm" variant="ghost">Details</Button>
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


