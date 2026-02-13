"use client";

import React, { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import {
  LayoutDashboard,
  Users,
  GitCommit,
  AlertTriangle,
  ArrowRight,
  Activity,
  Plus,
  X,
  Github,
  ExternalLink,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import data from "@/data/guide-dashboard.json";

// --- COLORS FOR GRAPHS ---
const COLORS = ["#0f4c5c", "#F4A300", "#FF8042", "#0088FE"];

export default function GuideDashboard() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedTeam, setSelectedTeam] = useState<any>(null); // For Drill-down Modal
  const [isAddModalOpen, setIsAddModalOpen] = useState(false); // For CRUD Modal

  // --- GSAP ANIMATIONS ---
  useLayoutEffect(() => {
    if (!containerRef.current) return;
    const ctx = gsap.context(() => {
      // Staggered Entrance
      const tl = gsap.timeline();

      tl.fromTo(
        ".header-animate",
        { y: -50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
      )
        .fromTo(
          ".stat-card",
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: "back.out(1.7)",
          },
          "-=0.4",
        )
        .fromTo(
          ".main-chart",
          { scale: 0.95, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.8, ease: "power3.out" },
          "-=0.4",
        )
        .fromTo(
          ".team-card",
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power3.out" },
          "-=0.6",
        );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="p-8 font-inter text-devai-teal min-h-screen relative"
    >
      {/* --- HEADER --- */}
      <header className="header-animate mb-10 flex items-center justify-between opacity-0">
        <div>
          <h1 className="font-octin text-5xl tracking-wide uppercase text-devai-teal drop-shadow-sm">
            Mission Control
          </h1>
          <p className="mt-2 text-devai-teal/80 font-medium text-lg">
            Academic Year 2025-2026 • Semester VII
          </p>
        </div>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="bg-white hover:bg-devai-teal hover:text-white text-devai-teal px-6 py-3 rounded-lg font-bold transition-all shadow-[4px_4px_0px_0px_rgba(15,76,92,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] flex items-center gap-2 border-2 border-devai-teal"
        >
          <Plus size={20} /> Create New Team
        </button>
      </header>

      {/* --- STATS ROW --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total Teams"
          value={data.stats.totalTeams}
          icon={<LayoutDashboard size={24} />}
          trend="+2 this week"
        />
        <StatCard
          title="Active Students"
          value={data.stats.activeStudents}
          icon={<Users size={24} />}
          trend="98% attendance"
        />
        <StatCard
          title="Total Commits"
          value={data.stats.totalCommits}
          icon={<GitCommit size={24} />}
          trend="+12% vs last week"
          highlight
        />
        <StatCard
          title="Critical Alerts"
          value={data.stats.teamsAtRisk}
          icon={<AlertTriangle size={24} />}
          trend="Immediate Action Req."
          isDanger
        />
      </div>

      {/* --- GLOBAL ACTIVITY CHART --- */}
      <div className="main-chart bg-white p-6 rounded-xl border-2 border-devai-teal shadow-[4px_4px_0px_0px_rgba(15,76,92,1)] mb-12 opacity-0">
        <h2 className="font-octin text-2xl mb-6 text-devai-teal uppercase">
          Global Class Activity
        </h2>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data.activityData}>
              <defs>
                <linearGradient id="colorCommits" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0f4c5c" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#0f4c5c" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#e5e7eb"
              />
              <XAxis
                dataKey="name"
                stroke="#0f4c5c"
                tick={{ fill: "#0f4c5c", fontSize: 12 }}
              />
              <YAxis
                stroke="#0f4c5c"
                tick={{ fill: "#0f4c5c", fontSize: 12 }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0f4c5c",
                  color: "#fff",
                  borderRadius: "8px",
                  border: "none",
                }}
                itemStyle={{ color: "#fff" }}
              />
              <Area
                type="monotone"
                dataKey="commits"
                stroke="#0f4c5c"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#colorCommits)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* --- TEAMS GRID --- */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-octin text-3xl text-devai-teal uppercase border-b-4 border-devai-teal pb-1">
          Active Deployments
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.teams.map((team: any) => (
          <div
            key={team.id}
            onClick={() => setSelectedTeam(team)}
            className="cursor-pointer"
          >
            <TeamCard team={team} />
          </div>
        ))}
      </div>

      {/* --- MODALS --- */}
      {selectedTeam && (
        <TeamAnalyticsModal
          team={selectedTeam}
          onClose={() => setSelectedTeam(null)}
        />
      )}

      {isAddModalOpen && (
        <CreateTeamModal onClose={() => setIsAddModalOpen(false)} />
      )}
    </div>
  );
}

