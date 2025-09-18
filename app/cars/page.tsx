import { Card, CardContent, CardHeader } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Table, THead, TRow, TH, TD } from "../components/ui/Table";
import { Badge } from "../components/ui/Badge";

export default function CarsPage() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold">Cars</h1>
        <Button>+ Add Car</Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-600">All Cars</span>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <THead>
              <TRow>
                <TH>Name</TH>
                <TH>Model</TH>
                <TH>Type</TH>
                <TH>Status</TH>
                <TH className="text-right">Rent Price</TH>
                <TH className="text-right">Actions</TH>
              </TRow>
            </THead>
            <tbody>
              {[
                { name: "Tesla", model: "Model 3", type: "EV", status: "Available", price: "$89/day" },
                { name: "BMW", model: "3 Series", type: "Sedan", status: "Booked", price: "$79/day" },
                { name: "Toyota", model: "Corolla", type: "Compact", status: "Maintenance", price: "$49/day" },
              ].map((c) => (
                <TRow key={c.name + c.model}>
                  <TD>{c.name}</TD>
                  <TD>{c.model}</TD>
                  <TD>{c.type}</TD>
                  <TD>
                    {c.status === "Available" && <Badge color="green">Available</Badge>}
                    {c.status === "Booked" && <Badge color="blue">Booked</Badge>}
                    {c.status === "Maintenance" && <Badge color="yellow">Maintenance</Badge>}
                  </TD>
                  <TD className="text-right">{c.price}</TD>
                  <TD className="text-right">
                    <Button variant="ghost" size="sm" className="mr-1">Edit</Button>
                    <Button variant="ghost" size="sm">Delete</Button>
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


