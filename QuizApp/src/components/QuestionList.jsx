function QuestionList({
  questions,
  currentQuestion,
  setCurrentQuestion,
  answers,
}) {
  return (
    <div className="question-list">
      <h4>
        Question {currentQuestion + 1}/{questions.length}
      </h4>

      <div className="numbers">
        {questions.map((item, index) => {
          let className = "number";

          if (currentQuestion === index) {
            className += " active";
          } else if (answers[index]) {
            className += answers[index].correct
              ? " correct-number"
              : " wrong-number";
          }

          return (
            <button
              key={item.id}
              className={className}
              onClick={() => setCurrentQuestion(index)}
            >
              {index + 1}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default QuestionList;