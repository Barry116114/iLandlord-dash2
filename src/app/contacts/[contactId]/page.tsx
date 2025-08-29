"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { DashboardLayout } from "@/components/dashboard-layout";
import { Button } from "@/components/ui/button";

const ContactDetailsPage = () => {
  const { contactId } = useParams();
  const router = useRouter();
  const [contact, setContact] = useState(null);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("contacts") || "[]");
    const match = stored.find((c) => c.id === Number(contactId));
    if (!match) return router.push("/contacts");
    setContact(match);
  }, [contactId, router]);

  if (!contact) return null;

  const typeIcons = {
    Owner: "🏠",
    Agent: "🤝",
    Tenant: "🧑‍💼",
    Maintenance: "🛠️",
  };

  return (
    <DashboardLayout>
      <div className="p-6 max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-2">
              {typeIcons[contact.type] || "👤"} {contact.name}
            </h1>
            <span className="mt-1 inline-block bg-gray-200 text-sm text-gray-800 rounded px-2 py-1">
              {contact.type}
            </span>
            <p className="text-gray-500 text-sm mt-2">{contact.company}</p>
            <p className="text-gray-500 text-sm">{contact.email}</p>
            <p className="text-gray-500 text-sm">{contact.phone}</p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="secondary"
              onClick={() => router.push("/contacts")}
            >
              Back
            </Button>
          </div>
        </div>

        {/* Placeholder for linked records */}
        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Linked Records</h2>
          <div className="border rounded p-4 text-gray-500">
            No properties or leases linked yet.
          </div>
        </div>

        {/* Placeholder for activity */}
        <div>
          <h2 className="text-xl font-semibold mb-2">Activity</h2>
          <div className="border rounded p-4 text-gray-500">
            No recent activity.
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ContactDetailsPage;
