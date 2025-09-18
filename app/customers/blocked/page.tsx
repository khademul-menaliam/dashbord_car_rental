import { Card, CardContent, CardHeader } from "../../components/ui/Card";
import { Table, THead, TRow, TH, TD } from "../../components/ui/Table";
import { Button } from "../../components/ui/Button";
import Image from "next/image";

export default function BlockedCustomersPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-lg font-semibold">Blocked Customers</h1>
      <Card>
        <CardHeader>
          <span className="text-sm text-gray-600">List</span>
        </CardHeader>
        <CardContent>
          <Table>
            <THead>
              <TRow>
                <TH>Customer</TH>
                <TH>Email</TH>
                <TH>Phone</TH>
                <TH className="text-right">Actions</TH>
              </TRow>
            </THead>
            <tbody>
              {[
                { name: "Guy Hawkins", email: "guy@example.com", phone: "+1 555-0103" },
                { name: "Esther Howard", email: "esther@example.com", phone: "+1 555-0104" },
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
                  <TD className="text-right">
                    <Button size="sm" variant="secondary">Unblock</Button>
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


