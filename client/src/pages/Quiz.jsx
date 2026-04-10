import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { quizAPI } from '../utils/api';

const mockQuestions = [
  {
    id: '1',
    questionText: 'What is "Hello" in Japanese?',
    type: 'multipleChoice',
    options: ['こんにちは', 'さようなら', 'ありがとう', 'おはよう'],
    correctAnswer: 'こんにちは',
    xp: 10,
  },
  {
    id: '2',
    questionText: 'Translate: "Good morning"',
    type: 'multipleChoice',
    options: ['おはよう', 'こんばんは', 'おやすみなさい', '晩安'],
    correctAnswer: 'おはよう',
    xp: 10,
  },
  {
    id: '3',
    questionText: 'Choose the correct word for "Water"',
    type: 'multipleChoice',
    options: ['火', '水', '木', '金'],
    correctAnswer: '水',
    xp: 10,
  },
  {
    id: '4',
    questionText: 'Which means "Thank you"?',
    type: 'multipleChoice',
    options: ['ありがとう', 'すみません', 'だいじょうぶ', 'どうもう'],
    correctAnswer: 'ありがとう',
    xp: 10,
  },
];

export default function Quiz() {
  const { languageId } = useParams();
  const [questions, setQuestions] = useState(mockQuestions);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const handleAnswerSelect = (questionId, answer) => {
    setAnswers({ ...answers, [questionId]: answer });
  };

  const handleSubmitQuiz = async () => {
    // Calculate score
    let correctCount = 0;
    const processedQuestions = questions.map(q => {
      const isCorrect = answers[q.id] === q.correctAnswer;
      if (isCorrect) correctCount += q.xp;
      return {
        ...q,
        userAnswer: answers[q.id],
        isCorrect,
      };
    });

    setScore(correctCount);
    setSubmitted(true);

    // Submit to backend
    try {
      await quizAPI.submit({
        languageId,
        questions: processedQuestions,
        totalTimeSpent: 240,
      });
      toast.success('Quiz submitted successfully!');
    } catch (error) {
      toast.error('Failed to submit quiz');
    }
  };

  if (submitted) {
    const percentage = (score / (mockQuestions.length * 10)) * 100;

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-950">
        <Navbar />
        <main className="max-w-2xl mx-auto px-4 py-12 flex items-center justify-center min-h-[calc(100vh-64px)]">
          <motion.div
            className="glass rounded-2xl p-8 text-center w-full"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div className="text-6xl mb-6" animate={{ rotate: 360 }} transition={{ duration: 1 }}>
              🎉
            </motion.div>
            <h2 className="font-nunito font-bold text-3xl mb-2">Quiz Completed!</h2>
            <div className="my-8">
              <div className="font-nunito font-bold text-5xl gradient-text mb-2">{percentage.toFixed(0)}%</div>
              <p className="text-gray-600 dark:text-gray-400">You scored {score} points!</p>
            </div>

            {/* Score breakdown */}
            <div className="bg-white/10 rounded-lg p-4 mb-6 text-left">
              <p className="text-sm font-semibold mb-3">Results:</p>
              {questions.map((q) => (
                <div key={q.id} className="flex items-center gap-2 text-sm mb-2">
                  <span>{answers[q.id] === q.correctAnswer ? '✅' : '❌'}</span>
                  <span>{q.questionText}</span>
                </div>
              ))}
            </div>

            <motion.a
              href="/dashboard"
              className="inline-block px-8 py-3 rounded-lg bg-gradient-to-r from-primary to-secondary text-white font-semibold hover:shadow-lg transition"
              whileHover={{ scale: 1.05 }}
            >
              Back to Dashboard
            </motion.a>
          </motion.div>
        </main>
      </div>
    );
  }

  const question = questions[currentQuestion];
  const answeredCount = Object.keys(answers).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
      <Navbar />

      <main className="max-w-2xl mx-auto px-4 py-12">
        {/* Progress */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mb-2">
            <span>Question {currentQuestion + 1} of {questions.length}</span>
            <span>{answeredCount} answered</span>
          </div>
          <div className="w-full bg-white/20 rounded-full h-2">
            <motion.div
              className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </motion.div>

        {/* Question */}
        <motion.div
          className="glass rounded-2xl p-8"
          key={currentQuestion}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="font-nunito font-bold text-2xl mb-8">{question.questionText}</h2>

          {/* Options */}
          <div className="space-y-3 mb-8">
            {question.options.map((option) => (
              <motion.button
                key={option}
                onClick={() => handleAnswerSelect(question.id, option)}
                className={`w-full p-4 rounded-lg text-left transition ${
                  answers[question.id] === option
                    ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg'
                    : 'bg-white/10 hover:bg-white/20 dark:bg-gray-800/20 dark:hover:bg-gray-800/40'
                }`}
                whileHover={{ x: 10 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-5 h-5 rounded-full border-2 ${
                      answers[question.id] === option
                        ? 'bg-white border-white'
                        : 'border-gray-400/50'
                    }`}
                  />
                  <span className="font-medium">{option}</span>
                </div>
              </motion.button>
            ))}
          </div>

          {/* Navigation */}
          <div className="flex gap-4">
            <motion.button
              onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
              disabled={currentQuestion === 0}
              className="px-6 py-3 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-50 transition"
              whileHover={{ scale: 1.05 }}
            >
              Previous
            </motion.button>

            {currentQuestion === questions.length - 1 ? (
              <motion.button
                onClick={handleSubmitQuiz}
                disabled={answeredCount !== questions.length}
                className="flex-1 px-6 py-3 rounded-lg bg-gradient-to-r from-primary to-secondary text-white font-semibold hover:shadow-lg disabled:opacity-50 transition"
                whileHover={{ scale: 1.05 }}
              >
                Submit Quiz
              </motion.button>
            ) : (
              <motion.button
                onClick={() => setCurrentQuestion(currentQuestion + 1)}
                className="flex-1 px-6 py-3 rounded-lg bg-gradient-to-r from-primary to-secondary text-white font-semibold hover:shadow-lg transition"
                whileHover={{ scale: 1.05 }}
              >
                Next
              </motion.button>
            )}
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
