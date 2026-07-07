export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-950 to-slate-900">

      <div className="text-center px-8">

        <p className="text-green-400 font-semibold uppercase tracking-widest">
          Precision Agriculture
        </p>

        <h1 className="text-7xl font-extrabold mt-5">
          The Future of
          <br />
          <span className="text-green-400">
            Smart Farming
          </span>
        </h1>

        <p className="max-w-3xl mx-auto mt-8 text-xl text-gray-400 leading-8">
          AgroPilot is an intelligent drone platform that allows farmers
          to map farms, plan autonomous missions, monitor flights in
          real time and optimize agricultural spraying.
        </p>

        <div className="flex justify-center gap-6 mt-12">

          <button className="bg-green-500 hover:bg-green-600 px-8 py-4 rounded-xl text-lg font-bold transition">
            Launch Dashboard
          </button>

          <button className="border border-green-500 px-8 py-4 rounded-xl hover:bg-green-500 transition">
            Learn More
          </button>

        </div>

      </div>

    </section>
  );
}