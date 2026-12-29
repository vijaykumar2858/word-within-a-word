import { useState } from "react";

const HiddenWordInput = (props) => {
  const { submittedMainWord, isDone, setIsDone, words, setWords, isLoading } =
    props;
  const [hiddenWord, setHiddenWord] = useState("");
  const [hiddenWordError, setHiddenWordError] = useState("");

  function hiddenWordInput(e) {
    e.preventDefault();

    if (!hiddenWord.trim()) {
      setHiddenWordError("Hidden word cannot be empty");
      return;
    }

    setWords((prevWords) => [...prevWords, hiddenWord]);

    setHiddenWord("");
  }

  return (
    <>
      <form onSubmit={hiddenWordInput}>
        <div>
          <label htmlFor="hiddenWord">Enter hidden word</label>
          <input
            type="text"
            id="hiddenWord"
            value={hiddenWord}
            placeholder="Enter hidden word"
            disabled={isDone || isLoading}
            onChange={(e) => {
              setHiddenWord(e.target.value);
              if (hiddenWordError) setHiddenWordError("");
            }}
          />

          {hiddenWordError && <p>{hiddenWordError}</p>}
        </div>
        <button type="submit" disabled={isDone || isLoading}>
          Submit
        </button>
        <div>
          <h6>Main word: {submittedMainWord}</h6>
          <h6>Submitted Words: </h6>
          <section>
            <ul>
              {words.map((item, index) => {
                return <li key={index}>{item}</li>;
              })}
            </ul>
          </section>
        </div>
      </form>
      <button
        type="button"
        disabled={isLoading || isDone}
        onClick={(e) => setIsDone(true)}
      >
        Done
      </button>
      {isDone && <p> Turn Completed!</p>}
    </>
  );
};

export default HiddenWordInput;
