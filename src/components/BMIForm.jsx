import { Scale, Ruler, AlertCircle } from "lucide-react";

export default function BMIForm({
  weight,
  height,
  unitSystem,
  setWeight,
  setHeight,
  setUnitSystem,
  calculateBMI,
  resetCalculator,
  result,
  errors,
  setErrors,
}) {
  return (
    <div className="space-y-4">
      <div>
        <label className="block mb-1">Unit System</label>
        <select
          value={unitSystem}
          onChange={(e) => {
            setUnitSystem(e.target.value);
            setWeight("");
            setHeight("");
            setErrors({});
          }}
          className="w-full border rounded p-2 border-gray-400"
        >
          <option value="metric">Metric (kg, cm)</option>
          <option value="imperial">Imperial (lbs, inches)</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block mb-1 flex items-center gap-2">
            <Scale className="w-4 h-4" />
            Weight ({unitSystem === "metric" ? "kg" : "lbs"})
          </label>
          <input
            type="number"
            placeholder={unitSystem === "metric" ? "e.g., 70" : "e.g., 154"}
            value={weight}
            onChange={(e) => {
              setWeight(e.target.value);
              if (errors.weight)
                setErrors((prev) => ({ ...prev, weight: undefined }));
            }}
            className={`w-full border rounded p-2 border-gray-400 ${
              errors.weight ? "border-red-500" : ""
            }`}
          />
          {errors.weight && (
            <p className="text-red-600 text-sm mt-1 flex items-center gap-1">
              <AlertCircle className="w-4 h-4" />
              {errors.weight}
            </p>
          )}
        </div>
        <div>
          <label className="block mb-1 flex items-center gap-2">
            <Ruler className="w-4 h-4" />
            Height ({unitSystem === "metric" ? "cm" : "inches"})
          </label>
          <input
            type="number"
            placeholder={unitSystem === "metric" ? "e.g., 175" : "e.g., 69"}
            value={height}
            onChange={(e) => {
              setHeight(e.target.value);
              if (errors.height)
                setErrors((prev) => ({ ...prev, height: undefined }));
            }}
            className={`w-full border rounded p-2 border-gray-400 ${
              errors.height ? "border-red-500" : ""
            }`}
          />
          {errors.height && (
            <p className="text-red-600 text-sm mt-1 flex items-center gap-1">
              <AlertCircle className="w-4 h-4" />
              {errors.height}
            </p>
          )}
        </div>
      </div>

      <div className="flex gap-3 justify-center">
        <button
          onClick={calculateBMI}
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
          disabled={!weight || !height}
        >
          Calculate BMI
        </button>
        {result && (
          <button
            onClick={resetCalculator}
            className="border px-6 py-2 rounded hover:bg-gray-100"
          >
            Reset
          </button>
        )}
      </div>
    </div>
  );
}
