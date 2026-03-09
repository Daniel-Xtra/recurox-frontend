import * as React from "react";
import { Link, useLocation } from "react-router";
import {
  LayoutDashboard,
  Users,
  CreditCard,
  FileText,
  Tag,
  Settings,
  ChevronLeft,
  ChevronRight,
  Zap,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "../../lib/utils";
import { Button } from "../ui/Button";

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Customers", href: "/customers", icon: Users },
  { name: "Subscriptions", href: "/subscriptions", icon: CreditCard },
  { name: "Invoices", href: "/invoices", icon: FileText },
  { name: "Coupons", href: "/coupons", icon: Tag },
  { name: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar() {
  const [isCollapsed, setIsCollapsed] = React.useState(false);
  const location = useLocation();

  return (
    <motion.div
      initial={false}
      animate={{ width: isCollapsed ? 80 : 256 }}
      className={cn(
        "relative flex flex-col glass border-r bg-white/40 transition-all duration-300 backdrop-blur-xl",
        "z-30 h-full",
      )}
    >
      <div className="flex h-20 items-center px-6">
        <Link
          to="/dashboard"
          className="flex items-center gap-3 font-bold group"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500 text-white shadow-lg shadow-brand-500/20 group-hover:scale-110 transition-transform duration-300">
            <Zap size={22} fill="currentColor" />
          </div>
          {!isCollapsed && (
            <motion.span
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-xl tracking-tight text-slate-900 font-extrabold"
            >
              Recurox
            </motion.span>
          )}
        </Link>
      </div>

      <nav className="flex-1 space-y-2 px-4 py-6">
        {navigation.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <Link
              key={item.name}
              to={item.href}
              className={cn(
                "group relative flex items-center rounded-xl px-3 py-2.5 text-sm font-semibold transition-all duration-200",
                isActive
                  ? "text-brand-600 bg-brand-50/80 shadow-sm"
                  : "text-slate-500 hover:text-slate-900 hover:bg-slate-100/50",
                isCollapsed && "justify-center",
              )}
            >
              <item.icon
                className={cn(
                  "h-5 w-5 flex-shrink-0 transition-all duration-200",
                  isActive
                    ? "text-brand-600"
                    : "text-slate-400 group-hover:text-slate-600 group-hover:scale-110",
                )}
              />
              {!isCollapsed && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="ml-3"
                >
                  {item.name}
                </motion.span>
              )}

              {isActive && (
                <motion.div
                  layoutId="active-pill"
                  className="absolute left-0 w-1 h-6 bg-brand-500 rounded-r-full"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto border-t border-slate-200/50 p-4">
        <Button
          variant="ghost"
          size="icon"
          className="w-full justify-center group hover:bg-brand-50 hover:text-brand-600 rounded-xl py-6"
          onClick={() => setIsCollapsed(!isCollapsed)}
        >
          <AnimatePresence mode="wait">
            {isCollapsed ? (
              <motion.div
                key="right"
                initial={{ opacity: 0, rotate: -180 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 180 }}
              >
                <ChevronRight size={20} />
              </motion.div>
            ) : (
              <motion.div
                key="left"
                initial={{ opacity: 0, rotate: 180 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: -180 }}
                className="flex items-center gap-2"
              >
                <ChevronLeft size={20} />
                <span className="font-bold">Collapse</span>
              </motion.div>
            )}
          </AnimatePresence>
        </Button>
      </div>
    </motion.div>
  );
}
