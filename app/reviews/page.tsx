import { Card, CardContent, CardHeader } from "../components/ui/Card";
import { Button } from "../components/ui/Button";

export default function ReviewsPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-lg font-semibold">Reviews</h1>
      <Card>
        <CardHeader>
          <span className="text-sm text-gray-600">Customer Feedback</span>
        </CardHeader>
        <CardContent>
          <ul className="space-y-4">
            {[
              { name: "Jane Cooper", rating: 5, comment: "Great service and clean car!" },
              { name: "Wade Warren", rating: 4, comment: "Smooth process, will rent again." },
            ].map((r) => (
              <li key={r.name} className="border-b last:border-0 pb-4">
                <div className="flex items-center justify-between">
                  <div className="font-medium">{r.name}</div>
                  <div className="text-yellow-500">{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</div>
                </div>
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


