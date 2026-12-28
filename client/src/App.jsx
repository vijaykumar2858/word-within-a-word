import { useState, useEffect } from "react";
import { checkHealth } from "./api/gameApi.js";
import MainWordInput from "./components/MainWordInput.jsx";

function App() {
  const [response, setResponse] = useState({});
  const [error, setError] = useState("");

  useEffect(() => {
    async function healthCheck() {
      try {
        const data = await checkHealth();
        setResponse(data);
      } catch (error) {
        setError("Unable to connect to the server. Please try again.");
      }
    }

    healthCheck();
  }, []);

  return (
    <div>
      {error && <p>{error}</p>}

      {!error && (
        <>
          <div>
            {response.status} {response.message}
          </div>

          <MainWordInput />
        </>
      )}
    </div>
  );
}

export default App;
