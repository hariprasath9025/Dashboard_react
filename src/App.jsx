import { useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, BarElement, PointElement, LineElement,
  ArcElement, Tooltip, Legend
} from "chart.js";
import { Bar, Line, Doughnut } from "react-chartjs-2";
import { FiMenu, FiBell, FiSearch, FiLogOut } from "react-icons/fi";

ChartJS.register(
  CategoryScale, LinearScale, BarElement, PointElement, LineElement,
  ArcElement, Tooltip, Legend
);

function StatBadge({ color = "bg-emerald-500", text = "+14% Since last week" }) {
  return (
    <span className={`inline-block px-2 py-0.5 rounded-full text-xs ${color}/15 text-${color.split("-")[1]}-300`}>
      {text}
    </span>
  );
}

function Sidebar({ open, onClose }) {
  const menu = [
    { name: "Dashboard", active: true },
    { name: "Analytics" },
    { name: "Contacts" },
    { name: "Mail" },
    { name: "Calendar" },
    { name: "Settings" },
  ];

  return (
    <>
      {/* overlay for mobile */}
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-black/40 lg:hidden transition-opacity ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
      />
      <aside
        className={`fixed lg:static z-40 top-0 left-0 h-full w-72 shrink-0
          bg-[#191c22] border-r border-white/5 rounded-none lg:rounded-[28px] lg:m-6
          transition-transform ${open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        <div className="p-6 flex items-center gap-3">
          <div className="h-8 w-8 rounded-full bg-indigo-500 grid place-items-center font-bold">S</div>
          <span className="font-semibold tracking-wide">SPECTRA</span>
        </div>

        <nav className="px-3 space-y-1">
          {menu.map((m) => (
            <button
              key={m.name}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm
                ${m.active ? "bg-white/5" : "hover:bg-white/5"}`}
            >
              <span className="h-2 w-2 rounded-full bg-slate-500" />
              {m.name}
            </button>
          ))}
        </nav>

        <div className="absolute bottom-0 inset-x-0 p-4">
          <button className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm hover:bg-white/5">
            <FiLogOut className="text-rose-400" /> Log out
          </button>
        </div>
      </aside>
    </>
  );
}

function Topbar({ onMenu }) {
  return (
    <header className="sticky top-0 z-30 bg-[#1f2229]/80 backdrop-blur border-b border-white/5">
      <div className="flex items-center gap-3 px-4 py-3">
        <button className="lg:hidden p-2 rounded-lg hover:bg-white/5" onClick={onMenu}>
          <FiMenu />
        </button>
        <h2 className="text-xl font-semibold hidden sm:block">Overview</h2>
        <div className="ml-auto flex items-center gap-2 w-full max-w-sm">
          <div className="relative flex-1">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-3 py-2 text-sm placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-indigo-500/40"
              placeholder="Search here..."
            />
          </div>
          <button className="p-2 rounded-xl bg-white/5 border border-white/10">
            <FiBell />
          </button>
          <img
            alt="avatar"
            className="h-9 w-9 rounded-xl object-cover"
            src="https://i.pravatar.cc/80?img=3"
          />
        </div>
      </div>
    </header>
  );
}

function Card({ children, className = "" }) {
  return (
    <div className={`bg-[#23272f] rounded-3xl border border-white/5 ${className}`}>
      {children}
    </div>
  );
}

/* ------------ chart data ------------- */
const barData = {
  labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  datasets: [
    {
      label: "Earnings",
      data: [8, 12, 10, 18, 11, 9],
      borderRadius: 8,
      backgroundColor: "rgba(99, 102, 241, 0.7)",
    },
  ],
};
const barOptions = {
  responsive: true,
  scales: {
    y: { grid: { color: "rgba(255,255,255,0.05)" }, ticks: { color: "#a3a9b8" } },
    x: { grid: { display: false }, ticks: { color: "#a3a9b8" } },
  },
  plugins: { legend: { display: false } },
};

const lineData = {
  labels: Array.from({ length: 30 }, (_, i) => i + 1),
  datasets: [
    {
      label: "AI Score",
      data: [12, 20, 18, 25, 22, 28, 24, 35, 30, 38, 33, 45, 41, 48, 44, 50, 46, 52, 49, 56, 53, 58, 54, 60, 59, 61, 63, 62, 65, 66],
      tension: 0.4,
      borderColor: "rgba(99, 102, 241, 1)",
      pointRadius: 0,
      fill: false,
    },
  ],
};
const lineOptions = {
  responsive: true,
  scales: {
    y: { grid: { color: "rgba(255,255,255,0.05)" }, ticks: { color: "#a3a9b8" } },
    x: { grid: { display: false }, ticks: { color: "#a3a9b8" } },
  },
  plugins: { legend: { display: false } },
};

