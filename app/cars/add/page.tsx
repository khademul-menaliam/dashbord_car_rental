"use client";
import { Card, CardContent, CardHeader } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddCarPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    model: "",
    year: "",
    type: "Sedan",
    fuel: "Petrol",
    price: "",
    status: "Available",
    images: [] as File[],
  });

  const update = (key: string, value: string | FileList | null) => {
    if (key === "images" && value && value instanceof FileList) {
      setForm((f) => ({ ...f, images: Array.from(value) }));
      return;
    }
    setForm((f) => ({ ...f, [key]: value as string }));
  };

  const onCancel = () => router.push("/cars");
  const onSave = (e: React.FormEvent) => {
    e.preventDefault();
    // Placeholder submit logic
    router.push("/cars");
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold">Add Car</h1>
      </div>
      <Card>
        <CardHeader>
          <span className="text-sm text-gray-600">Car Details</span>
        </CardHeader>
        <CardContent>
          <form onSubmit={onSave} className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-600 mb-1">Car Name</label>
              <Input value={form.name} onChange={(e) => update("name", e.target.value)} placeholder="e.g. Tesla" />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">Model</label>
              <Input value={form.model} onChange={(e) => update("model", e.target.value)} placeholder="e.g. Model 3" />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">Year</label>
              <Input value={form.year} onChange={(e) => update("year", e.target.value)} placeholder="e.g. 2024" />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">Type</label>
              <select value={form.type} onChange={(e) => update("type", e.target.value)} className="h-10 px-3 rounded-md border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-full">
                {['Sedan','SUV','Hatchback','Coupe','Convertible','Pickup','Van','Wagon','EV'].map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">Fuel Type</label>
              <select value={form.fuel} onChange={(e) => update("fuel", e.target.value)} className="h-10 px-3 rounded-md border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-full">
                {['Petrol','Diesel','Electric','Hybrid'].map((f) => (
                  <option key={f} value={f}>{f}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">Rent Price (per day)</label>
              <Input value={form.price} onChange={(e) => update("price", e.target.value)} placeholder="e.g. 79" />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">Status</label>
              <select value={form.status} onChange={(e) => update("status", e.target.value)} className="h-10 px-3 rounded-md border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-full">
                {['Available','Booked','Maintenance'].map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div className="lg:col-span-2">
              <label className="block text-sm text-gray-600 mb-1">Upload Car Images</label>
              <input type="file" accept="image/*" multiple onChange={(e) => update("images", e.target.files)} className="block w-full text-sm text-gray-700" />
              {form.images.length > 0 && (
                <div className="mt-2 text-xs text-gray-600">{form.images.length} file(s) selected</div>
              )}
            </div>
            <div className="lg:col-span-2 flex items-center justify-end gap-2 pt-2">
              <Button type="button" variant="secondary" onClick={onCancel}>Cancel</Button>
              <Button type="submit">Save</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}


