import {
  Users,
  CreditCard,
  TrendingUp,
  AlertCircle,
  Clock,
  ExternalLink,
  ChevronRight,
  ArrowUpRight,
  ArrowDownRight,
  DollarSign,
  Activity,
  Calendar,
} from "lucide-react";
import { Link } from "react-router";
import { MetricsCard } from "~/components/ui/MetricsCard";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "~/components/ui/Card";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "~/components/ui/Table";
import { StatusBadge } from "~/components/ui/StatusBadge";
import { Button } from "~/components/ui/Button";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { motion } from "framer-motion";

const performanceData = [
  { name: "Jan", revenue: 4500, projected: 4200 },
  { name: "Feb", revenue: 5200, projected: 4800 },
  { name: "Mar", revenue: 4800, projected: 5100 },
  { name: "Apr", revenue: 6100, projected: 5800 },
  { name: "May", revenue: 5900, projected: 6200 },
  { name: "Jun", revenue: 7200, projected: 6800 },
];

const distributionData = [
  { name: "Pro Plan", value: 45, color: "var(--color-brand-500)" },
  { name: "Business", value: 25, color: "var(--color-brand-700)" },
  { name: "Enterprise", value: 20, color: "var(--color-slate-900)" },
  { name: "Free Tier", value: 10, color: "var(--color-slate-400)" },
];

const recentActivity = [
  {
    id: "inv_8492",
    customer: "Olivia Brown",
    email: "olivia@example.com",
    amount: "$89.10",
    status: "Paid",
    date: "2 mins ago",
    avatar: "OB",
  },
  {
    id: "inv_8493",
    customer: "Jackson Lee",
    email: "jackson@example.com",
    amount: "$150.00",
    status: "Pending",
    date: "1 hour ago",
    avatar: "JL",
  },
  {
    id: "inv_8494",
    customer: "Sophia Chen",
    email: "sophia@example.com",
    amount: "$500.00",
    status: "Overdue",
    date: "3 hours ago",
    avatar: "SC",
  },
  {
    id: "inv_8495",
    customer: "Liam Wilson",
    email: "liam@example.com",
    amount: "$25.00",
    status: "Paid",
    date: "5 hours ago",
    avatar: "LW",
  },
];

