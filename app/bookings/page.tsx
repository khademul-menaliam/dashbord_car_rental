import { Card, CardContent, CardHeader } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Table, THead, TRow, TH, TD } from "../components/ui/Table";
import { Badge } from "../components/ui/Badge";
import { Input } from "../components/ui/Input";

export default function BookingsPage() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold">Bookings</h1>
        <div className="flex items-center gap-2">
          <Input placeholder="Search bookings" className="w-48" />
          <Button variant="secondary">Filters</Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <span className="text-sm text-gray-600">All Bookings</span>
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
                { id: "#8421", customer: "Jane Cooper", car: "Tesla Model 3", duration: "3 days", price: "$267", status: "Confirmed" },
                { id: "#8418", customer: "Wade Warren", car: "BMW 3 Series", duration: "2 days", price: "$158", status: "Pending" },
                { id: "#8412", customer: "Guy Hawkins", car: "Toyota Corolla", duration: "1 day", price: "$49", status: "Cancelled" },
              ].map((b) => (
                <TRow key={b.id}>
                  <TD>{b.id}</TD>
                  <TD>{b.customer}</TD>
                  <TD>{b.car}</TD>
                  <TD>{b.duration}</TD>
                  <TD className="text-right">{b.price}</TD>
                  <TD>
                    {b.status === "Confirmed" && <Badge color="green">Confirmed</Badge>}
                    {b.status === "Pending" && <Badge color="yellow">Pending</Badge>}
                    {b.status === "Cancelled" && <Badge color="red">Cancelled</Badge>}
                  </TD>
                  <TD className="text-right">
                    <Button variant="ghost" size="sm" className="mr-1">View</Button>
                    <Button variant="ghost" size="sm">Cancel</Button>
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


