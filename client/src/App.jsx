import { useState, useEffect } from "react";
import { checkHealth } from "./api/gameApi.js";
import MainWordInput from "./components/MainWordInput.jsx";
import HiddenWordInput from "./components/HiddenWordInput.jsx";

function App() {
  const [response, setResponse] = useState({});
  const [error, setError] = useState("");
  const [mainWord, setMainWord] = useState("");
  const [submittedMainWord, setSubmittedMainWord] = useState("");
  // Show/Hide hidden-word input.
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isDone, setIsDone] = useState(false);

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

          <MainWordInput
            mainWord={mainWord}
            setMainWord={setMainWord}
            submittedMainWord={submittedMainWord}
            setSubmittedMainWord={setSubmittedMainWord}
            isSubmitted={isSubmitted}
            setIsSubmitted={setIsSubmitted}
            isDone={isDone}
          />

          {isSubmitted && (
            <HiddenWordInput
              submittedMainWord={submittedMainWord}
              isDone={isDone}
              setIsDone={setIsDone}
              
            />
          )}
        </>
      )}
    </div>
  );
}

export default App;
