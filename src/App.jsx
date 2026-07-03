import { useState } from "react";

function App() {
  const [yearly, setYearly] = useState(false);

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">
      <div className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-xl transition-all duration-300 hover:shadow-2xl">

        <h2 className="text-center text-3xl font-bold text-slate-800">
          Pro Plan
        </h2>

        <p className="mt-2 text-center text-gray-500">
          Perfect for freelancers and small teams.
        </p>

        {/* Price */}
        <div className="my-8 text-center">
          <h1
            key={yearly ? "yearly" : "monthly"}
            className="text-5xl font-bold text-slate-800 transition-all duration-300 ease-in-out"
          >
            ${yearly ? 190 : 19}
          </h1>

          <p className="mt-2 text-gray-500">
            {yearly ? "per year" : "per month"}
          </p>

          {yearly && (
            <p className="mt-2 font-medium text-green-600">
              Save 17% with annual billing 🎉
            </p>
          )}
        </div>

        {/* Toggle */}
        <div className="mb-8 flex items-center justify-center gap-4">

          <span
            className={`transition ${
              !yearly
                ? "font-semibold text-blue-600"
                : "text-gray-500"
            }`}
          >
            Monthly
          </span>

          <button
            role="switch"
            aria-checked={yearly}
            aria-label="Toggle pricing"
            onClick={() => setYearly(!yearly)}
            className={`relative h-8 w-14 rounded-full transition-all duration-300 ${
              yearly ? "bg-blue-600" : "bg-gray-400"
            }`}
          >
            <div
              className={`absolute top-1 h-6 w-6 rounded-full bg-white shadow transition-all duration-300 ${
                yearly ? "left-7" : "left-1"
              }`}
            />
          </button>

          <span
            className={`transition ${
              yearly
                ? "font-semibold text-blue-600"
                : "text-gray-500"
            }`}
          >
            Annually
          </span>

        </div>

        {/* Features */}
        <ul className="space-y-4 text-gray-700">
          <li>✅ Unlimited Projects</li>
          <li>✅ 24/7 Customer Support</li>
          <li>✅ Analytics Dashboard</li>
          <li>✅ Team Collaboration</li>
        </ul>

        {/* Button */}
        <button
          className="mt-8 w-full rounded-xl bg-blue-600 py-3 font-semibold text-white transition-all duration-300 hover:bg-blue-700 hover:scale-[1.02] active:scale-95"
        >
          Get Started
        </button>

      </div>
    </div>
  );
}

export default App;