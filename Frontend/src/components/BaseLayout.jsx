import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

function BaseLayout() {
  return (
    <div className="min-h-screen text-brand-ink">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 pb-16 pt-8 md:px-8 md:pt-10">
        <Outlet />
      </main>
    </div>
  );
}

export default BaseLayout;
