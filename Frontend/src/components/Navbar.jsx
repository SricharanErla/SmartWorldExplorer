import { NavLink } from "react-router-dom";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/explore-destinations", label: "Explore" },
  { to: "/route-planner", label: "Route Planner" },
  { to: "/hotels", label: "Hotels" },
  { to: "/restaurants", label: "Restaurants" },
  { to: "/trip-planner", label: "Trip Planner" },
  { to: "/budget-calculator", label: "Budget" },
  { to: "/saved-trips", label: "Saved Trips" },
  { to: "/user-profile", label: "Profile" },
  { to: "/admin-dashboard", label: "Admin" },
  { to: "/login", label: "Login" }
];

function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-orange-100 bg-white/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-8">
        <NavLink to="/" className="inline-flex items-center gap-2 text-lg font-bold text-brand-ink">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-brand-coral" />
          SmartWorld
        </NavLink>

        <nav className="flex flex-wrap items-center gap-2 md:gap-3">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                [
                  "rounded-full px-3 py-1.5 text-sm font-medium transition",
                  isActive
                    ? "bg-brand-ink text-white"
                    : "text-slate-600 hover:bg-orange-100 hover:text-brand-ink"
                ].join(" ")
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
