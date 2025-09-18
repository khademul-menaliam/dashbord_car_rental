"use client";
import { Card, CardContent, CardHeader } from "../../components/ui/Card";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function ProfileSettingsPage() {
  const router = useRouter();
  const [fileName, setFileName] = useState<string>("");

  return (
    <div className="space-y-4">
      <h1 className="text-lg font-semibold">Profile Settings</h1>
      <Card>
        <CardHeader>
          <span className="text-sm text-gray-600">Update Profile</span>
        </CardHeader>
        <CardContent>
          <form className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-600 mb-1">Name</label>
              <Input placeholder="Your name" />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">Email</label>
              <Input type="email" placeholder="you@example.com" />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">Phone</label>
              <Input placeholder="+1 555-0100" />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">Password</label>
              <Input type="password" placeholder="••••••••" />
            </div>
            <div className="lg:col-span-2">
              <label className="block text-sm text-gray-600 mb-1">Profile Picture</label>
              <div className="flex items-center gap-3">
                <Image src="/avatar.png" alt="avatar" width={48} height={48} className="rounded-full border" />
                <input type="file" accept="image/*" onChange={(e) => setFileName(e.target.files?.[0]?.name || "")} className="text-sm" />
                {fileName && <span className="text-xs text-gray-500">{fileName}</span>}
              </div>
            </div>
            <div className="lg:col-span-2 flex items-center justify-end gap-2 pt-2">
              <Button type="button" variant="secondary" onClick={() => router.push("/settings")}>Cancel</Button>
              <Button type="submit">Save</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}


