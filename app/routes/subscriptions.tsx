import * as React from "react";
import {
  Plus,
  Edit2,
  Trash2,
  CheckCircle2,
  Zap,
  Shield,
  Globe,
  Cpu,
  BarChart3,
  Users2,
} from "lucide-react";
import { Button } from "~/components/ui/Button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "~/components/ui/Card";
import { Modal } from "~/components/ui/Modal";
import { Input } from "~/components/ui/Input";
import { Badge } from "~/components/ui/Badge";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "~/components/ui/Table";
import { motion } from "framer-motion";

const plans = [
  {
    id: "p1",
    name: "Free Tier",
    price: "$0",
    interval: "Forever",
    subscribers: 450,
    features: [
      "Up to 10 customers",
      "Single tenant",
      "Basic analytics",
      "Community support",
    ],
    icon: Globe,
    color: "slate",
  },
  {
    id: "p2",
    name: "Pro Plan",
    price: "$49",
    interval: "Month",
    subscribers: 720,
    features: [
      "Unlimited customers",
      "Up to 5 tenants",
      "Advanced real-time analytics",
      "Priority API access",
      "Email support",
    ],
    icon: Zap,
    color: "brand",
    popular: true,
  },
  {
    id: "p3",
    name: "Enterprise",
    price: "$149",
    interval: "Month",
    subscribers: 120,
    features: [
      "Unlimited everything",
      "White-label branding",
      "Custom domain support",
      "Dedicated account manager",
      "99.9% Uptime SLA",
    ],
    icon: Shield,
    color: "brand",
  },
];

