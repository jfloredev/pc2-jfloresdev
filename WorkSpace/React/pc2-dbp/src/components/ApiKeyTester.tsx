import React, { useState } from "react";
import { testApiKey } from "../test-api-key";
import "./ApiKeyTester.css";

interface ApiKeyTesterProps {
  initialApiKey?: string;
  onClose: () => void;
}

const ApiKeyTester: React.FC<ApiKeyTesterProps> = ({
  initialApiKey = "",
  onClose,
}) => {
  const [apiKey, setApiKey] = useState(initialApiKey);
  const [results, setResults] = useState<string[]>([]);
  const [isTesting, setIsTesting] = useState(false);
  const [hasError, setHasError] = useState(false);

  const handleTest = async () => {
    if (!apiKey.trim()) {
      setResults(["Por favor ingresa una API key para probar"]);
      setHasError(true);
      return;
    }

    setIsTesting(true);
    setResults(["Iniciando prueba de API key..."]);
    setHasError(false);

    try {
      // Redirigir la salida de console.log a nuestro estado
      const originalConsoleLog = console.log;
      const originalConsoleError = console.error;

      const logs: string[] = [];

      console.log = (...args) => {
        const message = args
          .map((arg) =>
            typeof arg === "object" ? JSON.stringify(arg, null, 2) : String(arg)
          )
          .join(" ");
        logs.push(message);
        setResults((prev) => [...prev, message]);
      };

      console.error = (...args) => {
        const message = args
          .map((arg) =>
            typeof arg === "object" ? JSON.stringify(arg, null, 2) : String(arg)
          )
          .join(" ");
        logs.push(`ERROR: ${message}`);
        setResults((prev) => [...prev, `ERROR: ${message}`]);
        setHasError(true);
      };

      await testApiKey(apiKey);

      // Restaurar funciones de consola
      console.log = originalConsoleLog;
      console.error = originalConsoleError;
    } catch (error) {
      setResults((prev) => [...prev, `Error inesperado: ${error}`]);
      setHasError(true);
    } finally {
      setIsTesting(false);
    }
  };

  return (
    <div className="api-tester-overlay">
      <div className="api-tester-container">
        <div className="api-tester-header">
          <h2>Herramienta de prueba de API Key</h2>
          <button onClick={onClose} className="close-button">
            ×
          </button>
        </div>

        <div className="api-tester-body">
          <div className="api-tester-input">
            <label htmlFor="apikey">API Key a probar:</label>
            <input
              type="text"
              id="apikey"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="Ingresa una API key para probar"
            />
            <button
              onClick={handleTest}
              disabled={isTesting}
              className="test-button"
            >
              {isTesting ? "Probando..." : "Probar API Key"}
            </button>
          </div>

          <div className={`api-tester-results ${hasError ? "has-error" : ""}`}>
            <h3>Resultados:</h3>
            <div className="results-container">
              {results.map((result, index) => (
                <pre
                  key={index}
                  className={result.startsWith("ERROR") ? "error-line" : ""}
                >
                  {result}
                </pre>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApiKeyTester;
