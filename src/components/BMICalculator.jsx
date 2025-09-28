import { useState } from "react";
import { Calculator } from "lucide-react";
import BMIForm from "./BMIForm";
import BMIResult from "./BMIResult";
import AboutBMI from "./AboutBMI";

export default function BMICalculator() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [unitSystem, setUnitSystem] = useState("metric");
  const [result, setResult] = useState(null);
  const [errors, setErrors] = useState({});

  const validateInputs = () => {
    const newErrors = {};
    const weightNum = parseFloat(weight);
    const heightNum = parseFloat(height);

    if (!weight || isNaN(weightNum) || weightNum <= 0) {
      newErrors.weight = "Please enter a valid weight greater than 0";
    } else if (unitSystem === "metric" && (weightNum < 20 || weightNum > 300)) {
      newErrors.weight = "Weight should be between 20-300 kg";
    } else if (
      unitSystem === "imperial" &&
      (weightNum < 44 || weightNum > 660)
    ) {
      newErrors.weight = "Weight should be between 44-660 lbs";
    }

    if (!height || isNaN(heightNum) || heightNum <= 0) {
      newErrors.height = "Please enter a valid height greater than 0";
    } else if (
      unitSystem === "metric" &&
      (heightNum < 100 || heightNum > 250)
    ) {
      newErrors.height = "Height should be between 100-250 cm";
    } else if (
      unitSystem === "imperial" &&
      (heightNum < 36 || heightNum > 96)
    ) {
      newErrors.height = "Height should be between 36-96 inches";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const calculateBMI = () => {
    if (!validateInputs()) return;
    const weightNum = parseFloat(weight);
    const heightNum = parseFloat(height);
    let bmi;

    if (unitSystem === "metric") {
      const heightInMeters = heightNum / 100;
      bmi = weightNum / (heightInMeters * heightInMeters);
    } else {
      bmi = (weightNum / (heightNum * heightNum)) * 703;
    }

    const category = getBMICategory(bmi);
    const { description, color } = getBMIInfo(category);

    setResult({
      value: Math.round(bmi * 10) / 10,
      category,
      description,
      color,
    });
  };

  const getBMICategory = (bmi) => {
    if (bmi < 18.5) return "underweight";
    if (bmi < 25) return "normal";
    if (bmi < 30) return "overweight";
    return "obese";
  };

  const getBMIInfo = (category) => {
    const info = {
      underweight: {
        description:
          "You may be underweight. Consider consulting a healthcare provider.",
        color: "bg-blue-100 text-blue-800 border-blue-200",
      },
      normal: {
        description: "You have a healthy weight! Keep it up.",
        color: "bg-green-100 text-green-800 border-green-200",
      },
      overweight: {
        description: "You may be overweight. Consider healthier habits.",
        color: "bg-yellow-100 text-yellow-800 border-yellow-200",
      },
      obese: {
        description: "You may be obese. Please consult a healthcare provider.",
        color: "bg-red-100 text-red-800 border-red-200",
      },
    };
    return info[category];
  };

  const resetCalculator = () => {
    setWeight("");
    setHeight("");
    setResult(null);
    setErrors({});
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pt-15">
      <div className="bg-white shadow-lg rounded-lg p-6">
        <div className="text-center mb-6">
          <h2 className="text-4xl font-bold flex text-zinc-700 justify-center items-center gap-2">
            <Calculator className="w-8 h-8 mt-1" />
            Calculate Your BMI
          </h2>
          <p className="text-gray-500">Enter your weight and height</p>
        </div>

        <BMIForm
          weight={weight}
          height={height}
          unitSystem={unitSystem}
          setWeight={setWeight}
          setHeight={setHeight}
          setUnitSystem={setUnitSystem}
          calculateBMI={calculateBMI}
          resetCalculator={resetCalculator}
          result={result}
          errors={errors}
          setErrors={setErrors}
        />
      </div>

      {result && <BMIResult result={result} />}

      <AboutBMI />
    </div>
  );
}
