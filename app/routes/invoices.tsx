import * as React from "react";
import {
  Search,
  FileText,
  Send,
  MoreHorizontal,
  ArrowUpRight,
  Clock,
  User,
  Hash,
  FileDown as Download,
  Filter,
} from "lucide-react";
import { Link } from "react-router";
import { cn } from "~/lib/utils";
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
import { StatusBadge } from "~/components/ui/StatusBadge";
import { Card, CardContent } from "~/components/ui/Card";
import { Pagination } from "~/components/ui/Pagination";
import { motion } from "framer-motion";

const invoices = [
  {
    id: "INV-8492",
    customer: "Olivia Brown",
    email: "olivia@example.com",
    amount: "$89.10",
    status: "Paid",
    date: "Dec 12, 2023",
  },
  {
    id: "INV-8493",
    customer: "Jackson Lee",
    email: "jackson@example.com",
    amount: "$150.00",
    status: "Pending",
    date: "Dec 15, 2023",
  },
  {
    id: "INV-8494",
    customer: "Sophia Chen",
    email: "sophia@example.com",
    amount: "$500.00",
    status: "Overdue",
    date: "Dec 05, 2023",
  },
  {
    id: "INV-8495",
    customer: "Liam Wilson",
    email: "liam@example.com",
    amount: "$25.00",
    status: "Paid",
    date: "Nov 28, 2023",
  },
  {
    id: "INV-8496",
    customer: "Emma Davis",
    email: "emma@example.com",
    amount: "$99.99",
    status: "Unpaid",
    date: "Jan 02, 2024",
  },
];

export default function Invoices() {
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
            Invoices
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="text-slate-500 font-medium text-body mt-1"
          >
            Review billing history and manage payment collection.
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
          >
            <Send size={16} /> Create Invoice
          </Button>
        </motion.div>
      </header>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-white border-none shadow-premium">
          <CardContent className="pt-7">
            <div className="flex flex-col">
              <span className="text-h3 font-black text-slate-900 tracking-tight">
                $84,230
              </span>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">
                Total Collected
              </span>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white border-none shadow-premium">
          <CardContent className="pt-7">
            <div className="flex flex-col">
              <span className="text-h3 font-black text-slate-900 tracking-tight">
                $12,450
              </span>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">
                Pending Invoices
              </span>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white border-none shadow-premium">
          <CardContent className="pt-7">
            <div className="flex flex-col">
              <span className="text-h3 font-black text-rose-500 tracking-tight">
                $3,840
              </span>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">
                Overdue Volume
              </span>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white border-none shadow-premium">
          <CardContent className="pt-7">
            <div className="flex flex-col">
              <span className="text-h3 font-black text-amber-500 tracking-tight">
                1.2%
              </span>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">
                Failure Rate
              </span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="overflow-hidden border-none shadow-premium">
        <div className="p-6 border-b border-slate-100 bg-white flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full max-w-sm group">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 group-focus-within:text-brand-500 transition-colors" />
            <Input
              placeholder="Search invoices..."
              className="pl-11 h-11 bg-slate-50 border-slate-200/50 focus-visible:ring-brand-500 transition-all rounded-xl font-medium text-sm"
            />
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <Button
              variant="outline"
              className="gap-2 bg-white flex-1 sm:flex-none h-10 px-4 text-sm font-bold"
            >
              <Filter size={16} /> Filter
            </Button>
            <Button
              variant="outline"
              className="gap-2 bg-white flex-1 sm:flex-none h-10 px-4 text-sm font-bold"
            >
              <Download size={16} /> Export
            </Button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-slate-50/50">
              <TableRow className="hover:bg-transparent">
                <TableHead className="font-black text-slate-400 uppercase text-[10px] tracking-widest pl-7 py-4">
                  Invoice ID
                </TableHead>
                <TableHead className="font-black text-slate-400 uppercase text-[10px] tracking-widest">
                  Customer
                </TableHead>
                <TableHead className="font-black text-slate-400 uppercase text-[10px] tracking-widest hidden sm:table-cell">
                  Amount
                </TableHead>
                <TableHead className="font-black text-slate-400 uppercase text-[10px] tracking-widest">
                  Status
                </TableHead>
                <TableHead className="font-black text-slate-400 uppercase text-[10px] tracking-widest text-right">
                  Due Date
                </TableHead>
                <TableHead className="font-black text-slate-400 uppercase text-[10px] tracking-widest text-right pr-7">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoices.map((invoice) => (
                <TableRow
                  key={invoice.id}
                  className="group hover:bg-slate-50/50 transition-colors"
                >
                  <TableCell className="pl-7 py-5">
                    <div className="flex items-center gap-2.5">
                      <div className="relative">
                        <div className="h-8 w-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500 border border-slate-200">
                          <FileText size={16} />
                        </div>
                        {invoice.status === "Unpaid" && (
                          <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-500 border border-white"></span>
                          </span>
                        )}
                      </div>
                      <span className="font-black text-slate-900 group-hover:text-brand-600 transition-colors text-sm tracking-tighter uppercase">
                        {invoice.id}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Link to="/customers" className="flex flex-col group/link">
                      <span className="font-bold text-slate-900 group-hover/link:text-brand-600 transition-colors text-sm flex items-center gap-1.5">
                        {invoice.customer}{" "}
                        <ArrowUpRight
                          size={14}
                          className="opacity-0 group-hover/link:opacity-100 transition-opacity"
                        />
                      </span>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tight hidden lg:block">
                        {invoice.email}
                      </span>
                    </Link>
                  </TableCell>
                  <TableCell className="font-black text-slate-900 tracking-tight text-sm hidden sm:table-cell">
                    {invoice.amount}
                  </TableCell>
                  <TableCell>
                    <StatusBadge
                      status={invoice.status}
                      className={cn(
                        invoice.status === "Paid" &&
                          "bg-emerald-50 text-emerald-600 border-emerald-100",
                        invoice.status === "Overdue" &&
                          "bg-rose-50 text-rose-600 border-rose-100",
                        invoice.status === "Unpaid" &&
                          "bg-amber-50 text-amber-600 border-amber-100",
                      )}
                    />
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex flex-col items-end gap-1">
                      <div className="flex items-center gap-1.5 text-slate-900 font-bold text-sm tracking-tight text-right">
                        {invoice.date}
                      </div>
                      {invoice.status === "Overdue" && (
                        <div className="flex items-center gap-1 text-[9px] font-black text-rose-500 uppercase tracking-widest">
                          <Clock size={10} /> Overdue by 4d
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="text-right pr-7">
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-9 w-9 text-slate-400 hover:text-brand-600 hover:bg-brand-50 rounded-lg group/dl"
                      >
                        <Download
                          size={16}
                          className="group-hover/dl:scale-110 transition-transform"
                        />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-9 w-9 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-lg"
                      >
                        <MoreHorizontal size={18} />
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
            totalPages={12}
            totalItems={120}
            pageSize={10}
            onPageChange={setCurrentPage}
          />
        </div>
      </Card>
    </div>
  );
}
