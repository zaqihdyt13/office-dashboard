import { useLocation } from "react-router-dom";
import useAuth from "../../contexts/useAuth.js";

const Header = ({ onMenuClick }) => {
  const { user } = useAuth();
  const location = useLocation();

  const pageTitles = {
    "/dashboard": "Dashboard",
    "/component-library": "Component Library",
    "/users": "User Management",
  };

  const pageTitle = pageTitles[location.pathname] || "Dashboard";

  return (
    <header className="fixed left-0 right-0 top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 lg:left-64 lg:px-8">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
          aria-label="Open sidebar"
        >
          <span className="text-xl">☰</span>
        </button>

        <h2 className="text-lg font-semibold text-slate-800">{pageTitle}</h2>
      </div>

      <div className="text-right">
        <p className="text-sm font-medium text-slate-700">{user?.name}</p>
        <p className="text-xs text-slate-500">{user?.email}</p>
      </div>
    </header>
  );
};

export default Header;
