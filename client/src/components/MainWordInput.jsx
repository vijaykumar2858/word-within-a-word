import { useState } from "react";

const MainWordInput = (props) => {
  const {
    mainWord,
    setMainWord,
    submittedMainWord,
    setSubmittedMainWord,
    setIsSubmitted,
    isDone,
  } = props;
  const [mainWordError, setMainWordError] = useState("");

  function mainWordInput(e) {
    e.preventDefault();

    if (!mainWord.trim()) {
      setMainWordError("Main word cannot be empty");
      return;
    }

    setSubmittedMainWord(mainWord);
    setIsSubmitted(true);
    setMainWord("");
  }

  return (
    <>
      <form onSubmit={mainWordInput}>
        <div>
          <label htmlFor="mainWord">Enter Main Word</label>
          <input
            id="mainWord"
            type="text"
            placeholder="Enter Main Word"
            value={mainWord}
            disabled={isDone}
            onChange={(e) => {
              setMainWord(e.target.value);
              if (mainWordError) setMainWordError("");
            }}
          />

          {mainWordError && (
            <>
              <p>{mainWordError}</p>
            </>
          )}
        </div>
        <button type="submit" disabled={isDone}>
          Submit
        </button>
      </form>
    </>
  );
};

export default MainWordInput;
