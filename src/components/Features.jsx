import {
  FaMapMarkedAlt,
  FaPlane,
  FaSatelliteDish,
  FaLeaf
} from "react-icons/fa";

export default function Features() {

  const features = [
    {
      icon: <FaMapMarkedAlt size={40} />,
      title: "Mission Planning",
      text: "Draw farm boundaries and automatically generate flight paths."
    },
    {
      icon: <FaPlane size={40} />,
      title: "Drone Control",
      text: "Monitor battery, speed, altitude and spray level in real time."
    },
    {
      icon: <FaSatelliteDish size={40} />,
      title: "Live Telemetry",
      text: "Receive live drone data from anywhere."
    },
    {
      icon: <FaLeaf size={40} />,
      title: "AI Crop Analysis",
      text: "Analyze crop health and improve spraying efficiency."
    }
  ];

  return (
    <section className="bg-slate-900 py-24">

      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-5xl text-center font-bold text-white mb-16">
          Powerful Features
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {features.map((feature, index) => (

            <div
              key={index}
              className="bg-slate-800 rounded-2xl p-8 hover:scale-105 transition"
            >

              <div className="text-green-400 mb-5">
                {feature.icon}
              </div>

              <h3 className="text-2xl font-bold text-white mb-3">
                {feature.title}
              </h3>

              <p className="text-gray-400">
                {feature.text}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}