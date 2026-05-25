"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  ShieldAlert,
  Building2,
  LogOut,
  TrendingUp,
  Search,
  Bell,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import api from "@/lib/api";

const chartData = [
  { month: "Jan", entries: 40 },
  { month: "Feb", entries: 55 },
  { month: "Mar", entries: 48 },
  { month: "Apr", entries: 70 },
  { month: "May", entries: 85 },
  { month: "Jun", entries: 110 },
];

// Table Recent Activities Mock Data
const recentActivities = [
  {
    id: "1",
    name: "Aung Kyaw",
    email: "aungkyaw@gmail.com",
    role: "Developer",
    status: "Active",
    date: "May 24, 2026",
  },
  {
    id: "2",
    name: "Hsu Myat",
    email: "hsumyat@gmail.com",
    role: "Designer",
    status: "Pending",
    date: "May 23, 2026",
  },
  {
    id: "3",
    name: "Kyaw Zin",
    email: "kyawzin@gmail.com",
    role: "Manager",
    status: "Active",
    date: "May 22, 2026",
  },
  {
    id: "4",
    name: "Thiri Lwin",
    email: "thiri@gmail.com",
    role: "HR",
    status: "Suspended",
    date: "May 20, 2026",
  },
  {
    id: "5",
    name: "Nandar Aye",
    email: "nancy@gmail.com",
    role: "Developer",
    status: "Pending",
    date: "May 31, 2026",
  },
];

interface UserProfile {
  username: string;
  email: string;
}

