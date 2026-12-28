import { useState } from "react";

const HiddenWordInput = ({ submittedMainWord }) => {
  const [words, setWords] = useState([]);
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
            onChange={(e) => {
              setHiddenWord(e.target.value);
              if (hiddenWordError) setHiddenWordError("");
            }}
          />

          {hiddenWordError && <p>{hiddenWordError}</p>}
        </div>
        <button type="submit">Submit</button>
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
    </>
  );
};

export default HiddenWordInput;
