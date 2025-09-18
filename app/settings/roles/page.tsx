"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Menu structure
type Menu = {
  key: string;
  label: string;
  children?: Menu[];
};

const menus: Menu[] = [
  { key: "dashboard", label: "Dashboard" },
  {
    key: "cars",
    label: "Cars",
    children: [
      { key: "car-categories", label: "Car Categories" },
      { key: "car-maintenance", label: "Car Maintenance" },
    ],
  },
  {
    key: "bookings",
    label: "Bookings",
    children: [
      { key: "pending-bookings", label: "Pending Bookings" },
      { key: "confirmed-bookings", label: "Confirmed Bookings" },
      { key: "cancelled-bookings", label: "Cancelled Bookings" },
    ],
  },
  {
    key: "customers",
    label: "Customers",
    children: [
      { key: "customer-feedback", label: "Customer Feedback" },
      { key: "blocked-customers", label: "Blocked Customers" },
    ],
  },
  {
    key: "payments",
    label: "Payments",
    children: [
      { key: "transactions", label: "Transactions" },
      { key: "refunds", label: "Refunds" },
      { key: "invoices", label: "Invoices" },
    ],
  },
  {
    key: "reports-analytics",
    label: "Reports & Analytics",
    children: [
      { key: "sales-reports", label: "Sales Reports" },
      { key: "performance-metrics", label: "Performance Metrics" },
      { key: "user-activity", label: "User Activity" },
    ],
  },
  {
    key: "reviews",
    label: "Reviews",
    children: [
      { key: "product-reviews", label: "Product Reviews" },
      { key: "service-reviews", label: "Service Reviews" },
    ],
  },
  {
    key: "notifications",
    label: "Notifications",
    children: [
      { key: "email-alerts", label: "Email Alerts" },
      { key: "system-alerts", label: "System Alerts" },
      { key: "sms-alerts", label: "SMS Alerts" },
    ],
  },
  {
    key: "settings",
    label: "Settings",
    children: [
      { key: "profile-settings", label: "Profile Settings" },
      { key: "system-preferences", label: "System Preferences" },
      { key: "role-management", label: "Role Management" },
    ],
  },
  {
    key: "logout",
    label: "Logout",
    children: [
      { key: "confirm-logout", label: "Confirm Logout" },
      { key: "session-history", label: "Session History" },
    ],
  },
];

// Role/User type
type Role = {
  id: number;
  name: string;
  permissions: string[]; // store allowed menu keys
};

// Utility: get all keys recursively (parent + children)
const getAllKeys = (menu: Menu): string[] =>
  [menu.key, ...(menu.children ? menu.children.flatMap(getAllKeys) : [])];

// Utility: find parent key of a given child
const findParentKey = (items: Menu[], childKey: string): string | null => {
  for (const menu of items) {
    if (menu.children?.some((c) => c.key === childKey)) {
      return menu.key;
    }
    if (menu.children) {
      const parent = findParentKey(menu.children, childKey);
      if (parent) return parent;
    }
  }
  return null;
};

export default function RoleMenuAccessPage() {
  const [roles, setRoles] = useState<Role[]>([
    {
      id: 1,
      name: "Admin",
      permissions: menus.flatMap(getAllKeys),
    },
    {
      id: 2,
      name: "Manager",
      permissions: ["dashboard", "cars", "car-categories", "bookings", "pending-bookings", "customers"],
    },
    {
      id: 3,
      name: "Staff",
      permissions: ["dashboard", "pending-bookings"],
    },
  ]);

  const [selectedRole, setSelectedRole] = useState<number | null>(null);

  // Toggle menu with parent-child logic
  const toggleMenu = (menu: Menu) => {
    if (!selectedRole) return;

    setRoles((prev) =>
      prev.map((role) => {
        if (role.id !== selectedRole) return role;

        const isChecked = role.permissions.includes(menu.key);

        let newPermissions = [...role.permissions];

        if (isChecked) {
          // Uncheck → remove parent and all children
          const removeKeys = getAllKeys(menu);
          newPermissions = newPermissions.filter((p) => !removeKeys.includes(p));
        } else {
          // Check → add parent + children
          const addKeys = getAllKeys(menu);
          newPermissions = Array.from(new Set([...newPermissions, ...addKeys]));

          // Also ensure parent is included if child checked
          const parentKey = findParentKey(menus, menu.key);
          if (parentKey) {
            newPermissions.push(parentKey);
          }
        }

        return { ...role, permissions: newPermissions };
      })
    );
  };

  const currentRole = roles.find((r) => r.id === selectedRole);

  // Recursive menu renderer
  const renderMenus = (items: Menu[], role: Role) =>
    items.map((menu) => (
      <div key={menu.key} className="ml-2 space-y-1">
        <label className="flex items-center space-x-2">
          <input
            type="checkbox"
            checked={role.permissions.includes(menu.key)}
            onChange={() => toggleMenu(menu)}
          />
          <span>{menu.label}</span>
        </label>
        {menu.children && (
          <div className="ml-6">{renderMenus(menu.children, role)}</div>
        )}
      </div>
    ));

  return (
    <div className="space-y-4">
      <h1 className="text-lg font-semibold">Assign Menu Access</h1>

      {/* Select Role/User */}
      <Card>
        <CardHeader>
          <span className="text-sm text-gray-600">Select Role</span>
        </CardHeader>
        <CardContent>
          <Select onValueChange={(val) => setSelectedRole(Number(val))}>
            <SelectTrigger className="w-64">
              <SelectValue placeholder="Choose a role" />
            </SelectTrigger>
            <SelectContent>
              {roles.map((role) => (
                <SelectItem key={role.id} value={String(role.id)}>
                  {role.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Menu List */}
      {currentRole && (
        <Card>
          <CardHeader>
            <span className="text-sm text-gray-600">
              Assign Menus for <b>{currentRole.name}</b>
            </span>
          </CardHeader>
          <CardContent className="space-y-2">
            {renderMenus(menus, currentRole)}
            <Button className="mt-4">Save Permissions</Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
