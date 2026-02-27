"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";

interface Clinic {
  id: string;
  name?: string;
  taxRate?: number;
  preferences?: Record<string, any>;
  billingInfo?: {
    address?: {
      street?: string;
      city?: string;
      state?: string;
      zip?: string;
      [key: string]: any;
    };
    [key: string]: any;
  };
  [key: string]: any; // Allow for additional Firestore fields
}


export default function ClinicsPage() {
  const [clinics, setClinics] = useState<Clinic[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
  getDocs(collection(db, "clinics"))
    .then(snapshot => {
      const clinicsData: Clinic[] = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setClinics(clinicsData);
    })
    .catch(() => setError("Failed to load clinics"))
    .finally(() => setLoading(false));
}, []);

  if (loading) return <div className="p-8">Loading clinics...</div>;
  if (error) return <div className="p-8 text-red-600">{error}</div>;
  if (clinics.length === 0) return <div className="p-8">No clinics found.</div>;

  return (
    <div className="container mx-auto p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Clinics</h1>
        <Link href="/clinics/add" className="primary">Add Clinic</Link>
      </div>
      <table className="min-w-full bg-white rounded shadow">
        <thead>
          <tr>
            <th className="p-2 text-left">Name</th>
            <th className="p-2 text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          {clinics.map(clinic => (
            <tr key={clinic.id} className="border-t">
              <td className="p-2">{clinic.name}</td>
              <td className="p-2">
                <Link href={`/clinics/${clinic.id}/edit`} className="secondary">Edit</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