const donutData = {
  labels: ["Transactions", "Sales", "Payouts", "Reports"],
  datasets: [
    {
      data: [452, 715, 412, 128],
      backgroundColor: [
        "rgba(99,102,241,0.9)",
        "rgba(16,185,129,0.9)",
        "rgba(249,115,22,0.9)",
        "rgba(148,163,184,0.9)",
      ],
      borderWidth: 0,
    },
  ],
};
const donutOptions = { cutout: "72%", plugins: { legend: { display: false } }, responsive: true };

function InvoicesTable() {
  const rows = [
    { name: "Arlene McCoy", date: "31 Aug 2023", amount: "$3 230.2", id: "001423", status: "Paid" },
    { name: "Jacob Jones", date: "30 Aug 2023", amount: "$5 630.5", id: "005433", status: "Unpaid" },
    { name: "Marvin Butcher", date: "29 Aug 2023", amount: "$4 230.0", id: "001784", status: "Paid" },
    { name: "Ralph Edwards", date: "29 Aug 2023", amount: "$3 082.2", id: "001515", status: "Paid" },
  ];
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-sm">
        <thead className="text-slate-400">
          <tr className="border-b border-white/10">
            <th className="text-left py-3 px-3 font-medium">Customer name</th>
            <th className="text-left py-3 px-3 font-medium">Date</th>
            <th className="text-left py-3 px-3 font-medium">Amount</th>
            <th className="text-left py-3 px-3 font-medium">Product ID</th>
            <th className="text-left py-3 px-3 font-medium">Status</th>
            <th className="py-3 px-3 font-medium">Option</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b border-white/5">
              <td className="py-3 px-3 flex items-center gap-3">
                <img src={`https://i.pravatar.cc/40?img=${i + 5}`} className="h-8 w-8 rounded-full" />
                {r.name}
              </td>
              <td className="py-3 px-3">{r.date}</td>
              <td className="py-3 px-3">{r.amount}</td>
              <td className="py-3 px-3">{r.id}</td>
              <td className="py-3 px-3">
                <span className={`px-2 py-1 rounded-full text-xs ${
                  r.status === "Paid" ? "bg-emerald-500/15 text-emerald-300" : "bg-amber-500/15 text-amber-300"
                }`}>
                  {r.status}
                </span>
              </td>
              <td className="py-3 px-3 text-center text-indigo-300">More</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function App() {
  const [open, setOpen] = useState(false);

  return (
    <div className="h-full flex">
      <Sidebar open={open} onClose={() => setOpen(false)} />
      <div className="flex-1 flex flex-col lg:m-6 lg:ml-0 rounded-[28px] overflow-hidden bg-[#1f2229]">
        <Topbar onMenu={() => setOpen(true)} />

        <main className="p-4 md:p-6 space-y-6">
          {/* top row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Profit card */}
            <Card className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-slate-400 text-sm mb-2">Profit</p>
                  <h3 className="text-3xl font-bold tracking-tight">$12 895.5</h3>
                  <div className="mt-2">
                    <StatBadge />
                  </div>
                </div>
                <div className="h-24 w-24 rounded-2xl bg-indigo-500/20 grid place-items-center">
                  <span className="text-4xl">💹</span>
                </div>
              </div>
            </Card>

            {/* Sales Report (Bar) */}
            <Card className="p-5">
              <div className="flex items-center justify-between mb-3">
                <p className="text-slate-400 text-sm">Sales Report</p>
                <span className="text-xs text-slate-400">Week</span>
              </div>
              <Bar height={140} data={barData} options={barOptions} />
            </Card>

            {/* Analytical AI (Line) */}
            <Card className="p-5">
              <div className="flex items-center justify-between mb-3">
                <p className="text-slate-400 text-sm">Analytical AI</p>
                <span className="text-xs text-slate-400">September 2023</span>
              </div>
              <Line height={140} data={lineData} options={lineOptions} />
            </Card>
          </div>

          {/* bottom row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Invoices */}
            <Card className="p-5 lg:col-span-2">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h4 className="font-semibold">Invoices</h4>
                  <p className="text-xs text-slate-400">3 251 invoices</p>
                </div>
                <button className="text-sm px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10">
                  Report
                </button>
              </div>
              <InvoicesTable />
            </Card>

            {/* Activity (Donut) */}
            <Card className="p-5">
              <h4 className="font-semibold mb-4">Activity</h4>
              <div className="relative">
                <Doughnut data={donutData} options={donutOptions} />
                <div className="absolute inset-0 grid place-items-center pointer-events-none">
                  <div className="text-center">
                    <div className="text-2xl font-bold">+13%</div>
                    <div className="text-xs text-slate-400">Since last week</div>
                  </div>
                </div>
              </div>
              <ul className="mt-6 space-y-2 text-sm">
                <li className="flex justify-between text-slate-300"><span>Transactions</span><span>452</span></li>
                <li className="flex justify-between text-slate-300"><span>Sales</span><span>715</span></li>
                <li className="flex justify-between text-slate-300"><span>Payouts</span><span>412</span></li>
                <li className="flex justify-between text-slate-300"><span>Reports</span><span>128</span></li>
              </ul>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