export default function Dashboard() {
  return (
    <div className="space-y-10 pb-10">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <motion.h1
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-h1 font-black tracking-tight text-slate-900"
          >
            Dashboard
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="text-slate-500 font-medium text-body mt-1"
          >
            Welcome back to Recurox. Here's your business at a glance.
          </motion.p>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap items-center gap-3"
        >
          <Button
            variant="outline"
            className="gap-2 bg-white h-10 px-4 text-sm font-bold"
          >
            <Calendar size={16} />
            Last 30 Days
          </Button>
          <Button
            variant="premium"
            className="gap-2 h-10 px-6 text-sm font-bold"
          >
            <DollarSign size={16} />
            Withdraw Funds
          </Button>
        </motion.div>
      </header>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <MetricsCard
          title="Total Customers"
          value="1,240"
          change="+12.5%"
          trend="up"
          icon={Users}
          description="Total registered tenants"
        />
        <MetricsCard
          title="Active Subscriptions"
          value="1,182"
          change="+18.2%"
          trend="up"
          icon={CreditCard}
          description="95.3% activation rate"
        />
        <MetricsCard
          title="MRR"
          value="$128,430"
          change="+4.3%"
          trend="up"
          icon={TrendingUp}
          description="Monthly Recurring Revenue"
        />
        <MetricsCard
          title="Outstanding Payments"
          value="$12,450"
          change="-$2.0k"
          trend="down"
          icon={AlertCircle}
          description="Pending invoice volume"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-7">
        <Card className="lg:col-span-4 overflow-hidden border-none shadow-premium">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-h3 font-black">
                Revenue Analytics
              </CardTitle>
              <CardDescription className="text-body-sm font-semibold">
                Actual vs projected growth comparison.
              </CardDescription>
            </div>
            <div className="hidden sm:flex h-11 w-11 items-center justify-center rounded-xl bg-slate-50 text-slate-600 border border-slate-100">
              <TrendingUp size={20} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-[350px] w-full mt-4">
              <ResponsiveContainer
                width="100%"
                height="100%"
                minWidth={0}
                minHeight={0}
              >
                <AreaChart data={performanceData}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#f1f5f9"
                  />
                  <XAxis
                    dataKey="name"
                    stroke="#94a3b8"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    tick={{ dy: 10 }}
                  />
                  <YAxis
                    stroke="#94a3b8"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) => `$${value}`}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: "16px",
                      border: "none",
                      boxShadow: "var(--shadow-premium)",
                      padding: "12px",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    stroke="var(--color-brand-600)"
                    strokeWidth={4}
                    fill="var(--color-brand-50)"
                    fillOpacity={1}
                  />
                  <Area
                    type="monotone"
                    dataKey="projected"
                    stroke="#cbd5e1"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    fill="transparent"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-3 border-none shadow-premium">
          <CardHeader>
            <CardTitle className="text-h3 font-black">Market Split</CardTitle>
            <CardDescription className="text-body-sm font-semibold">
              Customer distribution per plan.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center">
            <div className="h-[280px] w-full">
              <ResponsiveContainer
                width="100%"
                height="100%"
                minWidth={0}
                minHeight={0}
              >
                <PieChart>
                  <Pie
                    data={distributionData}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={100}
                    paddingAngle={8}
                    dataKey="value"
                    stroke="none"
                    cornerRadius={8}
                  >
                    {distributionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
              {distributionData.map((plan) => (
                <div
                  key={plan.name}
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: plan.color }}
                    />
                    <span className="text-xs font-black text-slate-700 uppercase tracking-tight">
                      {plan.name}
                    </span>
                  </div>
                  <span className="text-sm font-black text-slate-900">
                    {plan.value}%
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-none shadow-premium">
        <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-100 pb-6 mb-2">
          <div>
            <CardTitle className="text-h3 font-black">
              Recent Transactions
            </CardTitle>
            <CardDescription className="text-body-sm font-semibold">
              Latest payments processed through Recurox.
            </CardDescription>
          </div>
          <Button
            asChild
            variant="ghost"
            className="mt-4 sm:mt-0 gap-2 text-brand-600 font-black hover:bg-brand-50 text-sm"
          >
            <Link to="/invoices">
              View All Invoices <ExternalLink size={14} />
            </Link>
          </Button>
        </CardHeader>
        <CardContent className="p-0 sm:p-7 sm:pt-4">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="bg-slate-50/50">
                <TableRow className="hover:bg-transparent">
                  <TableHead className="font-black text-slate-400 uppercase text-[10px] tracking-widest pl-7 py-4">
                    Customer
                  </TableHead>
                  <TableHead className="font-black text-slate-400 uppercase text-[10px] tracking-widest hidden sm:table-cell">
                    Amount
                  </TableHead>
                  <TableHead className="font-black text-slate-400 uppercase text-[10px] tracking-widest">
                    Status
                  </TableHead>
                  <TableHead className="font-black text-slate-400 uppercase text-[10px] tracking-widest">
                    Timeline
                  </TableHead>
                  <TableHead className="font-black text-slate-400 uppercase text-[10px] tracking-widest text-right pr-7">
                    Actions
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentActivity.map((item) => (
                  <TableRow
                    key={item.id}
                    className="group hover:bg-slate-50/50 transition-colors"
                  >
                    <TableCell className="pl-7 py-5">
                      <div className="flex items-center gap-4">
                        <div className="h-10 w-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-900 font-black text-xs border border-slate-200">
                          {item.avatar}
                        </div>
                        <div className="flex flex-col">
                          <span className="font-bold text-slate-900 group-hover:text-brand-600 transition-colors text-sm">
                            {item.customer}
                          </span>
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tight hidden sm:block">
                            {item.email}
                          </span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="font-black text-slate-900 text-sm hidden sm:table-cell">
                      {item.amount}
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={item.status} />
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-1.5 text-slate-900 font-bold text-xs">
                          <Clock size={12} className="text-slate-400" />{" "}
                          {item.date}
                        </div>
                        <span className="text-[9px] text-slate-400 font-bold uppercase tracking-tight">
                          #{item.id}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right pr-7">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 px-3 text-[10px] font-black uppercase tracking-widest hover:text-brand-600 hover:bg-brand-50"
                        >
                          View
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 px-3 text-[10px] font-black uppercase tracking-widest hover:text-slate-900 hover:bg-slate-100"
                        >
                          Edit
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
