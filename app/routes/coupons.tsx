import * as React from "react";
import {
  Plus,
  Tag,
  Copy,
  MoreHorizontal,
  Trash2,
  TrendingUp,
  Users,
  Calendar,
  Sparkles,
  RefreshCcw,
  Search,
  ExternalLink,
} from "lucide-react";
import { Button } from "~/components/ui/Button";
import { Input } from "~/components/ui/Input";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "~/components/ui/Table";
import { Modal } from "~/components/ui/Modal";
import { Badge } from "~/components/ui/Badge";
import { Card, CardContent } from "~/components/ui/Card";
import { Pagination } from "~/components/ui/Pagination";
import { motion } from "framer-motion";

const coupons = [
  {
    id: "cp_1",
    code: "WELCOME20",
    discount: "20% Off",
    expiry: "Dec 31, 2024",
    usage: "45/100",
    active: true,
  },
  {
    id: "cp_2",
    code: "BLACKFRIDAY",
    discount: "50% Off",
    expiry: "Nov 30, 2024",
    usage: "120/500",
    active: true,
  },
  {
    id: "cp_3",
    code: "WINTER15",
    discount: "$15.00 Off",
    expiry: "Mar 20, 2024",
    usage: "88/200",
    active: false,
  },
];

export default function Coupons() {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [currentPage, setCurrentPage] = React.useState(1);

  return (
    <div className="space-y-10 pb-10">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <motion.h1
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-h1 font-black tracking-tight text-slate-900"
          >
            Marketing Coupons
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="text-slate-500 font-medium text-body mt-1"
          >
            Boost your conversion rates with dynamic discount codes.
          </motion.p>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <Button
            variant="premium"
            className="gap-2 h-10 px-6 text-sm font-bold shadow-brand-500/20"
            onClick={() => setIsModalOpen(true)}
          >
            <Plus size={16} /> Create Coupon
          </Button>
        </motion.div>
      </header>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="bg-white border-none shadow-premium">
          <CardContent className="pt-7">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-2xl bg-slate-50 text-slate-600 flex items-center justify-center font-black border border-slate-100">
                <Tag size={24} />
              </div>
              <div className="flex flex-col">
                <span className="text-h3 font-black text-slate-900 tracking-tight">
                  842
                </span>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-0.5">
                  Active Redemptions
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white border-none shadow-premium">
          <CardContent className="pt-7">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center font-black border border-brand-100">
                <TrendingUp size={24} />
              </div>
              <div className="flex flex-col">
                <span className="text-h3 font-black text-slate-900 tracking-tight">
                  $18,430
                </span>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-0.5">
                  Revenue Driven
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white border-none shadow-premium">
          <CardContent className="pt-7">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-black border border-emerald-100">
                <Users size={24} />
              </div>
              <div className="flex flex-col">
                <span className="text-h3 font-black text-slate-900 tracking-tight">
                  14.2%
                </span>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-0.5">
                  Conv. Lift
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="overflow-hidden border-none shadow-premium">
        <div className="p-6 border-b border-slate-100 bg-white flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full max-w-sm group">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 group-focus-within:text-brand-500 transition-colors" />
            <Input
              placeholder="Search by code..."
              className="pl-11 h-11 bg-slate-50 border-slate-200/50 focus-visible:ring-brand-500 transition-all rounded-xl font-medium text-sm"
            />
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="hidden sm:flex gap-2 text-brand-600 font-black hover:bg-brand-50 text-xs"
          >
            Show Analytics <ExternalLink size={14} />
          </Button>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-slate-50/50">
              <TableRow className="hover:bg-transparent">
                <TableHead className="font-black text-slate-400 uppercase text-[10px] tracking-widest pl-7 py-4">
                  Promotional Code
                </TableHead>
                <TableHead className="font-black text-slate-400 uppercase text-[10px] tracking-widest">
                  Discount
                </TableHead>
                <TableHead className="font-black text-slate-400 uppercase text-[10px] tracking-widest">
                  Usage
                </TableHead>
                <TableHead className="font-black text-slate-400 uppercase text-[10px] tracking-widest hidden lg:table-cell">
                  Expiry
                </TableHead>
                <TableHead className="font-black text-slate-400 uppercase text-[10px] tracking-widest">
                  Status
                </TableHead>
                <TableHead className="text-right pr-7">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {coupons.map((coupon) => (
                <TableRow
                  key={coupon.id}
                  className="group hover:bg-slate-50/50 transition-colors"
                >
                  <TableCell className="pl-7 py-5">
                    <div className="flex items-center gap-3">
                      <div className="relative group/copy">
                        <code className="px-3 py-1.5 bg-slate-900 text-white rounded-lg font-black text-xs tracking-tighter uppercase border border-slate-800 shadow-sm">
                          {coupon.code}
                        </code>
                        <button className="absolute -right-2 -top-2 h-5 w-5 rounded-full bg-slate-900 text-white flex items-center justify-center opacity-0 group-hover/copy:opacity-100 transition-all hover:scale-110 shadow-md">
                          <Copy size={10} />
                        </button>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="font-black text-slate-900 text-sm tracking-tight">
                    {coupon.discount}
                  </TableCell>
                  <TableCell>
                    <div className="w-full max-w-[120px] space-y-2">
                      <div className="flex justify-between text-[9px] text-slate-500 font-black uppercase tracking-widest">
                        <span>{coupon.usage}</span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{
                            width: `${(parseInt(coupon.usage.split("/")[0]) / parseInt(coupon.usage.split("/")[1])) * 100}%`,
                          }}
                          className="h-full bg-brand-600 rounded-full"
                        />
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="hidden lg:table-cell">
                    <div className="flex items-center gap-2 text-slate-700 font-bold text-sm tracking-tight">
                      <Calendar size={14} className="text-slate-400" />{" "}
                      {coupon.expiry}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge
                      className={
                        coupon.active
                          ? "bg-emerald-50 text-emerald-600 border border-emerald-100 font-black text-[9px] uppercase tracking-widest px-2.5 py-1"
                          : "bg-slate-100 text-slate-500 border border-slate-200 font-black text-[9px] uppercase tracking-widest px-2.5 py-1"
                      }
                    >
                      {coupon.active ? "Active" : "Disabled"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right pr-7">
                    <div className="flex items-center justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-9 w-9 text-slate-400 hover:text-brand-600 hover:bg-brand-50 rounded-lg transition-colors"
                      >
                        <MoreHorizontal size={18} />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-9 w-9 text-rose-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                      >
                        <Trash2 size={18} />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="border-t border-slate-100 p-4">
          <Pagination
            currentPage={currentPage}
            totalPages={3}
            totalItems={24}
            pageSize={10}
            onPageChange={setCurrentPage}
          />
        </div>
      </Card>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="New Campaign Coupon"
      >
        <div className="space-y-6 p-2">
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 flex items-start gap-4">
            <div className="p-2 rounded-xl bg-brand-50 text-brand-600 border border-brand-100">
              <Sparkles size={20} />
            </div>
            <div>
              <p className="text-[10px] font-black text-brand-600 uppercase tracking-widest">
                Promotion Logic
              </p>
              <p className="text-sm font-bold text-slate-600 mt-1 leading-relaxed">
                Coupons with 20% or more discount see 3x higher redemption rates
                during holidays.
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
              Campaign Code
            </label>
            <div className="flex gap-2">
              <Input
                placeholder="e.g. SAVE20"
                className="uppercase font-black text-lg h-12 border-slate-200 rounded-xl tracking-widest placeholder:tracking-normal placeholder:font-bold shadow-sm focus:bg-white transition-all bg-slate-50"
              />
              <Button
                variant="outline"
                className="h-12 border-slate-200 rounded-xl font-bold bg-white gap-2 px-6"
              >
                <RefreshCcw size={16} /> Random
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                Discount (%)
              </label>
              <Input
                type="number"
                placeholder="20"
                className="h-12 border-slate-200 rounded-xl font-black bg-slate-50 focus:bg-white shadow-sm transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                Total Limit
              </label>
              <Input
                type="number"
                placeholder="100"
                className="h-12 border-slate-200 rounded-xl font-black bg-slate-50 focus:bg-white shadow-sm transition-all"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-6">
            <Button
              variant="ghost"
              onClick={() => setIsModalOpen(false)}
              className="h-12 rounded-xl font-black text-xs uppercase tracking-widest"
            >
              Cancel
            </Button>
            <Button
              variant="premium"
              onClick={() => setIsModalOpen(false)}
              className="h-12 rounded-xl px-12 text-sm font-black shadow-brand-500/20"
            >
              Launch Campaign
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
