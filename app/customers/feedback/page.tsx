import { Card, CardContent, CardHeader } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";

export default function CustomerFeedbackPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-lg font-semibold">Customer Feedback</h1>
      <Card>
        <CardHeader>
          <span className="text-sm text-gray-600">Reviews</span>
        </CardHeader>
        <CardContent>
          <ul className="space-y-4">
            {[
              { name: "Albert Flores", date: "2025-09-02", rating: 5, comment: "Excellent car condition." },
              { name: "Courtney Henry", date: "2025-09-05", rating: 3, comment: "Pickup location confusing." },
            ].map((r) => (
              <li key={r.name + r.date} className="border-b last:border-0 pb-4">
                <div className="flex items-center justify-between text-sm">
                  <div className="font-medium">{r.name}</div>
                  <div className="text-gray-500">{r.date}</div>
                </div>
                <div className="text-yellow-500">{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</div>
                <p className="text-sm text-gray-700 mt-1">{r.comment}</p>
                <div className="mt-2">
                  <Button size="sm" variant="ghost">Reply</Button>
                </div>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}