// ----------------------------------------------------------------------
// SUB-COMPONENTS
// ----------------------------------------------------------------------

function StatCard({
  title,
  value,
  icon,
  trend,
  highlight = false,
  isDanger = false,
}: any) {
  return (
    <div
      className={`stat-card opacity-0 p-6 rounded-xl border-2 shadow-[4px_4px_0px_0px_rgba(15,76,92,1)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_rgba(15,76,92,1)]
      ${highlight ? "bg-devai-teal text-white border-devai-teal" : "bg-white border-devai-teal text-devai-teal"}
    `}
    >
      <div className="flex justify-between items-start mb-4">
        <div
          className={`p-3 rounded-lg border-2 border-current ${highlight ? "bg-devai-teal" : "bg-devai-gold/20"}`}
        >
          {icon}
        </div>
        {isDanger && (
          <span className="text-red-600 animate-pulse bg-white rounded-full p-1">
            <AlertTriangle size={20} />
          </span>
        )}
      </div>
      <h3 className="text-4xl font-octin mb-1">{value}</h3>
      <p className="text-sm font-bold uppercase tracking-wider opacity-80">
        {title}
      </p>
      <div
        className={`text-xs mt-3 font-bold ${isDanger ? "text-red-600" : highlight ? "text-devai-gold" : "text-devai-teal/70"}`}
      >
        {trend}
      </div>
    </div>
  );
}

