import { useState } from "react";
import { checkMainWord } from "../api/gameApi.js";

const MainWordInput = (props) => {
  const {
    mainWord,
    setMainWord,
    setSubmittedMainWord,
    isSubmitted,
    setIsSubmitted,
    isLoading,
  } = props;
  const [mainWordError, setMainWordError] = useState("");

  async function mainWordInput(e) {
    e.preventDefault();

    if (!mainWord.trim()) {
      setMainWordError("Main word cannot be empty");
      return;
    }

    try {
      const result = await checkMainWord({ word: mainWord });
      console.log("API result:", result);
      console.log("Message:", result.message);
      if (result.valid) {
        setSubmittedMainWord(mainWord);
        setIsSubmitted(true);
      } else {
        setMainWordError(result.message);
        setIsSubmitted(false);
        setSubmittedMainWord("");
      }
      return;
    } catch (error) {
      setMainWordError("Unable to connect to the server. Please try again.");
      setIsSubmitted(false);
      setSubmittedMainWord("");
      console.log(error);
    } finally {
      setMainWord("");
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
            disabled={isSubmitted || isLoading}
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
        <button type="submit" disabled={isSubmitted || isLoading}>
          Submit
        </button>
      </form>
    </>
  );
};

export default MainWordInput;
