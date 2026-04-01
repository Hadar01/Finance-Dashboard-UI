import { useApp } from './context/AppContext';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import Insights from './pages/Insights';

const pages = {
  dashboard: Dashboard,
  transactions: Transactions,
  insights: Insights,
};

export default function App() {
  const { state } = useApp();
  const Page = pages[state.currentPage] || Dashboard;

  return (
    <Layout>
      <Page />
    </Layout>
  );
}
