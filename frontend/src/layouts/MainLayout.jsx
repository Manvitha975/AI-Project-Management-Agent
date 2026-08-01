import Sidebar from "../components/dashboard/Sidebar";
import Header from "../components/dashboard/Header";

export default function MainLayout({ children }) {
  return (
    <div className="min-h-screen bg-slate-100 flex">

      <Sidebar />

      <div className="flex-1 flex flex-col">

        <Header />

        <main className="flex-1 overflow-auto p-6">

          {children}

        </main>

      </div>

    </div>
  );
}