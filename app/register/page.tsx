"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import api from "@/lib/api";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import axios from "axios";

interface BackendRegisterResponse {
  message?: string;
  status?: string;
}

export default function RegisterPage() {
  const [username, setUsername] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [success, setSuccess] = useState<string>("");
  const [error, setError] = useState<string>("");
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const response = await api.post("/api/auth/register", {
        username,
        email,
        password,
      });

      if (response.data?.status === "Fail") {
        setError(response.data.message || "Registration failed.");
        setLoading(false);
        return;
      }

      if (response.data?.status === "Success" || response.status === 200) {
        setSuccess("Registration Successful! Redirecting to login...");
        setTimeout(() => {
          router.push("/login");
        }, 2000);
      }
    } catch (error: unknown) {
      console.error(error);

      let errorMsg = "Registration failed. Please try again.";

      if (axios.isAxiosError(error)) {
        const errorData = error.response?.data as
          | BackendRegisterResponse
          | undefined;
        if (errorData?.message) {
          errorMsg = errorData.message;
        }
      } else if (error instanceof Error) {
        errorMsg = error.message;
      }

      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-2xl">
        {/* HEADER */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-white">Create Account</h1>

          <p className="mt-2 text-sm text-slate-400">
            Enter your details to register
          </p>
        </div>

        {/* FORM */}
        <form onSubmit={handleRegister} className="space-y-5">
          {/* ERROR */}
          {error && (
            <div className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
              {error}
            </div>
          )}
          {/* EMAIL */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Email</label>

            <Input
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-11 border-slate-700 bg-slate-950 text-white placeholder:text-slate-500 focus-visible:ring-emerald-500"
              required
            />
          </div>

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

          {/* BUTTON */}
          <Button
            type="submit"
            disabled={loading}
            className="h-11 w-full bg-emerald-500 text-base font-semibold text-black hover:bg-emerald-400"
          >
            {loading ? "Creating account..." : "Register"}
          </Button>
        </form>

        {/* FOOTER */}
        {/* <div className="mt-6 text-center text-sm text-slate-500">

          Don&apos;t have an account?{" "}

          <span
            onClick={() =>
              router.push("/register")
            }
            className="cursor-pointer font-medium text-emerald-400 hover:text-emerald-300"
          >
            Register
          </span>

        </div> */}
      </div>
    </div>
  );
}
