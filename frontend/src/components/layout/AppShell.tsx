import { Outlet } from "react-router-dom";
import MainNav from "../navigation/MainNav";

export default function AppShell() {
  return (
    <div className="app-shell">
      <MainNav />
      <main className="page-frame">
        <Outlet />
      </main>
    </div>
  );
}