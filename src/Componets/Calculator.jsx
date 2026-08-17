import { useState } from "react";

function Calculator() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [operation, setOperation] = useState("+");
  const [result, setResult] = useState("");

  const calculate = () => {
    const a = Number(num1);
    const b = Number(num2);

    if (num1 === "" || num2 === "") {
      setResult("Please enter both numbers");
      return;
    }

    let answer;

    switch (operation) {
      case "+":
        answer = a + b;
        break;

      case "-":
        answer = a - b;
        break;

      case "*":
        answer = a * b;
        break;

      case "/":
        if (b === 0) {
          setResult("Cannot divide by zero");
          return;
        }
        answer = a / b;
        break;

      default:
        answer = 0;
    }

    setResult(answer);
  };

  const clearCalculator = () => {
    setNum1("");
    setNum2("");
    setOperation("+");
    setResult("");
  };

  return (
    <div className="bg-white rounded-3xl shadow-2xl p-6">
      {/* Display */}
      <div className="bg-gray-900 rounded-2xl p-5 mb-6 text-right">
        <p className="text-gray-400 text-sm mb-2">Result</p>

        <p className="text-3xl font-bold text-white min-h-[40px]">
          {result !== "" ? result : "0"}
        </p>
      </div>

      {/* First Number */}
      <div className="mb-4">
        <label className="block text-gray-700 font-semibold mb-2">
          First Number
        </label>

        <input
          type="number"
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
          placeholder="Enter first number"
          className="w-full px-4 py-3 border border-gray-300 rounded-xl
                     focus:outline-none focus:ring-2 focus:ring-indigo-500
                     focus:border-indigo-500"
        />
      </div>

      {/* Operation */}
      <div className="mb-4">
        <label className="block text-gray-700 font-semibold mb-2">
          Operation
        </label>

        <select
          value={operation}
          onChange={(e) => setOperation(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-xl
                     bg-white focus:outline-none focus:ring-2
                     focus:ring-indigo-500"
        >
          <option value="+">Addition (+)</option>
          <option value="-">Subtraction (-)</option>
          <option value="*">Multiplication (×)</option>
          <option value="/">Division (÷)</option>
        </select>
      </div>

      {/* Second Number */}
      <div className="mb-6">
        <label className="block text-gray-700 font-semibold mb-2">
          Second Number
        </label>

        <input
          type="number"
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
          placeholder="Enter second number"
          className="w-full px-4 py-3 border border-gray-300 rounded-xl
                     focus:outline-none focus:ring-2 focus:ring-indigo-500
                     focus:border-indigo-500"
        />
      </div>

      {/* Buttons */}
      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={calculate}
          className="bg-indigo-600 hover:bg-indigo-700 text-white
                     font-bold py-3 rounded-xl transition duration-200
                     shadow-md hover:shadow-lg"
        >
          Calculate
        </button>

        <button
          onClick={clearCalculator}
          className="bg-gray-200 hover:bg-gray-300 text-gray-800
                     font-bold py-3 rounded-xl transition duration-200"
        >
          Clear
        </button>
      </div>
    </div>
  );
}

export default Calculator;