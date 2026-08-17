import Calculator from "./Componets/Calculator";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <h1 className="text-4xl font-bold text-white text-center mb-8">
          React Calculator
        </h1>

        <Calculator />
      </div>
    </div>
  );
}

export default App;