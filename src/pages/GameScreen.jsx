import React from 'react';
import { 
  Typography, 
  Box, 
  LinearProgress, 
  Button, 
  Paper,
  Stack
} from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useQuiz } from '../context/QuizContext';
import QuestionCard from '../components/QuestionCard';

/**
 * GameScreen Component.
 * Purpose: Main gameplay orchestration. Shows progress and manages the QuestionCard.
 */
const GameScreen = () => {
  // We destructure userAnswers separately from gameState as it's a different state in the context
  const { gameState, userAnswers, submitAnswer, nextQuestion } = useQuiz();
  
  const { 
    currentQuestionIndex, 
    totalQuestions, 
    questions, 
    isAnswered 
  } = gameState;

  // Current question data
  const currentQuestion = questions[currentQuestionIndex];
  
  // Progress calculation
  const progress = ((currentQuestionIndex) / totalQuestions) * 100;

  // Logic when user selects an answer
  const handleAnswer = (selectedAnswer) => {
    submitAnswer(selectedAnswer);
  };

  return (
    <Box>
      {/* Progress Section */}
      <Box sx={{ mb: 4 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
          <Typography variant="body2" color="textSecondary">
            Question {currentQuestionIndex + 1} of {totalQuestions}
          </Typography>
          <Typography variant="body2" color="textSecondary" sx={{ fontWeight: 'bold' }}>
            {Math.round(progress)}% Complete
          </Typography>
        </Stack>
        <LinearProgress variant="determinate" value={progress} sx={{ height: 10, borderRadius: 5 }} />
      </Box>

      {/* Question Display */}
      <Paper variant="outlined" sx={{ p: 3, mb: 4, bgcolor: '#fafafa' }}>
        <QuestionCard 
          question={currentQuestion}
          onAnswer={handleAnswer}
          isAnswered={isAnswered}
          selectedAnswer={isAnswered ? userAnswers[currentQuestionIndex]?.selectedAnswer : null}
          feedback={isAnswered ? {
            isCorrect: userAnswers[currentQuestionIndex]?.isCorrect,
            correctAnswer: currentQuestion.correct_answer
          } : null}
        />
      </Paper>

      {/* Navigation Button */}
      <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
        <Button
          variant="contained"
          size="large"
          endIcon={<ArrowForwardIcon />}
          disabled={!isAnswered}
          onClick={nextQuestion}
          sx={{ minWidth: 150 }}
        >
          {currentQuestionIndex + 1 === totalQuestions ? 'Finish Quiz' : 'Next Question'}
        </Button>
      </Box>
    </Box>
  );
};

export default GameScreen;
