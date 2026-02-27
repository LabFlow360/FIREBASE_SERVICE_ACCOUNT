// src/app/billing/page.tsx
"use client";
import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";

export default function BillingPage() {
  const [bills, setBills] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDocs(collection(db, "billing")).then(snapshot => {
      setBills(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    });
  }, []);

  if (loading) return <p className="p-8">Loading billing records...</p>;

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Billing</h1>
      <table className="min-w-full bg-white rounded shadow">
        <thead>
          <tr>
            <th className="p-2">Invoice #</th>
            <th className="p-2">Clinic</th>
            <th className="p-2">Case</th>
            <th className="p-2">Amount</th>
            <th className="p-2">Status</th>
            <th className="p-2">Issued</th>
            <th className="p-2">Paid</th>
          </tr>
        </thead>
        <tbody>
          {bills.map(b => (
            <tr key={b.id} className="border-t">
              <td className="p-2">{b.invoiceNumber}</td>
              <td className="p-2">{b.clinicId}</td>
              <td className="p-2">{b.caseId}</td>
              <td className="p-2">${b.amount?.toFixed(2) ?? "-"}</td>
              <td className="p-2">{b.status}</td>
              <td className="p-2">{b.issuedAt}</td>
              <td className="p-2">{b.paidAt || "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