export default function DashboardPage() {
  const [authorized, setAuthorized] = useState<boolean>(false);
  const [user, setUser] = useState<UserProfile | null>(null);
  const router = useRouter();

  useEffect(() => {
    const verifyUserAndFetchProfile = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        router.push("/login");
        return;
      }
      try {
        const response = await api.get("/api/auth/me");
        console.log("User", response);

        if (response.status === 200) {
          setUser(response.data);
          setAuthorized(true);
        } else {
          localStorage.removeItem("token");
          router.push("/login");
        }
      } catch (err) {
        console.error("Dashboard Auth Error:", err);
        localStorage.removeItem("token");
        router.push("/login?error=session_expired");
      }
    };
    verifyUserAndFetchProfile();
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/login");
  };

  // ခွင့်ပြုချက် စစ်ဆေးနေစဉ် စာမျက်နှာကို လုံးဝ ပွင့်မလာစေဘဲ အနက်ရောင် Spinner ဖြင့် ထိန်းထားခြင်း
  if (!authorized) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-emerald-400">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-emerald-500 border-t-transparent"></div>
      </div>
    );
  }

  const getAvatarInitials = (username: string | undefined | null) => {
    if (!username) return "AD";
    const names = username.trim().split(/\s+/);
    if (names.length >= 2) {
      return (names[0][0] + names[1][0]).toUpperCase();
    }
    return username.substring(0, 2).toUpperCase();
  };

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100">
      {/* 1. SIDEBAR NAVIGATION */}
      <aside className="fixed inset-y-0 left-0 z-20 flex w-64 flex-col border-r border-slate-800 bg-slate-900/50 backdrop-blur-xl">
        <div className="flex h-16 items-center px-6 border-b border-slate-800">
          <div className="flex items-center gap-2 font-bold text-xl text-emerald-400">
            <LayoutDashboard className="h-6 w-6" />
            <span>Portal.io</span>
          </div>
        </div>
        <nav className="flex-1 space-y-1 px-4 py-6">
          <button className="flex w-full items-center gap-3 rounded-lg bg-emerald-500/10 px-4 py-2.5 text-sm font-medium text-emerald-400 transition-colors">
            <LayoutDashboard className="h-4 w-4" /> Overview
          </button>
          <button className="flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium text-slate-400 hover:bg-slate-800 hover:text-slate-200 transition-colors">
            <Users className="h-4 w-4" /> Staff Directory
          </button>
          <button className="flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium text-slate-400 hover:bg-slate-800 hover:text-slate-200 transition-colors">
            <ShieldAlert className="h-4 w-4" /> Blacklist System
          </button>
          <button className="flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium text-slate-400 hover:bg-slate-800 hover:text-slate-200 transition-colors">
            <Building2 className="h-4 w-4" /> Organizations
          </button>
        </nav>
        <div className="p-4 border-t border-slate-800">
          <Button
            onClick={handleLogout}
            variant="ghost"
            className="w-full justify-start gap-3 text-red-400 hover:bg-red-500/10 hover:text-red-400"
          >
            <LogOut className="h-4 w-4" /> Sign Out
          </Button>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <div className="pl-64 flex flex-col flex-1">
        {/* 2. TOP HEADER */}
        <header className="flex h-16 items-center justify-between border-b border-slate-800 px-8 bg-slate-900/20 backdrop-blur-md sticky top-0 z-10">
          <div className="relative w-72">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
            <Input
              placeholder="Search records..."
              className="pl-9 bg-slate-950 border-slate-800 text-slate-100 placeholder:text-slate-500 focus-visible:ring-emerald-500"
            />
          </div>
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              className="text-slate-400 hover:text-slate-200 relative"
            >
              <Bell className="h-5 w-5" />
              <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-emerald-500"></span>
            </Button>
            {/* USER AVATAR */}
            <Avatar className="h-9 w-9 border border-emerald-500/40 shadow-md shadow-emerald-500/5 transition-transform hover:scale-105 duration-200">
              <AvatarImage
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop"
                alt={user?.username || "User avatar"}
              />
              <AvatarFallback className="bg-emerald-500/10 text-emerald-400 font-bold tracking-wider text-xs">
                {getAvatarInitials(user?.username)}
              </AvatarFallback>
            </Avatar>
            <div className=" text-xs uppercase flex justify-center items-center w-9 h-9 rounded-full bg-emerald-500/10 text-emerald-400 font-bold tracking-wider ">
              {getAvatarInitials(user?.username)}
            </div>
          </div>
        </header>

        {/* 3. DASHBOARD BODY */}
        <main className="flex-1 p-8 space-y-8 max-w-7xl w-full mx-auto">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-slate-100">
                Analytics Overview
              </h1>
              <p className="text-slate-400 text-sm">
                Welcome back! Here is a summary of your portal performance.
              </p>
            </div>
            <Button className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-slade-950 shadow-lg shadow-emerald-600/20">
              + Add New Record
            </Button>
          </div>

          {/* 4. METRIC CARDS */}
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="bg-slate-900 border-slate-800 shadow-xl">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-slate-400">
                  Total Personnel
                </CardTitle>
                <Users className="h-4 w-4 text-emerald-400" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-slate-100">1,248</div>
                <p className="text-xs text-emerald-400 flex items-center gap-1 mt-1">
                  <TrendingUp className="h-3 w-3" /> +12% from last month
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-900 border-slate-800 shadow-xl">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-slate-400">
                  Blacklisted Logs
                </CardTitle>
                <ShieldAlert className="h-4 w-4 text-red-400" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-slate-100">32</div>
                <p className="text-xs text-slate-500 mt-1">
                  Resolved: 28 records
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-900 border-slate-800 shadow-xl">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-slate-400">
                  Affiliated Orgs
                </CardTitle>
                <Building2 className="h-4 w-4 text-emerald-400" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-slate-100">14</div>
                <p className="text-xs text-slate-500 mt-1">
                  Active corporate networks
                </p>
              </CardContent>
            </Card>
          </div>

          {/* 5. CHARTS & RECENT ACTIVITY */}
          <div className="grid gap-6 md:grid-cols-7">
            {/* Emerald Area Chart */}
            <Card className="col-span-4 bg-slate-900 border-slate-800 shadow-xl">
              <CardHeader>
                <CardTitle className="text-slate-100">
                  System Engagement
                </CardTitle>
                <CardDescription className="text-slate-400">
                  Monthly breakdown of profile additions
                </CardDescription>
              </CardHeader>
              <CardContent className="h-80 pl-2">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient
                        id="colorEntries"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="5%"
                          stopColor="#10b981"
                          stopOpacity={0.3}
                        />
                        <stop
                          offset="95%"
                          stopColor="#10b981"
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>
                    <XAxis
                      dataKey="month"
                      stroke="#64748b"
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis
                      stroke="#64748b"
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#0f172a",
                        borderColor: "#334155",
                        borderRadius: "8px",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="entries"
                      stroke="#10b981"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#colorEntries)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Recent Activity Table Component */}
            <Card className="col-span-3 bg-slate-900 border-slate-800 shadow-xl">
              <CardHeader>
                <CardTitle className="text-slate-100">
                  Recent Enrollees
                </CardTitle>
                <CardDescription className="text-slate-400">
                  Latest staff directory updates
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader className="border-slate-800">
                    <TableRow className="hover:bg-transparent border-slate-800">
                      <TableHead className="text-slate-400">User</TableHead>
                      <TableHead className="text-slate-400">Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentActivities.map((user) => (
                      <TableRow
                        key={user.id}
                        className="border-slate-800 hover:bg-slate-800/40"
                      >
                        <TableCell className="flex items-center gap-3 py-3">
                          <Avatar className="h-8 w-8">
                            <AvatarFallback className="bg-slate-800 text-xs text-slate-200">
                              {user.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex flex-col">
                            <span className="font-medium text-sm text-slate-200">
                              {user.name}
                            </span>
                            <span className="text-xs text-slate-500">
                              {user.role}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="py-3">
                          <Badge
                            className={
                              user.status === "Active"
                                ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/10"
                                : user.status === "Pending"
                                ? "bg-amber-500/10 text-amber-400 border border-amber-500/20 hover:bg-amber-500/10"
                                : "bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/10"
                            }
                          >
                            {user.status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
