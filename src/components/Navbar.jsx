export default function Navbar() {
  return (
    <nav className="w-full fixed top-0 left-0 bg-slate-950/80 backdrop-blur-md border-b border-slate-800 z-50">
      <div className="max-w-7xl mx-auto px-8 py-5 flex justify-between items-center">

        <h1 className="text-3xl font-bold text-green-400">
          🚁 AgroPilot
        </h1>

        <div className="flex gap-8 text-gray-300">
          <a href="#" className="hover:text-green-400 transition">Home</a>
          <a href="#" className="hover:text-green-400 transition">Features</a>
          <a href="#" className="hover:text-green-400 transition">About</a>
          <a href="#" className="hover:text-green-400 transition">Contact</a>
        </div>

        <button className="bg-green-500 hover:bg-green-600 px-5 py-2 rounded-lg font-semibold transition">
          Login
        </button>

      </div>
    </nav>
  );
}