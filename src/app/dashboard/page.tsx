// src/app/dashboard/page.tsx
"use client";
import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";

export default function DashboardPage() {
  const [stats, setStats] = useState({ clinics: 0, cases: 0, pickups: 0, deliveries: 0 });

  useEffect(() => {
    async function fetchStats() {
      const [clinics, cases, pickups, deliveries] = await Promise.all([
        getDocs(collection(db, "clinics")),
        getDocs(collection(db, "cases")),
        getDocs(collection(db, "pickups")),
        getDocs(collection(db, "deliveries")),
      ]);
      setStats({
        clinics: clinics.size,
        cases: cases.size,
        pickups: pickups.size,
        deliveries: deliveries.size,
      });
    }
    fetchStats();
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <StatCard label="Clinics" value={stats.clinics} />
        <StatCard label="Cases" value={stats.cases} />
        <StatCard label="Pickups" value={stats.pickups} />
        <StatCard label="Deliveries" value={stats.deliveries} />
      </div>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="bg-white rounded shadow p-6 text-center">
      <div className="text-2xl font-bold">{value}</div>
      <div className="text-gray-500">{label}</div>
    </div>
  );
}
