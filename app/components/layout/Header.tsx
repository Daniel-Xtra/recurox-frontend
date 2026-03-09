import * as React from "react";
import {
  Bell,
  Search,
  ChevronDown,
  User,
  LogOut,
  Building,
} from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";

export function Header() {
  return (
    <header className="sticky top-0 z-20 flex h-20 w-full items-center glass border-b px-8 backdrop-blur-xl">
      <div className="flex flex-1 items-center gap-4">
        <div className="relative w-full max-w-sm group">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 group-focus-within:text-brand-500 transition-colors" />
          <Input
            placeholder="Search customers, invoices..."
            className="pl-11 h-11 bg-slate-100/50 border-slate-200/50 focus-visible:ring-brand-500 focus-visible:bg-white transition-all rounded-xl"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-3 px-4 py-2 rounded-xl hover:bg-slate-100/50 transition-colors cursor-pointer border border-transparent hover:border-slate-200/50 group/tenant">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white shadow-sm border border-slate-200 text-brand-600 group-hover/tenant:border-brand-200 transition-colors">
            <Building size={18} />
          </div>
          <div className="hidden sm:flex flex-col">
            <span className="text-sm font-black text-slate-900 leading-none">
              Acme Corp
            </span>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">
              Main Tenant
            </span>
          </div>
          <ChevronDown
            size={14}
            className="text-slate-400 group-hover/tenant:text-brand-500 transition-colors"
          />
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="relative text-slate-500 hover:text-brand-600 hover:bg-brand-50 rounded-xl h-11 w-11 transition-all"
          >
            <Bell size={22} />
            <span className="absolute top-2.5 right-2.5 flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75"></span>
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand-500 border border-white"></span>
            </span>
          </Button>

          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-3 pl-2 pr-1 py-1 rounded-xl hover:bg-slate-100/50 transition-colors cursor-pointer border border-transparent hover:border-slate-200/50 group/profile"
          >
            <div className="hidden md:flex flex-col items-end mr-1">
              <span className="text-sm font-black text-slate-900 leading-none">
                John Doe
              </span>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">
                Administrator
              </span>
            </div>
            <div className="h-10 w-10 rounded-lg bg-slate-900 p-[2px] shadow-lg shadow-slate-200">
              <div className="h-full w-full rounded-[7px] bg-white flex items-center justify-center text-slate-900 text-xs font-black">
                JD
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </header>
  );
}
