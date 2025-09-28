import { CheckCircle2 } from "lucide-react";

export default function BMIResult({ result }) {
  return (
    <div className="bg-white shadow-lg rounded-lg p-6">
      <div className="text-center mb-6 flex justify-center items-center gap-2">
        <CheckCircle2 className="w-6 h-6 text-green-600" />
        <h2 className="text-xl font-bold">Your BMI Result</h2>
      </div>

      <div className="text-center mb-4">
        <div className="text-6xl font-bold text-blue-600 mb-2">
          {result.value}
        </div>
        <span className={`px-4 py-2 rounded ${result.color}`}>
          {result.category.charAt(0).toUpperCase() + result.category.slice(1)}
        </span>
      </div>

      <p className="text-gray-600 mb-6 text-center">{result.description}</p>

      <div className="bg-gray-100 rounded p-4">
        <h3 className="font-semibold mb-3 text-center">BMI Categories</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
          <div className="text-center">
            <div className="font-medium text-blue-600">Underweight</div>
            <div>{"< 18.5"}</div>
          </div>
          <div className="text-center">
            <div className="font-medium text-green-600">Normal</div>
            <div>18.5 - 24.9</div>
          </div>
          <div className="text-center">
            <div className="font-medium text-yellow-600">Overweight</div>
            <div>25.0 - 29.9</div>
          </div>
          <div className="text-center">
            <div className="font-medium text-red-600">Obese</div>
            <div>{">= 30.0"}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
