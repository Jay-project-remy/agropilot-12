export default function FarmInfo({ points }) {
  return (
    <div className="absolute bottom-4 left-4 z-[1000] bg-slate-900 text-white rounded-xl p-4 shadow-xl w-72">

      <h2 className="text-xl font-bold text-green-400 mb-3">
        🌾 Farm Information
      </h2>

      <p>
        Boundary Points:
        <span className="font-bold text-green-400 ml-2">
          {points.length}
        </span>
      </p>

      <p className="mt-2">
        Status:
        <span className="text-blue-400 ml-2">
          {points.length >= 3 ? "Boundary Complete" : "Drawing..."}
        </span>
      </p>

      <p className="mt-2">
        Area:
        <span className="text-yellow-400 ml-2">
          Calculating Soon...
        </span>
      </p>

    </div>
  );
}