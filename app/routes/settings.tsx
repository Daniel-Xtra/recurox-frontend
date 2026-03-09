import * as React from "react";
import {
  User,
  Shield,
  Bell,
  CreditCard,
  Laptop,
  Save,
  Mail,
  Camera,
  Key,
  Lock,
  Fingerprint,
  ChevronRight,
} from "lucide-react";
import { Button } from "~/components/ui/Button";
import { Input } from "~/components/ui/Input";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "~/components/ui/Card";
import { motion, AnimatePresence } from "framer-motion";

const tabs = [
  { id: "profile", label: "Profile", icon: User },
  { id: "security", label: "Security", icon: Shield },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "billing", label: "Billing", icon: CreditCard },
  { id: "system", label: "System", icon: Laptop },
];

export default function Settings() {
  const [activeTab, setActiveTab] = React.useState("profile");

  return (
    <div className="space-y-10 pb-10">
      <header>
        <motion.h1
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-h1 font-black tracking-tight text-slate-900"
        >
          General Settings
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="text-slate-500 font-medium text-body mt-1"
        >
          Customize your experience and manage global configurations.
        </motion.p>
      </header>

      <div className="flex flex-col lg:flex-row gap-8">
        <aside className="lg:w-72">
          <nav className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible pb-4 lg:pb-0 scrollbar-hide">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-shrink-0 flex items-center justify-between gap-3 px-5 py-3.5 rounded-2xl text-[13px] font-black transition-all group ${
                  activeTab === tab.id
                    ? "bg-slate-900 text-white shadow-lg shadow-slate-200"
                    : "text-slate-500 hover:bg-slate-100/80 hover:text-slate-900"
                }`}
              >
                <div className="flex items-center gap-3">
                  <tab.icon
                    size={18}
                    className={
                      activeTab === tab.id
                        ? "text-white"
                        : "text-slate-400 group-hover:text-slate-900"
                    }
                  />
                  {tab.label}
                </div>
                {activeTab === tab.id && (
                  <ChevronRight
                    size={14}
                    className="hidden lg:block opacity-50"
                  />
                )}
              </button>
            ))}
          </nav>
        </aside>

        <main className="flex-1 min-w-0">
          <AnimatePresence mode="wait">
            {activeTab === "profile" && (
              <motion.div
                key="profile"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <Card className="overflow-hidden border-none shadow-premium">
                  <CardHeader className="bg-slate-50/50 border-b border-slate-100 p-7">
                    <CardTitle className="text-h3 font-black">
                      Account Information
                    </CardTitle>
                    <CardDescription className="text-body-sm font-semibold">
                      Update your personal details and public profile.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-7 space-y-10">
                    <div className="flex flex-col sm:flex-row items-center gap-8 pb-10 border-b border-slate-100">
                      <div className="relative group">
                        <div className="h-28 w-28 rounded-[2.5rem] bg-slate-900 flex items-center justify-center text-white font-black text-3xl shadow-xl border-4 border-white">
                          AD
                        </div>
                        <button className="absolute -bottom-2 -right-2 h-10 w-10 rounded-2xl bg-brand-600 text-white flex items-center justify-center shadow-lg border-2 border-white hover:scale-110 transition-transform active:scale-95">
                          <Camera size={18} />
                        </button>
                      </div>
                      <div className="flex flex-col gap-1 text-center sm:text-left">
                        <h4 className="font-black text-slate-900 text-h4 tracking-tight">
                          Alex Danvers
                        </h4>
                        <p className="text-[10px] font-black text-brand-600 uppercase tracking-widest bg-brand-50 px-3 py-1 rounded-full w-fit mx-auto sm:mx-0">
                          Platform Admin
                        </p>
                        <p className="text-xs text-slate-400 font-bold mt-2 uppercase tracking-tight">
                          JPG or PNG, max 2MB
                        </p>
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-8">
                      <div className="space-y-3">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                          First Name
                        </label>
                        <Input
                          defaultValue="Alex"
                          className="h-12 border-slate-200 rounded-xl font-bold bg-slate-50 focus:bg-white shadow-sm transition-all"
                        />
                      </div>
                      <div className="space-y-3">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                          Last Name
                        </label>
                        <Input
                          defaultValue="Danvers"
                          className="h-12 border-slate-200 rounded-xl font-bold bg-slate-50 focus:bg-white shadow-sm transition-all"
                        />
                      </div>
                      <div className="space-y-3 sm:col-span-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                          Email Address
                        </label>
                        <div className="relative">
                          <Mail
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            size={18}
                          />
                          <Input
                            defaultValue="alex@recurox.com"
                            className="h-12 pl-12 border-slate-200 rounded-xl font-bold bg-slate-50 focus:bg-white shadow-sm transition-all"
                          />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="bg-slate-50/50 flex flex-col sm:flex-row justify-end gap-3 p-7 border-t border-slate-100">
                    <Button
                      variant="ghost"
                      className="font-black text-xs uppercase tracking-widest px-8"
                    >
                      Reset Defaults
                    </Button>
                    <Button
                      variant="premium"
                      className="px-10 h-12 flex gap-2 font-black text-sm shadow-brand-500/20"
                    >
                      <Save size={18} /> Save Changes
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            )}

            {activeTab === "security" && (
              <motion.div
                key="security"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <Card className="overflow-hidden border-none shadow-premium">
                  <CardHeader className="bg-slate-50/50 border-b border-slate-100 p-7">
                    <CardTitle className="text-h3 font-black">
                      Security
                    </CardTitle>
                    <CardDescription className="text-body-sm font-semibold">
                      Manage your passwords and two-factor settings.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-7 space-y-10">
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 p-6 rounded-[2rem] bg-slate-50 border border-slate-100 shadow-sm">
                      <div className="flex items-start gap-5">
                        <div className="p-4 rounded-2xl bg-white text-slate-900 shadow-sm border border-slate-100">
                          <Lock size={24} />
                        </div>
                        <div>
                          <h5 className="font-black text-slate-900 text-lg tracking-tight">
                            Change Password
                          </h5>
                          <p className="text-sm font-bold text-slate-500 mt-1 leading-relaxed">
                            Ensure your account is using a long, random password
                            to stay secure.
                          </p>
                        </div>
                      </div>
                      <Button
                        variant="outline"
                        className="w-full md:w-auto h-11 px-8 font-black text-xs uppercase tracking-widest bg-white shadow-sm"
                      >
                        <Key size={16} className="mr-2" /> Update Password
                      </Button>
                    </div>

                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 p-6 rounded-[2rem] bg-brand-50 border border-brand-100 shadow-sm">
                      <div className="flex items-start gap-5">
                        <div className="p-4 rounded-2xl bg-white text-brand-600 shadow-sm border border-brand-100">
                          <Fingerprint size={24} />
                        </div>
                        <div>
                          <h5 className="font-black text-slate-900 text-lg tracking-tight">
                            Two-Factor Auth
                          </h5>
                          <p className="text-sm font-bold text-slate-600 mt-1 leading-relaxed">
                            Add an extra layer of security to your account.
                          </p>
                        </div>
                      </div>
                      <Button
                        variant="premium"
                        className="w-full md:w-auto h-11 px-10 font-black text-xs uppercase tracking-widest shadow-brand-500/20"
                      >
                        Enable 2FA
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {activeTab === "notifications" && (
              <motion.div
                key="notifications"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="p-16 border-none rounded-[3rem] flex flex-col items-center text-center gap-6 bg-white shadow-premium"
              >
                <div className="p-8 rounded-[2.5rem] bg-slate-50 text-slate-300 border border-slate-100 shadow-inner">
                  <Bell size={48} />
                </div>
                <div>
                  <h3 className="text-h3 font-black text-slate-900">
                    Notification Hub
                  </h3>
                  <p className="text-slate-500 font-bold max-w-sm mt-3 leading-relaxed">
                    Manage how you receive alerts for billing, customer
                    activity, and system updates.
                  </p>
                </div>
                <Button
                  variant="outline"
                  className="mt-4 h-12 px-10 font-black text-xs uppercase tracking-widest bg-white border-slate-200"
                >
                  Configure Channels
                </Button>
              </motion.div>
            )}

            {["billing", "system"].includes(activeTab) && (
              <motion.div
                key="placeholder"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-24 text-center"
              >
                <div className="h-20 w-20 rounded-full bg-slate-50 flex items-center justify-center mx-auto text-slate-200 border border-slate-100 mb-6">
                  <Shield size={32} />
                </div>
                <span className="font-black text-slate-300 uppercase tracking-[0.2em] text-xs">
                  Module coming soon
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