export default function Subscriptions() {
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  return (
    <div className="space-y-12 pb-10">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <motion.h1
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-h1 font-black tracking-tight text-slate-900"
          >
            Subscription Tiers
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="text-slate-500 font-medium text-body mt-1"
          >
            Design and deploy flexible pricing models for your users.
          </motion.p>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <Button
            variant="premium"
            className="gap-2 h-10 px-6 text-sm font-bold"
            onClick={() => setIsModalOpen(true)}
          >
            <Plus size={16} /> Create New Plan
          </Button>
        </motion.div>
      </header>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 items-start">
        {plans.map((plan, index) => (
          <motion.div
            key={plan.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={plan.popular ? "lg:scale-105 z-10" : ""}
          >
            <Card
              className={
                plan.popular
                  ? "border-brand-500 ring-4 ring-brand-500/10 shadow-xl border-none"
                  : "bg-white border-none shadow-premium"
              }
            >
              <CardHeader className="pb-8">
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`p-3 rounded-2xl ${plan.color === "brand" ? "bg-brand-50 text-brand-600" : "bg-slate-100 text-slate-600"} border ${plan.color === "brand" ? "border-brand-100" : "border-slate-200"}`}
                  >
                    <plan.icon size={24} />
                  </div>
                  {plan.popular && (
                    <Badge className="bg-brand-600 text-white border-none font-black text-[10px] items-center px-4 py-1.5 rounded-full tracking-widest">
                      RECOMMENDED
                    </Badge>
                  )}
                </div>
                <CardTitle className="text-h3 font-black">
                  {plan.name}
                </CardTitle>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-display font-black tracking-tighter text-slate-900 leading-none">
                    {plan.price}
                  </span>
                  <span className="text-slate-400 font-black uppercase text-[10px] tracking-widest">
                    / {plan.interval}
                  </span>
                </div>
                <CardDescription className="mt-4 font-black uppercase text-[10px] tracking-widest flex items-center gap-2 text-slate-400">
                  <Users2 size={12} />
                  {plan.subscribers} active users
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3">
                  {plan.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-start gap-3 text-sm font-bold text-slate-600 leading-tight"
                    >
                      <CheckCircle2
                        size={18}
                        className="text-brand-600 flex-shrink-0 mt-0.5"
                      />
                      {feature}
                    </div>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="pt-8 border-t border-slate-100 gap-3">
                <Button
                  variant="outline"
                  className="flex-1 font-black rounded-xl h-11 text-xs uppercase tracking-widest bg-white"
                >
                  <Edit2 size={14} className="mr-2" />
                  Configure
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-11 w-11 text-rose-500 hover:bg-rose-50 border border-transparent hover:border-rose-100 rounded-xl transition-all"
                >
                  <Trash2 size={18} />
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-h3 font-black text-slate-900 tracking-tight">
            Active Plan Inventory
          </h2>
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-100 px-3 py-1 rounded-full">
            {plans.length} Tiers Defined
          </span>
        </div>
        <Card className="border-none shadow-premium overflow-hidden">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="bg-slate-50/50">
                <TableRow className="hover:bg-transparent">
                  <TableHead className="font-black text-slate-400 uppercase text-[10px] tracking-widest pl-7 py-4">
                    Plan Name
                  </TableHead>
                  <TableHead className="font-black text-slate-400 uppercase text-[10px] tracking-widest">
                    Base Price
                  </TableHead>
                  <TableHead className="font-black text-slate-400 uppercase text-[10px] tracking-widest">
                    Interval
                  </TableHead>
                  <TableHead className="font-black text-slate-400 uppercase text-[10px] tracking-widest text-center">
                    Active Users
                  </TableHead>
                  <TableHead className="font-black text-slate-400 uppercase text-[10px] tracking-widest text-right pr-7">
                    Actions
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {plans.map((plan) => (
                  <TableRow
                    key={plan.id}
                    className="group hover:bg-slate-50/50 transition-colors"
                  >
                    <TableCell className="pl-7 py-5">
                      <div className="flex items-center gap-3">
                        <div
                          className={`h-8 w-8 rounded-lg ${plan.color === "brand" ? "bg-brand-50 text-brand-600" : "bg-slate-100 text-slate-600"} flex items-center justify-center border ${plan.color === "brand" ? "border-brand-100" : "border-slate-200"}`}
                        >
                          <plan.icon size={16} />
                        </div>
                        <span className="font-bold text-slate-900 group-hover:text-brand-600 transition-colors">
                          {plan.name}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="font-black text-slate-900 tracking-tight">
                      {plan.price}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="secondary"
                        className="font-black text-[9px] uppercase tracking-widest bg-slate-100 text-slate-500 border-none px-2.5 py-1"
                      >
                        {plan.interval}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-center">
                      <span className="inline-flex items-center gap-1.5 font-bold text-slate-600 text-sm">
                        <Users2 size={14} className="text-slate-400" />{" "}
                        {plan.subscribers}
                      </span>
                    </TableCell>
                    <TableCell className="text-right pr-7">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-9 w-9 text-slate-400 hover:text-brand-600 hover:bg-brand-50 rounded-lg"
                        >
                          <Edit2 size={16} />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-9 w-9 text-rose-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg"
                        >
                          <Trash2 size={16} />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="bg-slate-900 text-white border-none overflow-hidden shadow-premium">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-slate-800 text-brand-400 border border-slate-700">
                <BarChart3 size={20} />
              </div>
              <CardTitle className="text-white text-h4 font-black">
                Revenue Projection
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-slate-400 font-bold text-sm">
              Current growth trajectory:{" "}
              <span className="text-brand-400">+12% MoM</span>
            </p>
            <div className="mt-6 flex flex-wrap items-baseline gap-4">
              <span className="text-display font-black tracking-tighter text-white leading-none">
                $84,320
              </span>
              <div className="flex flex-col">
                <span className="text-brand-400 font-black text-sm uppercase tracking-widest">
                  Target Met
                </span>
                <span className="text-slate-500 font-bold text-[10px] uppercase tracking-widest">
                  Next Month MRR
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-brand-500 text-white border-none overflow-hidden shadow-premium shadow-brand-500/20">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-brand-400 text-white border border-brand-300/30">
                <Cpu size={20} />
              </div>
              <CardTitle className="text-white text-h4 font-black">
                Infrastructure
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between items-end">
                  <span className="text-[10px] font-black uppercase tracking-widest opacity-80">
                    API Gateway
                  </span>
                  <span className="text-sm font-black">78%</span>
                </div>
                <div className="h-2.5 w-full bg-black/10 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "78%" }}
                    className="h-full bg-white rounded-full"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-end">
                  <span className="text-[10px] font-black uppercase tracking-widest opacity-80">
                    Database Nodes
                  </span>
                  <span className="text-sm font-black">42%</span>
                </div>
                <div className="h-2.5 w-full bg-black/10 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "42%" }}
                    className="h-full bg-white rounded-full"
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Create Subscription Plan"
      >
        <div className="space-y-6 p-1">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
              Plan Reference
            </label>
            <Input
              placeholder="e.g. Enterprise Tier"
              className="h-12 border-slate-200 rounded-xl font-bold bg-slate-50 focus:bg-white transition-all shadow-sm"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                Monthly Billing (USD)
              </label>
              <Input
                type="number"
                placeholder="99.00"
                className="h-12 border-slate-200 rounded-xl font-bold bg-slate-50 focus:bg-white transition-all shadow-sm"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                Cycle
              </label>
              <select className="w-full h-12 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-black focus:border-brand-500 focus:bg-white focus-visible:outline-none focus-visible:ring-0 transition-all appearance-none shadow-sm">
                <option>Monthly</option>
                <option>Quarterly</option>
                <option>Yearly</option>
              </select>
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
              Full Service List
            </label>
            <textarea
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-bold focus:border-brand-500 focus:bg-white focus-visible:outline-none focus-visible:ring-0 min-h-[140px] placeholder:text-slate-300 transition-all shadow-sm resize-none"
              placeholder="List core features separated by lines..."
            />
          </div>
          <div className="flex justify-end gap-3 pt-6 pb-2">
            <Button
              variant="ghost"
              onClick={() => setIsModalOpen(false)}
              className="h-12 rounded-xl font-black text-xs uppercase tracking-widest px-8"
            >
              Discard
            </Button>
            <Button
              variant="premium"
              onClick={() => setIsModalOpen(false)}
              className="h-12 rounded-xl px-12 text-sm font-black"
            >
              Launch Tier
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
