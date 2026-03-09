import * as React from "react";
import {
  Search,
  Filter,
  Mail,
  MoreHorizontal,
  UserPlus,
  ArrowUpRight,
  Download,
  Phone,
  Globe,
  MoreVertical,
  Activity,
  History,
  CreditCard as CardIcon,
  Shield,
  Clock,
  ChevronRight,
} from "lucide-react";
import { Link } from "react-router";
import { Modal } from "~/components/ui/Modal";
import { Input } from "~/components/ui/Input";
import { Button } from "~/components/ui/Button";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "~/components/ui/Table";
import { StatusBadge } from "~/components/ui/StatusBadge";
import { Badge } from "~/components/ui/Badge";
import { Card, CardContent } from "~/components/ui/Card";
import { Pagination } from "~/components/ui/Pagination";
import { motion } from "framer-motion";

const customersData = [
  {
    id: "cus_8901",
    name: "Olivia Brown",
    email: "olivia@example.com",
    subscription: "Pro Plan",
    status: "Active",
    joined: "Oct 12, 2023",
    spend: "$1,240.00",
    avatar: "OB",
  },
  {
    id: "cus_8902",
    name: "Jackson Lee",
    email: "jackson@example.com",
    subscription: "Business",
    status: "Active",
    joined: "Nov 05, 2023",
    spend: "$4,500.00",
    avatar: "JL",
  },
  {
    id: "cus_8903",
    name: "Sophia Chen",
    email: "sophia@example.com",
    subscription: "Pro Plan",
    status: "Canceled",
    joined: "Sep 20, 2023",
    spend: "$890.00",
    avatar: "SC",
  },
  {
    id: "cus_8904",
    name: "Liam Wilson",
    email: "liam@example.com",
    subscription: "Free Tier",
    status: "Active",
    joined: "Jan 15, 2024",
    spend: "$0.00",
    avatar: "LW",
  },
  {
    id: "cus_8905",
    name: "Emma Davis",
    email: "emma@example.com",
    subscription: "Business",
    status: "Pending",
    joined: "Feb 02, 2024",
    spend: "$250.00",
    avatar: "ED",
  },
  {
    id: "cus_8906",
    name: "Noah Miller",
    email: "noah@example.com",
    subscription: "Enterprise",
    status: "Active",
    joined: "Dec 22, 2023",
    spend: "$12,400.00",
    avatar: "NM",
  },
];

