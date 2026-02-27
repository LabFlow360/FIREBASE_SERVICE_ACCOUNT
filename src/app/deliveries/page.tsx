// src/app/deliveries/page.tsx
"use client";
import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";

export default function DeliveriesPage() {
  const [deliveries, setDeliveries] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDocs(collection(db, "deliveries")).then(snapshot => {
      setDeliveries(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    });
  }, []);

  if (loading) return <p className="p-8">Loading deliveries...</p>;

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Deliveries</h1>
      <table className="min-w-full bg-white rounded shadow">
        <thead>
          <tr>
            <th className="p-2">Delivery ID</th>
            <th className="p-2">Case</th>
            <th className="p-2">Delivered By</th>
            <th className="p-2">Date</th>
            <th className="p-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {deliveries.map(d => (
            <tr key={d.id} className="border-t">
              <td className="p-2">{d.id}</td>
              <td className="p-2">{d.caseId}</td>
              <td className="p-2">{d.deliveredBy}</td>
              <td className="p-2">{d.deliveryDate}</td>
              <td className="p-2">{d.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
