import { NavLink } from "react-router-dom";
import {
  FileSignature,
  FileText,
  LayoutDashboard,
  LogOut,
  PenTool,
  UploadCloud,
  UserRound,
  X,
} from "lucide-react";

import { Avatar, Logo } from "../ui";
import { useAuth } from "../../context/AuthContext";
import { cn, initials } from "../../lib/format";

const navigation = [
  {
    section: "Workspace",
    items: [
      { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
      { to: "/documents", label: "Documents", icon: FileText },
      { to: "/upload", label: "Upload", icon: UploadCloud },
    ],
  },
  {
    section: "Signing",
    items: [
      { to: "/sign", label: "Sign a document", icon: FileSignature },
      { to: "/signature", label: "My signature", icon: PenTool },
    ],
  },
  {
    section: "Account",
    items: [{ to: "/profile", label: "Profile", icon: UserRound }],
  },
];

type Props = {
  open: boolean;
  onClose: () => void;
  onLogout: () => void;
};

const Sidebar = ({ open, onClose, onLogout }: Props) => {
  const { user } = useAuth();

  return (
    <>
      {/* Mobile backdrop */}
      <div
        onClick={onClose}
        className={cn(
          "fixed inset-0 z-30 bg-slate-900/40 backdrop-blur-sm transition-opacity lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0"
        )}
      />

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r border-slate-200/80 bg-white transition-transform duration-300 lg:translate-x-0",
          open ? "translate-x-0 shadow-2xl" : "-translate-x-full"
        )}
      >
        <div className="flex h-16 items-center justify-between px-6">
          <Logo to="/dashboard" />
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 lg:hidden"
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 space-y-7 overflow-y-auto px-4 py-6">
          {navigation.map((group) => (
            <div key={group.section}>
              <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                {group.section}
              </p>

              <ul className="space-y-1">
                {group.items.map(({ to, label, icon: Icon }) => (
                  <li key={to}>
                    <NavLink
                      to={to}
                      onClick={onClose}
                      className={({ isActive }) =>
                        cn(
                          "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all",
                          isActive
                            ? "bg-brand-50 text-brand-700"
                            : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                        )
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <Icon
                            size={19}
                            className={cn(
                              "transition-colors",
                              isActive ? "text-brand-600" : "text-slate-400 group-hover:text-slate-600"
                            )}
                          />
                          {label}
                          {isActive && <span className="ml-auto size-1.5 rounded-full bg-brand-600" />}
                        </>
                      )}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="border-t border-slate-100 p-4">
          <div className="flex items-center gap-3 rounded-xl p-2">
            <Avatar label={initials(user?.username)} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-slate-900">
                {user?.username ?? "Loading…"}
              </p>
              <p className="truncate text-xs text-slate-500">{user?.email}</p>
            </div>
            <button
              onClick={onLogout}
              title="Log out"
              aria-label="Log out"
              className="rounded-lg p-2 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
            >
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
