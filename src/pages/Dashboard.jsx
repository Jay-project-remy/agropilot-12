import Sidebar from "../components/Sidebar";
import FarmMap from "../components/FarmMap";

export default function Dashboard() {
  return (
    <div className="flex bg-slate-950 text-white min-h-screen">
      <Sidebar />

      <main className="flex-1">
        <header className="p-8 border-b border-slate-800">
          <h2 className="text-4xl font-bold">Dashboard</h2>

          <p className="text-gray-400 mt-2">
            Welcome to AgroPilot Mission Control
          </p>
        </header>

        <section className="grid lg:grid-cols-4 gap-6 p-8">
          <div className="bg-slate-800 rounded-xl p-6">
            <h3 className="text-gray-400">Connected Drones</h3>
            <p className="text-4xl font-bold mt-2">4</p>
          </div>

          <div className="bg-slate-800 rounded-xl p-6">
            <h3 className="text-gray-400">Today's Missions</h3>
            <p className="text-4xl font-bold mt-2">12</p>
          </div>

          <div className="bg-slate-800 rounded-xl p-6">
            <h3 className="text-gray-400">Area Covered</h3>
            <p className="text-4xl font-bold mt-2">248 ha</p>
          </div>

          <div className="bg-slate-800 rounded-xl p-6">
            <h3 className="text-gray-400">Average Battery</h3>
            <p className="text-4xl font-bold text-green-400 mt-2">87%</p>
          </div>
        </section>

        <section className="px-8 pb-8">
          <div className="bg-slate-800 rounded-xl h-[550px] overflow-hidden">
            <FarmMap />
          </div>
        </section>
      </main>
    </div>
  );
}