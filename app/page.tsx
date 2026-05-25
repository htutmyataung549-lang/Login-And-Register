"use client";

import api from "@/lib/api";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Home() {
  const router = useRouter();
  const [statusMessage, setStatusMessage] = useState<string>("Checking authentication...");

  useEffect(() => {
    const checkTokenValidity = async () => {
      const token = localStorage.getItem("token");

      // ၁။ Token လုံးဝမရှိပါက Login သို့ တိုက်ရိုက်သွားမည်
      if (!token) {
        router.push("/login");
        return;
      }

      try {
        setStatusMessage("Verifying session...");

        await api.get("/api/auth/me"); 
        
        router.push("/dashboard");

      } catch (err: unknown) {
        console.error("Token verification failed:", err);
        
        localStorage.removeItem("token");

        if (axios.isAxiosError(err) && err.response?.status === 401) {
          router.push("/login?error=session_expired");
        } else {
          router.push("/login");
        }
      }
    };

    checkTokenValidity();
  }, [router]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 text-emerald-400">
      <div className="flex flex-col items-center gap-4">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-emerald-500 border-t-transparent"></div>
        <p className="text-base font-medium text-slate-400 animate-pulse">
          {statusMessage}
        </p>
      </div>
    </div>
  );
}