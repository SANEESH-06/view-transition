"use client";
import React, { useEffect, useState } from "react";

interface Visitor {
  id: number;
  name: string;
  company?: string;
  purpose?: string;
  createdAt?: string;
  updatedAt?: string;
}

export default function VisitorsPage() {
  const [visitors, setVisitors] = useState<Visitor[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getVisitors() {
      try {
        const res = await fetch("http://localhost:3001/api/visitors");
        const data = await res.json();
        setVisitors(data.docs || []);
      } catch (error) {
        console.error("Error fetching visitors:", error);
      } finally {
        setLoading(false);
      }
    }
    getVisitors();
  }, []);

  if (loading) return <h1>Loading visitors...</h1>;

  return (
    <div className="p-10 bg-gray-100 min-h-screen">
      <h1 className="text-4xl font-bold mb-6">Visitor List</h1>

      {visitors.length === 0 ? (
        <p className="text-gray-600">No visitors found.</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visitors.map((visitor) => (
            <div
              key={visitor.id}
              className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition"
            >
              <h2 className="text-xl font-semibold">{visitor.name}</h2>
              <p className="text-gray-600 mt-1">
                <strong>Company:</strong> {visitor.company || "—"}
              </p>
              <p className="text-gray-600 mt-1">
                <strong>Purpose:</strong> {visitor.purpose || "—"}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