export default function Customers() {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [currentPage, setCurrentPage] = React.useState(1);
  const [selectedCustomer, setSelectedCustomer] = React.useState<
    (typeof customersData)[0] | null
  >(null);

  const filteredCustomers = customersData.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.email.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="space-y-10 pb-10">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <motion.h1
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-h1 font-black tracking-tight text-slate-900"
          >
            Customers
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="text-slate-500 font-medium text-body mt-1"
          >
            Monitor and manage your global customer base.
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
            <Download size={16} />
            Export CSV
          </Button>
          <Button
            variant="premium"
            className="gap-2 h-10 px-6 text-sm font-bold"
          >
            <UserPlus size={16} />
            Add Customer
          </Button>
        </motion.div>
      </header>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="bg-white border-none shadow-premium">
          <CardContent className="pt-7">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-2xl bg-slate-50 text-slate-900 flex items-center justify-center font-black border border-slate-100">
                1K
              </div>
              <div className="flex flex-col">
                <span className="text-h3 font-black text-slate-900 tracking-tight">
                  1,240
                </span>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  Total Accounts
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white border-none shadow-premium">
          <CardContent className="pt-7">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center font-black border border-brand-100">
                92%
              </div>
              <div className="flex flex-col">
                <span className="text-h3 font-black text-slate-900 tracking-tight">
                  Active
                </span>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  Retention Rate
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white border-none shadow-premium">
          <CardContent className="pt-7">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-black border border-emerald-100">
                LTV
              </div>
              <div className="flex flex-col">
                <span className="text-h3 font-black text-slate-900 tracking-tight">
                  $2,450
                </span>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  Average Value
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="overflow-hidden border-none shadow-premium">
        <div className="p-6 border-b border-slate-100 bg-white flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full max-w-md group">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 group-focus-within:text-brand-500 transition-colors" />
            <Input
              placeholder="Search by name, email, or ID..."
              className="pl-11 h-11 bg-slate-50 border-slate-200/50 focus-visible:ring-brand-500 transition-all rounded-xl font-medium text-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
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
              variant="ghost"
              size="icon"
              className="text-slate-400 h-10 w-10"
            >
              <MoreVertical size={20} />
            </Button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-slate-50/50">
              <TableRow className="hover:bg-transparent">
                <TableHead className="font-black text-slate-400 uppercase text-[10px] tracking-widest pl-7 py-4">
                  Customer Details
                </TableHead>
                <TableHead className="font-black text-slate-400 uppercase text-[10px] tracking-widest hidden sm:table-cell">
                  Plan
                </TableHead>
                <TableHead className="font-black text-slate-400 uppercase text-[10px] tracking-widest">
                  Status
                </TableHead>
                <TableHead className="font-black text-slate-400 uppercase text-[10px] tracking-widest hidden lg:table-cell">
                  Total Spend
                </TableHead>
                <TableHead className="font-black text-slate-400 uppercase text-[10px] tracking-widest text-right pr-7">
                  Joined
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCustomers.map((customer) => (
                <TableRow
                  key={customer.id}
                  className="group hover:bg-slate-50/50 transition-colors cursor-pointer"
                  onClick={() => setSelectedCustomer(customer)}
                >
                  <TableCell className="pl-7 py-5">
                    <div className="flex items-center gap-4">
                      <div className="h-11 w-11 rounded-xl bg-slate-900 text-white flex items-center justify-center font-black text-xs shadow-md border border-slate-800">
                        {customer.avatar}
                      </div>
                      <div className="flex flex-col">
                        <span className="font-bold text-slate-900 group-hover:text-brand-600 transition-colors text-sm">
                          {customer.name}
                        </span>
                        <div className="flex items-center gap-2 mt-0.5">
                          <Mail size={12} className="text-slate-400" />
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">
                            {customer.email}
                          </span>
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <Badge
                      variant="secondary"
                      className="font-black text-[9px] uppercase tracking-widest bg-slate-100 text-slate-600 border-none px-2.5 py-1"
                    >
                      {customer.subscription}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={customer.status} />
                  </TableCell>
                  <TableCell className="font-black text-slate-900 tracking-tight text-sm hidden lg:table-cell">
                    {customer.spend}
                  </TableCell>
                  <TableCell className="text-right pr-7">
                    <div className="flex flex-col items-end gap-1">
                      <span className="text-slate-900 font-bold text-sm tracking-tight">
                        {customer.joined}
                      </span>
                      <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">
                        ID: {customer.id}
                      </span>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {filteredCustomers.length === 0 ? (
          <div className="py-20 text-center flex flex-col items-center gap-3">
            <div className="h-16 w-16 rounded-3xl bg-slate-50 flex items-center justify-center text-slate-300 border border-slate-100">
              <Search size={32} />
            </div>
            <div>
              <p className="text-slate-900 font-black">No customers found</p>
              <p className="text-slate-500 text-sm font-medium mt-1">
                Try adjusting your search filters.
              </p>
            </div>
          </div>
        ) : (
          <div className="border-t border-slate-100 p-4">
            <Pagination
              currentPage={currentPage}
              totalPages={5}
              totalItems={filteredCustomers.length}
              pageSize={filteredCustomers.length}
              onPageChange={setCurrentPage}
            />
          </div>
        )}
      </Card>

      <Modal
        isOpen={!!selectedCustomer}
        onClose={() => setSelectedCustomer(null)}
        title="Customer Intelligence"
      >
        {selectedCustomer && (
          <div className="space-y-8 p-1">
            <div className="flex items-center gap-6 pb-6 border-b border-slate-100">
              <div className="h-16 w-16 rounded-2xl bg-slate-900 text-white flex items-center justify-center font-black text-xl shadow-lg border border-slate-800">
                {selectedCustomer.avatar}
              </div>
              <div className="flex flex-col">
                <h3 className="text-xl font-black text-slate-900 tracking-tight">
                  {selectedCustomer.name}
                </h3>
                <p className="text-sm font-bold text-slate-500 mt-0.5">
                  {selectedCustomer.email}
                </p>
                <div className="mt-2 text-[10px] font-black text-slate-400 uppercase tracking-widest px-2.5 py-1 bg-slate-50 rounded-lg border border-slate-100 w-fit">
                  Account ID: {selectedCustomer.id}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="flex items-center gap-2 mb-2 text-[10px] font-black text-slate-400 uppercase tracking-widest items-center">
                  <Shield size={12} className="text-brand-500" /> Subscription
                </div>
                <div className="font-black text-slate-900">
                  {selectedCustomer.subscription}
                </div>
                <StatusBadge
                  status={selectedCustomer.status}
                  className="mt-2"
                />
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="flex items-center gap-2 mb-2 text-[10px] font-black text-slate-400 uppercase tracking-widest items-center">
                  <Activity size={12} className="text-emerald-500" /> Total
                  Spend
                </div>
                <div className="font-black text-slate-900 text-xl tracking-tight">
                  {selectedCustomer.spend}
                </div>
                <div className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-tight">
                  Lifetime Value
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                Customer Insights
              </h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-3.5 rounded-xl bg-white border border-slate-200 shadow-sm group hover:border-brand-200 transition-colors">
                  <div className="flex items-center gap-3">
                    <History size={16} className="text-brand-600" />
                    <span className="text-sm font-bold text-slate-700">
                      Billing History
                    </span>
                  </div>
                  <ChevronRight size={14} className="text-slate-400" />
                </div>
                <div className="flex items-center justify-between p-3.5 rounded-xl bg-white border border-slate-200 shadow-sm group hover:border-brand-200 transition-colors">
                  <div className="flex items-center gap-3">
                    <CardIcon size={16} className="text-brand-600" />
                    <span className="text-sm font-bold text-slate-700">
                      Payment Methods
                    </span>
                  </div>
                  <ChevronRight size={14} className="text-slate-400" />
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button
                variant="ghost"
                onClick={() => setSelectedCustomer(null)}
                className="h-11 rounded-xl font-black text-xs uppercase tracking-widest"
              >
                Close
              </Button>
              <Button
                variant="premium"
                className="h-11 rounded-xl px-10 text-sm font-black"
              >
                Manage Access
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
