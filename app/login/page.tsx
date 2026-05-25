"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import api from "@/lib/api";
import axios from "axios";
import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, useEffect, useState, Suspense } from "react"; // 🎯 Suspense ကိုပါ import လုပ်ထားပါသည်

interface BackendErrorResponse {
  message?: string;
  status?: string;
}

// 🎯 ၁။ useSearchParams သုံးမည့် Form အစိတ်အပိုင်းတစ်ခုလုံးကို Component တစ်ခုအဖြစ် သီးသန့်ခွဲထုတ်ခြင်း
function LoginForm() {
  const searchParams = useSearchParams();
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const router = useRouter();

  useEffect(() => {
    const errorType = searchParams.get("error");
    if (errorType === "session_expired") {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setError("Session expired. Please login again.");
    }
  }, [searchParams]);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await api.post("/api/auth/login", {
        username,
        password,
      });

      console.log("FULL RESPONSE FROM BACKEND:", response);

      if (response.data?.status === "Fail") {
        setError(response.data.message || "Invalid username or password.");
        setLoading(false);
        return;
      }

      if (response.status === 200 && response.data?.token) {
        localStorage.setItem("token", response.data.token);
        router.push("/dashboard");
      } else {
        setError(
          response.data?.message || "Something went wrong during login."
        );
      }
    } catch (err: unknown) {
      console.error("LOGIN ERROR AXIOS:", err);

      let errorMsg = "Login failed. Please check your connection.";

      if (axios.isAxiosError(err)) {
        const errorData = err.response?.data as
          | BackendErrorResponse
          | undefined;
        if (errorData?.message) {
          errorMsg = errorData.message;
        }
      } else if (err instanceof Error) {
        errorMsg = err.message;
      }

      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-2xl">
      {/* HEADER */}
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-white">
          Sign In
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          Login to continue your account
        </p>
      </div>

      {/* FORM */}
      <form onSubmit={handleLogin} className="space-y-5">
        {/* ERROR DISPLAY */}
        {error && (
          <div className="rounded-lg border border-destructive/20 bg-destructive/10 p-3 text-sm text-destructive transition-all animate-in fade-in duration-200">
            ⚠️ {error}
          </div>
        )}

        {/* USERNAME */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-300">
            Username
          </label>
          <Input
            type="text"
            placeholder="Enter username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="h-11 border-slate-700 bg-slate-950 text-white placeholder:text-slate-500 focus-visible:ring-emerald-500"
            required
          />
        </div>

        {/* PASSWORD */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-300">
            Password
          </label>
          <Input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="h-11 border-slate-700 bg-slate-950 text-white placeholder:text-slate-500 focus-visible:ring-emerald-500"
            required
          />
        </div>

        {/* SUBMIT BUTTON */}
        <Button
          type="submit"
          disabled={loading}
          className="h-11 w-full bg-emerald-500 text-base font-semibold text-slate-950 hover:bg-emerald-400 disabled:opacity-50 transition-colors"
        >
          {loading ? "Signing In..." : "Sign In"}
        </Button>
      </form>

      {/* FOOTER */}
      <div className="mt-6 text-center text-sm text-slate-500">
        Don&apos;t have an account?{" "}
        <span
          onClick={() => router.push("/register")}
          className="cursor-pointer font-medium text-emerald-400 hover:text-emerald-300 transition-colors"
        >
          Register
        </span>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4">
      <Suspense fallback={<div className="text-white text-sm">Loading Form...</div>}>
        <LoginForm />
      </Suspense>
    </div>
  );
}