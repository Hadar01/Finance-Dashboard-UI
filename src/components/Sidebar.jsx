import { useApp } from '../context/AppContext';
import {
  LuLayoutDashboard,
  LuArrowLeftRight,
  LuLightbulb,
} from 'react-icons/lu';

const links = [
  { id: 'dashboard',    label: 'Dashboard',     icon: LuLayoutDashboard, hash: '#/dashboard' },
  { id: 'transactions', label: 'Transactions',  icon: LuArrowLeftRight,  hash: '#/transactions' },
  { id: 'insights',     label: 'Insights',      icon: LuLightbulb,       hash: '#/insights' },
];

export default function Sidebar() {
  const { state, dispatch } = useApp();

  return (
    <>
      {state.sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => dispatch({ type: 'CLOSE_SIDEBAR' })}
        />
      )}

      <aside className={`sidebar ${state.sidebarOpen ? 'open' : ''}`}>
        {/* Brand */}
        <div className="sidebar-brand">
          <div className="sidebar-brand-icon">◈</div>
          <div>
            <h1>Noir Finance</h1>
            <span>Dashboard</span>
          </div>
        </div>

        <div className="sidebar-divider" />

        {/* Navigation */}
        <nav className="sidebar-nav">
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = state.currentPage === link.id;
            return (
              <a
                key={link.id}
                href={link.hash}
                className={`sidebar-link ${isActive ? 'active' : ''}`}
                onClick={() => dispatch({ type: 'CLOSE_SIDEBAR' })}
              >
                <Icon />
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="sidebar-footer">
          © 2026 Noir Finance
        </div>
      </aside>
    </>
  );
}