function TeamCard({ team }: any) {
  const statusColor =
    team.status === "Healthy"
      ? "bg-green-100 text-green-800 border-green-600"
      : team.status === "At Risk"
        ? "bg-red-100 text-red-800 border-red-600"
        : "bg-yellow-100 text-yellow-800 border-yellow-600";

  return (
    <div className="team-card opacity-0 group relative bg-white p-6 rounded-xl border-2 border-devai-teal shadow-sm hover:shadow-[8px_8px_0px_0px_rgba(15,76,92,1)] transition-all duration-300">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="font-octin text-2xl text-devai-teal">{team.name}</h3>
          <p className="text-sm font-bold text-devai-teal/60 uppercase">
            {team.project}
          </p>
        </div>
        <span
          className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wide border-2 ${statusColor}`}
        >
          {team.status}
        </span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-3 mb-4 overflow-hidden border border-devai-teal">
        <div
          className="h-full bg-devai-teal"
          style={{ width: `${team.health}%` }}
        ></div>
      </div>
      <div className="bg-devai-gold/10 p-3 rounded-lg border-l-4 border-devai-teal">
        <p className="text-xs font-medium text-devai-teal truncate">
          <span className="font-black">INSIGHT:</span> {team.insight}
        </p>
      </div>
    </div>
  );
}

// --- ANALYTICS MODAL (DRILL DOWN) ---
function TeamAnalyticsModal({ team, onClose }: any) {
  return (
    <div className="fixed inset-0 bg-devai-teal/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-4xl h-[90vh] overflow-y-auto rounded-xl border-4 border-devai-gold shadow-2xl flex flex-col">
        {/* Modal Header */}
        <div className="p-6 border-b-2 border-gray-100 flex justify-between items-center bg-gray-50 sticky top-0 z-10">
          <div>
            <h2 className="font-octin text-3xl text-devai-teal">
              {team.name} Analytics
            </h2>
            <div className="flex items-center gap-2 text-sm text-gray-500 font-bold mt-1">
              <Github size={16} />
              <span>{team.repoUrl}</span>
              <ExternalLink
                size={14}
                className="cursor-pointer hover:text-devai-gold"
              />
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-200 rounded-full transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Chart 1: Contribution Distribution */}
          <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-lg">
            <h3 className="font-octin text-xl text-devai-teal mb-4 border-b pb-2">
              Contribution Breakdown
            </h3>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={team.contributions}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {team.contributions?.map((entry: any, index: number) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <p className="text-xs text-center text-gray-400 mt-2">
              Commits per student
            </p>
          </div>

          {/* Chart 2: Weekly Activity */}
          <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-lg">
            <h3 className="font-octin text-xl text-devai-teal mb-4 border-b pb-2">
              This Week's Velocity
            </h3>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={team.weeklyActivity}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip cursor={{ fill: "#f4a30033" }} />
                  <Bar
                    dataKey="commits"
                    fill="#0f4c5c"
                    radius={[4, 4, 0, 0]}
                    barSize={40}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Risk Metrics */}
          <div className="col-span-1 md:col-span-2 bg-devai-gold/10 p-6 rounded-xl border-2 border-dashed border-devai-teal">
            <div className="flex items-center gap-3 mb-2">
              <AlertTriangle className="text-devai-teal" />
              <h3 className="font-octin text-xl text-devai-teal">
                Risk Analysis: Bus Factor
              </h3>
            </div>
            <p className="text-devai-teal/80 mb-4">
              "Bus Factor" indicates how many members can leave before the
              project stalls.
            </p>
            <div className="flex items-center gap-4">
              <div className="flex-1 bg-white h-4 rounded-full overflow-hidden border border-devai-teal">
                <div className="bg-red-500 h-full w-[30%]"></div>
              </div>
              <span className="font-bold text-red-600">Low (Danger)</span>
            </div>
            <p className="text-xs mt-2 font-bold text-devai-teal">
              Recommendation: {team.topContributor} is doing 60% of the work.
              Assign tasks to others.
            </p>
          </div>

          {/* Edit Team Section */}
          <div className="col-span-1 md:col-span-2 border-t pt-6">
            <h3 className="font-octin text-xl text-devai-teal mb-4">
              Manage Team
            </h3>
            <div className="flex gap-4">
              <button className="bg-devai-teal text-white px-4 py-2 rounded font-bold hover:bg-devai-teal-dark">
                Edit Details
              </button>
              <button className="bg-red-50 text-red-600 border border-red-200 px-4 py-2 rounded font-bold hover:bg-red-100">
                Delete Team
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- CREATE TEAM MODAL (CRUD) ---
function CreateTeamModal({ onClose }: any) {
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-lg rounded-xl border-4 border-devai-gold shadow-2xl overflow-hidden">
        <div className="bg-devai-teal p-6 flex justify-between items-center text-white">
          <h2 className="font-octin text-2xl">Initialize New Team</h2>
          <button onClick={onClose}>
            <X />
          </button>
        </div>
        <form className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-bold text-devai-teal mb-1">
              Team Name
            </label>
            <input
              type="text"
              className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-devai-gold focus:outline-none"
              placeholder="e.g. Team Alpha"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-devai-teal mb-1">
              GitHub Repository URL
            </label>
            <div className="flex items-center border-2 border-gray-200 rounded-lg focus-within:border-devai-gold bg-gray-50">
              <span className="pl-3 text-gray-400">
                <Github size={20} />
              </span>
              <input
                type="text"
                className="w-full p-3 bg-transparent focus:outline-none"
                placeholder="https://github.com/..."
              />
            </div>
            <p className="text-xs text-gray-400 mt-1">
              We will scan this repo for analytics.
            </p>
          </div>
          <div>
            <label className="block text-sm font-bold text-devai-teal mb-1">
              Student Emails (Comma separated)
            </label>
            <textarea
              className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-devai-gold focus:outline-none h-24"
              placeholder="alice@uni.edu, bob@uni.edu..."
            ></textarea>
          </div>
          <div className="pt-4 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 font-bold text-gray-500 hover:text-gray-700"
            >
              Cancel
            </button>
            <button
              type="button"
              className="px-6 py-2 bg-devai-gold text-devai-teal font-bold rounded-lg hover:brightness-110 shadow-md"
            >
              Create Team
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
