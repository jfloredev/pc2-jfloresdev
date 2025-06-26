import React from 'react';
import './ApiLimitReached.css';

interface ApiLimitReachedProps {
  onTryAgain: () => void;
}

const ApiLimitReached: React.FC<ApiLimitReachedProps> = ({ onTryAgain }) => {
  return (
    <div className="api-limit-container">
      <div className="api-limit-card">
        <h2>Límite de llamadas API alcanzado</h2>
        <p>
          Se ha excedido el límite de 150 llamadas a la API. Por favor, utiliza una nueva API key para continuar.
        </p>
        <button onClick={onTryAgain} className="try-again-button">
          Intentar con otra API key
        </button>
      </div>
    </div>
  );
};

export default ApiLimitReached;
