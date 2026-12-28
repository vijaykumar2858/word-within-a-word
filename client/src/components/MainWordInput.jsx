import { useState } from "react";

const MainWordInput = () => {
  const [mainWord, setMainWord] = useState("");
  const [mainWordError, setMainWordError] = useState("");

  function mainWordInput(e) {
    e.preventDefault();

    if (!mainWord.trim()) {
      setMainWordError("Main word cannot be empty");
      return;
    }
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
            onChange={(e) => {
              setMainWord(e.target.value);
              if (mainWordError) setMainWordError("");
            }}
          />

          {mainWordError && <p>{mainWordError}</p>}
        </div>
        <button type="submit">Submit</button>
      </form>
    </>
  );
};

export default MainWordInput;
