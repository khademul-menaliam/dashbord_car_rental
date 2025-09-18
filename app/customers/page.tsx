import { Card, CardContent, CardHeader } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Table, THead, TRow, TH, TD } from "../components/ui/Table";
import Image from "next/image";
import { Badge } from "../components/ui/Badge";

export default function CustomersPage() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold">Customers</h1>
        <Button variant="secondary">Export</Button>
      </div>
      <Card>
        <CardHeader>
          <span className="text-sm text-gray-600">All Customers</span>
        </CardHeader>
        <CardContent>
          <Table>
            <THead>
              <TRow>
                <TH>Customer</TH>
                <TH>Email</TH>
                <TH>Phone</TH>
                <TH>Bookings</TH>
                <TH>Feedback</TH>
                <TH className="text-right">Actions</TH>
              </TRow>
            </THead>
            <tbody>
              {[
                { name: "Jane Cooper", email: "jane@example.com", phone: "+1 555-0101", bookings: 14, feedback: "Great!", blocked: false },
                { name: "Wade Warren", email: "wade@example.com", phone: "+1 555-0102", bookings: 8, feedback: "Late once", blocked: false },
                { name: "Guy Hawkins", email: "guy@example.com", phone: "+1 555-0103", bookings: 2, feedback: "Charge dispute", blocked: true },
              ].map((c) => (
                <TRow key={c.email}>
                  <TD>
                    <div className="flex items-center gap-3">
                      <Image src="/avatar.png" alt="avatar" width={28} height={28} className="rounded-full border" />
                      <span>{c.name}</span>
                    </div>
                  </TD>
                  <TD>{c.email}</TD>
                  <TD>{c.phone}</TD>
                  <TD>{c.bookings}</TD>
                  <TD>
                    {c.blocked ? <Badge color="red">Blocked</Badge> : <span className="text-gray-700">{c.feedback}</span>}
                  </TD>
                  <TD className="text-right">
                    <Button variant="ghost" size="sm" className="mr-1">View</Button>
                    {c.blocked ? (
                      <Button variant="ghost" size="sm">Unblock</Button>
                    ) : (
                      <Button variant="ghost" size="sm">Block</Button>
                    )}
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


