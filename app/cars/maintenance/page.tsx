import { Card, CardContent, CardHeader } from "../../components/ui/Card";
import { Table, THead, TRow, TH, TD } from "../../components/ui/Table";
import { Badge } from "../../components/ui/Badge";

export default function MaintenancePage() {
  return (
    <div className="space-y-4">
      <h1 className="text-lg font-semibold">Maintenance</h1>
      <Card>
        <CardHeader>
          <span className="text-sm text-gray-600">Upcoming Services</span>
        </CardHeader>
        <CardContent>
          <Table>
            <THead>
              <TRow>
                <TH>Car</TH>
                <TH>Type</TH>
                <TH>Date</TH>
                <TH>Status</TH>
              </TRow>
            </THead>
            <tbody>
              {[
                { car: "Toyota Corolla", type: "Oil Change", date: "2025-09-12", status: "Scheduled" },
                { car: "BMW 3 Series", type: "Brake Check", date: "2025-09-14", status: "In Progress" },
                { car: "Tesla Model 3", type: "Tire Rotation", date: "2025-09-16", status: "Pending" },
              ].map((m) => (
                <TRow key={m.car + m.date}>
                  <TD>{m.car}</TD>
                  <TD>{m.type}</TD>
                  <TD>{m.date}</TD>
                  <TD>
                    {m.status === "Scheduled" && <Badge color="blue">Scheduled</Badge>}
                    {m.status === "In Progress" && <Badge color="yellow">In Progress</Badge>}
                    {m.status === "Pending" && <Badge color="gray">Pending</Badge>}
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


