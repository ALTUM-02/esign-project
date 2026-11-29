import { useNavigate } from "react-router-dom";
import { AtSign, CheckCircle2, Clock3, FileText, LogOut, Mail, ShieldCheck, UserRound } from "lucide-react";
import toast from "react-hot-toast";

import { Avatar, Card, CardHeader, PageHeader } from "../../components/ui";
import Button from "../../components/ui/Button";
import { useAuth } from "../../context/AuthContext";
import { useDocuments } from "../../lib/useDocuments";
import { initials } from "../../lib/format";

const Profile = () => {
  const { user, logout } = useAuth();
  const { documents, loading } = useDocuments();
  const navigate = useNavigate();

  const signed = documents.filter((d) => d.signed).length;
  const hasSignature = Boolean(localStorage.getItem("signature"));

  const handleLogout = () => {
    logout();
    toast.success("You've been signed out");
    navigate("/login");
  };

  const details = [
    { label: "Username", value: user?.username, icon: AtSign },
    { label: "Email address", value: user?.email || "—", icon: Mail },
    { label: "Account type", value: "Personal", icon: UserRound },
  ];

  const stats = [
    { label: "Documents", value: documents.length, icon: FileText, tone: "text-brand-600 bg-brand-50" },
    { label: "Signed", value: signed, icon: CheckCircle2, tone: "text-emerald-600 bg-emerald-50" },
    { label: "Pending", value: documents.length - signed, icon: Clock3, tone: "text-amber-600 bg-amber-50" },
  ];

  return (
    <>
      <PageHeader title="Profile" description="Your account details and activity." />

      {/* Cover + identity */}
      <Card padded={false} className="mb-6 overflow-hidden">
        <div className="bg-grid relative h-32 bg-linear-to-r from-brand-600 via-brand-500 to-violet-600" />
        <div className="flex flex-col gap-4 px-6 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="-mt-10 flex items-end gap-4">
            <div className="rounded-full ring-4 ring-white">
              <Avatar label={initials(user?.username)} size="lg" />
            </div>
            <div className="pb-1">
              <h2 className="text-xl font-bold text-slate-900">{user?.username ?? "…"}</h2>
              <p className="text-sm text-slate-500">{user?.email}</p>
            </div>
          </div>
          <Button variant="secondary" onClick={handleLogout} className="text-rose-600 hover:text-rose-700">
            <LogOut size={17} /> Log out
          </Button>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader title="Account information" />
          <dl className="divide-y divide-slate-100">
            {details.map(({ label, value, icon: Icon }) => (
              <div key={label} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
                <span className="grid size-10 place-items-center rounded-xl bg-slate-100 text-slate-500">
                  <Icon size={18} />
                </span>
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wide text-slate-400">{label}</dt>
                  <dd className="mt-0.5 font-medium text-slate-900">{value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader title="Activity" />
            <div className="grid grid-cols-3 gap-3">
              {stats.map(({ label, value, icon: Icon, tone }) => (
                <div key={label} className="rounded-xl border border-slate-100 p-3 text-center">
                  <span className={`mx-auto grid size-9 place-items-center rounded-lg ${tone}`}>
                    <Icon size={17} />
                  </span>
                  <p className="mt-2 text-xl font-bold text-slate-900">{loading ? "–" : value}</p>
                  <p className="text-xs text-slate-500">{label}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <CardHeader title="Security" />
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3 text-slate-700">
                <ShieldCheck size={18} className="text-emerald-500" />
                Signed in with a secure token
              </li>
              <li className="flex items-center gap-3 text-slate-700">
                <CheckCircle2 size={18} className={hasSignature ? "text-emerald-500" : "text-slate-300"} />
                {hasSignature ? "Signature saved on this device" : "No signature saved yet"}
              </li>
            </ul>
          </Card>
        </div>
      </div>
    </>
  );
};

export default Profile;
