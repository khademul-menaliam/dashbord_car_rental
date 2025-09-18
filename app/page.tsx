export default function Home() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      <div className="lg:col-span-3 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          <StatCard title="Total Cars" value="238" change="2.1%" trend="up" />
          <StatCard title="Active Bookings" value="64" change="-0.8%" trend="down" />
          <StatCard title="Revenue (MoM)" value="$48,920" change="5.4%" trend="up" />
          <StatCard title="Utilization" value="78%" change="1.2%" trend="up" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white border border-gray-200 rounded-2xl shadow-sm p-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-semibold">Bookings Trend</h2>
              <span className="text-xs text-gray-500">Last 7 days</span>
            </div>
            <div className="h-56 grid place-items-center text-gray-400">[Chart Placeholder]</div>
          </div>
          <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-4">
            <h2 className="font-semibold mb-3">Top Cars</h2>
            <ul className="space-y-2 text-sm">
              <li className="flex justify-between"><span>Tesla Model 3</span><span className="text-gray-500">92 bookings</span></li>
              <li className="flex justify-between"><span>BMW 3 Series</span><span className="text-gray-500">76 bookings</span></li>
              <li className="flex justify-between"><span>Toyota Corolla</span><span className="text-gray-500">68 bookings</span></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="lg:col-span-1 space-y-6">
        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-4">
          <h2 className="font-semibold mb-3">Recent Bookings</h2>
          <ul className="space-y-3 text-sm">
            <li className="flex justify-between"><span>Order #8421</span><span className="text-blue-600">Confirmed</span></li>
            <li className="flex justify-between"><span>Order #8418</span><span className="text-yellow-600">Pending</span></li>
            <li className="flex justify-between"><span>Order #8412</span><span className="text-red-600">Cancelled</span></li>
          </ul>
        </div>
        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-4">
          <h2 className="font-semibold mb-3">Maintenance</h2>
          <p className="text-sm text-gray-600">3 vehicles scheduled for service this week.</p>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, change, trend }: { title: string; value: string; change: string; trend: "up" | "down" }) {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm">
      <div className="text-sm text-gray-500">{title}</div>
      <div className="mt-2 flex items-end justify-between">
        <div className="text-2xl font-semibold text-gray-800">{value}</div>
        <div className={`text-xs px-2 py-1 rounded-md ${trend === "up" ? "text-green-700 bg-green-50" : "text-red-700 bg-red-50"}`}>
          {trend === "up" ? "▲" : "▼"} {change}
        </div>
      </div>
    </div>
  );
}
