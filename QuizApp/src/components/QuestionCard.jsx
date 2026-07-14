function QuestionCard({
  question,
  currentQuestion,
  selectedAnswer,
  setSelectedAnswer,
  answers,
}) {
  return (
    <div className="question-card">
      <h3>Question {currentQuestion + 1}</h3>

      <p>{question.question}</p>

      <div className="options">
        {question.options.map((option, index) => {
          let className = "option";

          if (answers[currentQuestion]) {
            if (option === question.answer) {
              className += " correct";
            } else if (option === answers[currentQuestion].selected) {
              className += " wrong";
            }
          } else if (selectedAnswer === option) {
            className += " active";
          }

          return (
            <button
              key={index}
              className={className}
              onClick={() => {
                if (!answers[currentQuestion]) {
                  setSelectedAnswer(option);
                }
              }}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default QuestionCard;