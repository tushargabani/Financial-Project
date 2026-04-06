import { Link } from "react-router-dom";
import RoleSwitcher from "./RoleSwitcher";

function Layout({ children }) {
  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white">
      
      {/* sidebar */}
      <aside className="hidden md:flex flex-col w-60 bg-gray-900 text-white p-5">
        <h2 className="text-lg font-semibold mb-6">
          Finance
        </h2>

        <nav className="flex flex-col gap-3 text-sm">
          <Link to="/" className="hover:opacity-80">
            Dashboard
          </Link>
          <Link to="/transactions" className="hover:opacity-80">
            Transactions
          </Link>
          <Link to="/insights" className="hover:opacity-80">
            Insights
          </Link>
        </nav>
      </aside>

      <main className="flex-1 p-6">
        
        <div className="flex justify-end mb-6">
          <RoleSwitcher />
        </div>

        {children}
      </main>
    </div>
  );
}

export default Layout;