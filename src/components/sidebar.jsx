import {
  FaHome,
  FaMapMarkedAlt,
  FaPlane,
  FaChartBar,
  FaCog,
} from "react-icons/fa";

export default function Sidebar() {
  const menu = [
    { icon: <FaHome />, title: "Dashboard" },
    { icon: <FaMapMarkedAlt />, title: "Farm Map" },
    { icon: <FaPlane />, title: "Missions" },
    { icon: <FaChartBar />, title: "Analytics" },
    { icon: <FaCog />, title: "Settings" },
  ];

  return (
    <aside className="w-72 bg-slate-900 border-r border-slate-800 min-h-screen">

      <div className="p-8">

        <h1 className="text-3xl font-bold text-green-400">
          🚁 AgroPilot
        </h1>

      </div>

      <nav className="px-4">

        {menu.map((item, index) => (
          <button
            key={index}
            className="w-full flex items-center gap-4 p-4 rounded-xl text-gray-300 hover:bg-slate-800 hover:text-green-400 transition mb-2"
          >
            {item.icon}
            {item.title}
          </button>
        ))}

      </nav>

    </aside>
  );
}