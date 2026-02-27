"use client";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const { user, logOut } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await logOut();
    router.push("/");
  };

  return (
    <nav className="bg-gray-800 p-4 text-white">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold">
          LabFlow360
        </Link>
        <div className="flex items-center space-x-4">
          {user ? (
            <>
              <Link href="/clinics" className="hover:text-gray-300">
                Clinics
              </Link>
              <Link href="/pickups/request" className="hover:text-gray-300">
                Request Pickup
              </Link>
              <Link href="/deliveries/log" className="hover:text-gray-300">
                Log Delivery
              </Link>
              <Link href="/cases/update-status" className="hover:text-gray-300">
                Update Case Status
              </Link>
              <button
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
              >
                Log Out
              </button>
            </>
          ) : (
            <Link href="/" className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded">
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
