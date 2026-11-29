import { Outlet } from "react-router-dom";
import Navbar from "../components/navbar/Navbar";
import { Logo } from "../components/ui";

const MainLayout = () => (
  <div className="flex min-h-screen flex-col bg-white">
    <Navbar />

    <main className="flex-1">
      <Outlet />
    </main>

    <footer className="border-t border-slate-100">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
        <Logo />
        <p className="text-sm text-slate-500">
          © {new Date().getFullYear()} eSign. Sign documents online, securely.
        </p>
      </div>
    </footer>
  </div>
);

export default MainLayout;
