import Sidebar from './Sidebar';
import Header from './Header';

export default function Layout({ children }) {
  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-area">
        <Header />
        <main className="main-content">{children}</main>
      </div>
      <div className="grain" aria-hidden="true" />
    </div>
  );
}
