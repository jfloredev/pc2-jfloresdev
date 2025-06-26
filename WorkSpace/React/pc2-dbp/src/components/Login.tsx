import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { apiService } from "../services/apiService";
import ApiLimitReached from "./ApiLimitReached";
import ApiKeyTester from "./ApiKeyTester";
import "./Login.css";

const Login: React.FC = () => {
  // Podemos establecer una API key por defecto para pruebas, pero el usuario puede cambiarla
  const [apiKey, setApiKey] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [apiLimitReached, setApiLimitReached] = useState(false);
  const [showTester, setShowTester] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!apiKey.trim()) {
      setError("Por favor ingresa tu API Key");
      return;
    }

    setLoading(true);
    setError("");
    setApiLimitReached(false);

    try {
      // Configurar la API key en el servicio
      apiService.setApiKey(apiKey);

      // Intentar hacer login (esto validará la API key)
      await login(apiKey);

      // Si llegamos aquí, el login fue exitoso
      console.log("Login exitoso con API key:", apiKey);
    } catch (err: any) {
      if (err.message === "API_LIMIT_REACHED") {
        setApiLimitReached(true);
      } else {
        setError("API Key inválida. Por favor verifica e intenta de nuevo.");
      }
      console.error("Error en login:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleTryAgain = () => {
    setApiLimitReached(false);
    setApiKey(""); // Limpiar el campo para que el usuario ingrese una nueva API key
  };

  if (apiLimitReached) {
    return <ApiLimitReached onTryAgain={handleTryAgain} />;
  }

  // Mostrar el tester de API key si está activo
  if (showTester) {
    return (
      <ApiKeyTester
        initialApiKey={apiKey}
        onClose={() => setShowTester(false)}
      />
    );
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>Gestión de Estudiantes</h1>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="apiKey">API Key:</label>
            <input
              id="apiKey"
              type="text" // Cambiado a text para facilitar la visualización
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="Ingresa tu API Key aquí"
              disabled={loading}
              className={error ? "error" : ""}
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <div className="button-container">
            <button type="submit" disabled={loading} className="login-button">
              {loading ? "Validando..." : "Iniciar Sesión"}
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                setShowTester(true);
              }}
              className="test-button"
              disabled={loading}
            >
              Probar API Key
            </button>
          </div>
        </form>

        <div className="api-info">
          <p>
            <strong>Nota:</strong> Por favor ingresa tu API key para acceder al
            sistema.
          </p>
          <p>
            Para más información sobre la API, visita:{" "}
            <a
              href="http://pc2-matricula-alb-2123051620.us-east-1.elb.amazonaws.com/docs"
              target="_blank"
              rel="noopener noreferrer"
            >
              Documentación de la API
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
