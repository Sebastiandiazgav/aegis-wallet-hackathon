import { useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [initData, setInitData] = useState(null);
  const [balance, setBalance] = useState(null); // Estado para el balance
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleCreateWallet = async () => {
    setIsLoading(true);
    setError(null);
    setInitData(null);
    setBalance(null); // Limpiamos el balance anterior

    try {
      const response = await axios.post('http://localhost:3000/create-wallet');
      setInitData(response.data);
    } catch (err) {
      setError('Ocurrió un error al crear la billetera.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  // --- NUEVA FUNCIÓN PARA CONSULTAR BALANCE ---
  const handleCheckBalance = async () => {
    if (!initData || !initData.wallet) {
      setError("Primero debes crear una billetera que esté activa.");
      return;
    }
    setIsLoading(true);
    setError(null);
    try {
      const response = await axios.get(`http://localhost:3000/wallet-balance/${initData.wallet.id}`);
      setBalance(response.data);
    } catch (err) {
      setError('Error al obtener el balance.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="card">
      <h1>Aegis Wallet 🛡️</h1>
      <button onClick={handleCreateWallet} disabled={isLoading}>
        {isLoading ? 'Creando...' : 'Crear Nueva Billetera'}
      </button>

      {initData && (
        <div className="wallet-info">
          <h3>¡Billetera Inicializada!</h3>
          <p><strong>User ID:</strong> {initData.userId}</p>
          
          {initData.wallet ? (
            <div>
              <hr/>
              <p><strong>Wallet ID:</strong> {initData.wallet.id}</p>
              <p><strong>Dirección:</strong> {initData.wallet.address}</p>
              
              {/* --- NUEVO BOTÓN Y VISUALIZACIÓN DE BALANCE --- */}
              <button onClick={handleCheckBalance} disabled={isLoading} style={{ marginTop: '10px' }}>
                Consultar Balance
              </button>
              {balance && (
                <div style={{ marginTop: '10px' }}>
                  <h4>Balance:</h4>
                  {balance.length > 0 ? (
                    <ul>{balance.map(token => <li key={token.token.id}>{token.amount} {token.token.symbol}</li>)}</ul>
                  ) : (<p>Sin fondos. Usa el Faucet de Circle.</p>)}
                </div>
              )}
            </div>
          ) : (
            <p><strong>Estado:</strong> Billetera creándose. Espera a que aparezcan los detalles o revisa la Consola de Circle.</p>
          )}
        </div>
      )}

      {error && <p className="error">{error}</p>}
    </div>
  );
}

export default App;