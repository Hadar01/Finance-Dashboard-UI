import { useApp } from '../context/AppContext';
import { LuSun, LuMoon, LuMenu } from 'react-icons/lu';

const PAGE_META = {
  dashboard:    { title: 'Dashboard',    subtitle: 'Your financial overview' },
  transactions: { title: 'Transactions', subtitle: 'Manage your records' },
  insights:     { title: 'Insights',     subtitle: 'Spending analytics' },
};

export default function Header() {
  const { state, dispatch } = useApp();
  const meta = PAGE_META[state.currentPage] || PAGE_META.dashboard;

  return (
    <header className="header">
      <div className="header-left">
        <button
          className="hamburger"
          onClick={() => dispatch({ type: 'TOGGLE_SIDEBAR' })}
          aria-label="Toggle menu"
        >
          <LuMenu />
        </button>
        <div>
          <div className="header-title">{meta.title}</div>
          <div className="header-subtitle">{meta.subtitle}</div>
        </div>
      </div>

      <div className="header-right">
        {/* Role Toggle — Desktop (buttons) */}
        <div className="role-toggle role-toggle--desktop">
          <button
            className={`role-option ${state.role === 'viewer' ? 'role-option--active' : ''}`}
            onClick={() => dispatch({ type: 'SET_ROLE', payload: 'viewer' })}
          >
            Viewer
          </button>
          <button
            className={`role-option ${state.role === 'admin' ? 'role-option--active' : ''}`}
            onClick={() => dispatch({ type: 'SET_ROLE', payload: 'admin' })}
          >
            Admin
          </button>
        </div>

        {/* Role Toggle — Mobile (select dropdown) */}
        <select
          className="role-select--mobile select-field"
          value={state.role}
          onChange={(e) => dispatch({ type: 'SET_ROLE', payload: e.target.value })}
          aria-label="Switch role"
        >
          <option value="viewer">👁 Viewer</option>
          <option value="admin">🔧 Admin</option>
        </select>

        {/* Theme Toggle */}
        <button
          className={`btn-icon ${state.theme === 'light' ? 'btn-icon--active' : ''}`}
          onClick={() =>
            dispatch({
              type: 'SET_THEME',
              payload: state.theme === 'dark' ? 'light' : 'dark',
            })
          }
          aria-label="Toggle theme"
          title={`Switch to ${state.theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {state.theme === 'dark' ? <LuSun /> : <LuMoon />}
        </button>
      </div>
    </header>
  );
}
