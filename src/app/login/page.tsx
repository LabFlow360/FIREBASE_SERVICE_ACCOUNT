"use client";
import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  // TODO: Integrate with Firebase Auth
  alert('Login not implemented in this demo.');
};git checkout -b feature/fix-routing-structure
git add .
git commit -m 'Backup before routing structure fix'


  return (
    <div className="container mx-auto max-w-md p-8">
      <h1 className="text-2xl font-bold mb-6">Login</h1>
      <form onSubmit={handleLogin} className="space-y-4">
        <input className="w-full p-2 border rounded" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
        <input className="w-full p-2 border rounded" type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required />
        <button type="submit" className="primary w-full">Login</button>
        {error && <div className="text-red-600">{error}</div>}
      </form>
    </div>
  );
}
