import { Card, CardContent, CardHeader } from "../../components/ui/Card";
import Image from "next/image";

export default function PopularCarsPage() {
  const cars = [
    { img: "/car1.png", name: "Tesla Model 3", category: "EV", rentals: 92, revenue: "$8,240" },
    { img: "/car2.png", name: "BMW 3 Series", category: "Sedan", rentals: 76, revenue: "$6,480" },
    { img: "/car3.png", name: "Toyota Corolla", category: "Compact", rentals: 68, revenue: "$3,332" },
  ];
  return (
    <div className="space-y-4">
      <h1 className="text-lg font-semibold">Popular Cars</h1>
      <Card>
        <CardHeader>
          <span className="text-sm text-gray-600">Top Rentals</span>
        </CardHeader>
        <CardContent>
          <ul className="divide-y divide-gray-100">
            {cars.map((c) => (
              <li key={c.name} className="py-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Image src={c.img} alt={c.name} width={56} height={36} className="rounded-lg border" />
                  <div>
                    <div className="font-medium">{c.name}</div>
                    <div className="text-xs text-gray-500">{c.category}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-700">{c.rentals} rentals</div>
                  <div className="text-xs text-gray-500">Revenue {c.revenue}</div>
                </div>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}


