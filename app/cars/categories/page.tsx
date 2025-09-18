import { Card, CardContent, CardHeader } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { Table, THead, TRow, TH, TD } from "../../components/ui/Table";

export default function CarCategoriesPage() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold">Car Categories</h1>
        <Button>+ Add Category</Button>
      </div>
      <Card>
        <CardHeader>
          <span className="text-sm text-gray-600">Categories</span>
        </CardHeader>
        <CardContent>
          <Table>
            <THead>
              <TRow>
                <TH>Name</TH>
                <TH>Description</TH>
                <TH className="text-right">Actions</TH>
              </TRow>
            </THead>
            <tbody>
              {[
                { name: "SUV", desc: "Spacious and comfortable" },
                { name: "Sedan", desc: "Comfortable city driving" },
                { name: "Electric", desc: "Eco-friendly EVs" },
              ].map((cat) => (
                <TRow key={cat.name}>
                  <TD>{cat.name}</TD>
                  <TD>{cat.desc}</TD>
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


