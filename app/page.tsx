import {
  Users, GraduationCap, ClipboardCheck, Wallet,
  LayoutDashboard, BookOpen, CalendarDays, FileBarChart,
  Bell, Search, ArrowUpRight, TrendingUp
} from "lucide-react";

const stats = [
  { label: "Total Students", value: "1,248", change: "+8.2%", icon: Users, color: "blue" },
  { label: "Teachers", value: "64", change: "+2.4%", icon: GraduationCap, color: "violet" },
  { label: "Attendance Today", value: "94.6%", change: "+1.8%", icon: ClipboardCheck, color: "green" },
  { label: "Fees Collected", value: "₹8.4L", change: "+6.5%", icon: Wallet, color: "orange" }
];

const activities = [
  { title: "New student registration", detail: "Aarav Kumar · Class 10", time: "10 minutes ago", mark: "S" },
  { title: "Attendance updated", detail: "Class 8 - Section A", time: "35 minutes ago", mark: "A" },
  { title: "Exam results published", detail: "Mid-term examination", time: "1 hour ago", mark: "E" },
  { title: "Fee payment received", detail: "Meera S. · ₹12,000", time: "2 hours ago", mark: "F" }
];

const nav = [
  { label: "Dashboard", icon: LayoutDashboard, active: true },
  { label: "Students", icon: Users },
  { label: "Teachers", icon: GraduationCap },
  { label: "Attendance", icon: ClipboardCheck },
  { label: "Examinations", icon: BookOpen },
  { label: "Fees", icon: Wallet },
  { label: "Timetable", icon: CalendarDays },
  { label: "Reports", icon: FileBarChart }
];

export default function Home() {
  return (
    <main className="min-h-screen md:flex">
      <aside className="w-full bg-white px-5 py-6 shadow-sm md:min-h-screen md:w-64">
        <div className="mb-9 flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-blue-600 text-lg font-bold text-white">E</div>
          <div><p className="text-lg font-bold text-slate-900">EduManage</p><p className="text-xs text-slate-500">Education platform</p></div>
        </div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">Main menu</p>
        <nav className="grid grid-cols-2 gap-2 md:grid-cols-1">
          {nav.map(({ label, icon: Icon, active }) => (
            <a key={label} href="#" className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium ${active ? "bg-blue-50 text-blue-700" : "text-slate-600 hover:bg-slate-50"}`}>
              <Icon size={18} />{label}
            </a>
          ))}
        </nav>
        <div className="mt-10 rounded-2xl bg-blue-50 p-4">
          <p className="text-sm font-semibold text-blue-900">Need assistance?</p>
          <p className="mt-1 text-xs leading-5 text-blue-700">Contact your institution administrator for support.</p>
        </div>
      </aside>

      <section className="min-w-0 flex-1 px-5 py-6 md:px-9 md:py-8">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div><p className="text-sm text-slate-500">Overview</p><h1 className="mt-1 text-2xl font-bold text-slate-900 md:text-3xl">Dashboard</h1><p className="mt-1 text-sm text-slate-500">Welcome back. Here is your institution at a glance.</p></div>
          <div className="flex items-center gap-3">
            <label className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-400 sm:flex"><Search size={16}/><input aria-label="Search" placeholder="Search..." className="w-28 outline-none"/></label>
            <button aria-label="Notifications" className="rounded-xl border border-slate-200 bg-white p-3 text-slate-600"><Bell size={18}/></button>
            <div className="grid h-10 w-10 place-items-center rounded-full bg-slate-200 text-sm font-bold text-slate-700">AD</div>
          </div>
        </header>

        <div className="mb-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map(({ label, value, change, icon: Icon, color }) => (
            <article key={label} className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between"><span className="text-sm text-slate-500">{label}</span><span className={`rounded-xl p-2 ${color === "blue" ? "bg-blue-50 text-blue-600" : color === "violet" ? "bg-violet-50 text-violet-600" : color === "green" ? "bg-emerald-50 text-emerald-600" : "bg-orange-50 text-orange-600"}`}><Icon size={19}/></span></div>
              <div className="mt-4 flex items-end justify-between"><p className="text-2xl font-bold text-slate-900">{value}</p><span className="flex items-center gap-1 text-xs font-semibold text-emerald-600"><TrendingUp size={14}/>{change}</span></div>
              <p className="mt-2 text-xs text-slate-400">Compared with last month</p>
            </article>
          ))}
        </div>

        <div className="grid gap-5 xl:grid-cols-[1.5fr_1fr]">
          <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="mb-5 flex items-center justify-between"><div><h2 className="font-bold text-slate-900">Institution summary</h2><p className="mt-1 text-xs text-slate-500">Current academic year</p></div><button className="flex items-center gap-1 text-xs font-semibold text-blue-600">View report <ArrowUpRight size={14}/></button></div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl bg-slate-50 p-4"><p className="text-xs text-slate-500">Active classes</p><p className="mt-2 text-2xl font-bold">32</p></div>
              <div className="rounded-xl bg-slate-50 p-4"><p className="text-xs text-slate-500">Subjects</p><p className="mt-2 text-2xl font-bold">48</p></div>
              <div className="rounded-xl bg-slate-50 p-4"><p className="text-xs text-slate-500">Upcoming exams</p><p className="mt-2 text-2xl font-bold">06</p></div>
            </div>
            <div className="mt-6"><div className="mb-2 flex justify-between text-sm"><span className="font-medium text-slate-700">Overall attendance</span><span className="font-semibold text-slate-900">94.6%</span></div><div className="h-3 overflow-hidden rounded-full bg-slate-100"><div className="h-full w-[94.6%] rounded-full bg-blue-600"/></div><p className="mt-2 text-xs text-slate-400">Illustrative dashboard data</p></div>
          </section>

          <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="mb-5 flex items-center justify-between"><div><h2 className="font-bold text-slate-900">Recent activity</h2><p className="mt-1 text-xs text-slate-500">Latest updates</p></div><button className="text-xs font-semibold text-blue-600">See all</button></div>
            <div className="space-y-5">{activities.map((item) => <div key={item.title} className="flex gap-3"><div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-blue-50 text-xs font-bold text-blue-700">{item.mark}</div><div className="min-w-0 flex-1"><p className="text-sm font-semibold text-slate-800">{item.title}</p><p className="mt-0.5 text-xs text-slate-500">{item.detail}</p><p className="mt-1 text-[11px] text-slate-400">{item.time}</p></div></div>)}</div>
          </section>
        </div>
        <p className="mt-7 text-center text-xs text-slate-400">EduManage · Starter dashboard preview · Sample data only</p>
      </section>
    </main>
  );
}
