import { useState } from "react";
import "./App.css";

import Header from "./components/Header";
import QuestionCard from "./components/QuestionCard";
import QuestionList from "./components/QuestionList";
import Info from "./components/Info";

import questions from "./data/questions";

function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const nextQuestion = () => {
    if (!selectedAnswer) {
      alert("Zəhmət olmasa cavab seçin!");
      return;
    }

    if (!answers[currentQuestion]) {
      const isCorrect =
        selectedAnswer === questions[currentQuestion].answer;

      if (isCorrect) {
        setScore((prev) => prev + 1);
      }

      setAnswers((prev) => ({
        ...prev,
        [currentQuestion]: {
          selected: selectedAnswer,
          correct: isCorrect,
        },
      }));
    }

    if (currentQuestion === questions.length - 1) {
      setShowResult(true);
    } else {
      setCurrentQuestion((prev) => prev + 1);
      setSelectedAnswer("");
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1);
      setSelectedAnswer(
        answers[currentQuestion - 1]?.selected || ""
      );
    }
  };

  if (showResult) {
  const percent = Math.round((score / questions.length) * 100);

  return (
    <div className="result-page">
      <div className="result-card">
        <div className="trophy">🏆</div>

        <h1>Quiz Finished</h1>

        <div className="score-circle">
          <span>{score}/{questions.length}</span>
        </div>

        <h2>{percent}% Correct</h2>

        <p>
          {percent >= 80
            ? "Excellent Work!"
            : percent >= 60
            ? "Good Job!"
            : "Keep Practicing!"}
        </p>

        <button onClick={() => window.location.reload()}>
          Try Again
        </button>
      </div>
    </div>
  );
}

  return (
    <div className="container">
      <Header />

      <div className="quiz">
        <div className="left">
          <QuestionCard
            question={questions[currentQuestion]}
            currentQuestion={currentQuestion}
            selectedAnswer={selectedAnswer}
            setSelectedAnswer={setSelectedAnswer}
            answers={answers}
          />

          <div className="buttons">
            <button onClick={prevQuestion}>Prev</button>
            <button onClick={nextQuestion}>Next</button>
          </div>

          <Info text={questions[currentQuestion].info} />
        </div>

        <div className="right">
          <QuestionList
            questions={questions}
            currentQuestion={currentQuestion}
            setCurrentQuestion={setCurrentQuestion}
            answers={answers}
          />
        </div>
      </div>
    </div>
  );
}

export default App;