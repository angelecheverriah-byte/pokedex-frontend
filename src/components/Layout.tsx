import { Outlet, Link, useLocation } from "react-router-dom";
import { useTeam } from "../context/TeamContext";

const Layout = () => {
  const { team } = useTeam();
  const location = useLocation();

  const navItems = [
    { path: "/", label: "Pokédex", icon: "🐾" },
    { path: "/team", label: "Mi Equipo", icon: "⭐", count: team.length },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* Navbar / Sidebar */}
      <nav className="bg-white w-full md:w-64 md:min-h-screen shadow-2xl z-10 p-6 flex flex-col">
        <div className="mb-10">
          <h2 className="text-2xl font-black text-blue-600 tracking-tighter">
            POKÉ-TALANA
          </h2>
          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">
            Master Challenge
          </p>
        </div>

        <div className="flex md:flex-col gap-2 flex-1">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center justify-between p-4 rounded-2xl font-bold transition-all ${
                location.pathname === item.path
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-200"
                  : "text-gray-500 hover:bg-blue-50 hover:text-blue-500"
              }`}
            >
              <div className="flex items-center gap-3">
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </div>
              {item.count !== undefined && (
                <span
                  className={`text-xs px-2 py-1 rounded-lg ${location.pathname === item.path ? "bg-white/20" : "bg-gray-100"}`}
                >
                  {item.count}
                </span>
              )}
            </Link>
          ))}
        </div>

        <div className="mt-auto pt-6 text-[10px] text-gray-300 font-medium text-center">
          Hecho con ❤️ para la prueba técnica
        </div>
      </nav>

      {/* Contenido Principal */}
      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
