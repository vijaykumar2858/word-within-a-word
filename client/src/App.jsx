import { useState, useEffect } from "react";
import { checkHealth, checkTurn } from "./api/gameApi.js";
import MainWordInput from "./components/MainWordInput.jsx";
import HiddenWordInput from "./components/HiddenWordInput.jsx";

function App() {
  const [response, setResponse] = useState({});
  const [error, setError] = useState("");
  const [mainWord, setMainWord] = useState("");
  const [submittedMainWord, setSubmittedMainWord] = useState("");
  const [words, setWords] = useState([]);
  // Show/Hide hidden-word input.
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const [turnResults, setTurnResults] = useState([]);
  const [score, setScore] = useState(0);
  const [turnValidation, setTurnValidation] = useState(false);
  const [turnError, setTurnError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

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

  useEffect(() => {
    async function callCheckTurn() {
      setIsLoading(true);
      setTurnValidation(false);
      setTurnError("");
      
      try {
        const result = await checkTurn({
          mainWord: submittedMainWord,
          words: words,
        });
        console.log("Result is :", result);

        if (result.valid) {
          setScore(result.score);
          setTurnResults(result.results);
          setTurnValidation(true);
        } else {
          setTurnError(result.message);
          setTurnValidation(false);
        }
        return;
      } catch (error) {
        setTurnError("Unable to connect to the server. Please try again.");
        setTurnValidation(false);
        console.log(error);
      } finally {
        setIsLoading(false);
      }
    }

    if (isDone === true) {
      callCheckTurn();
    }
  }, [isDone, words, submittedMainWord]);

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
            isLoading={isLoading}
          />

          {isSubmitted && (
            <HiddenWordInput
              submittedMainWord={submittedMainWord}
              words={words}
              setWords={setWords}
              isDone={isDone}
              setIsDone={setIsDone}
              isLoading={isLoading}
            />
          )}

          {isLoading && "Validating your words... Please wait."}

          {!isLoading && turnValidation && <h1>YOUR FINAL SCORE {score}</h1>}

          {!isLoading && turnValidation && turnResults.length !== 0 && (
            <section>
              <h1>Word Validation Results</h1>
              <table>
                <thead>
                  <tr>
                    <th>Word</th>
                    <th>Status</th>
                    <th>Message</th>
                  </tr>
                </thead>
                <tbody>
                  {turnResults.map((obj, index) => (
                    <tr key={index}>
                      <td>{obj.word}</td>
                      <td>{obj.valid ? "Valid" : "Invalid"}</td>
                      <td>{obj.message}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          )}
        </>
      )}
    </div>
  );
}

export default App;
