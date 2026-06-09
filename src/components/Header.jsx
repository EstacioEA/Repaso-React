import React from 'react';
import { AppBar, Toolbar, Typography, Box, Chip } from '@mui/material';
import QuizIcon from '@mui/icons-material/Quiz';
import { useQuiz } from '../context/QuizContext';

/**
 * Header Component.
 * Displays the application title and the current score.
 */
const Header = () => {
  const { gameState } = useQuiz();

  return (
    <AppBar position="static">
      <Toolbar>
        <QuizIcon sx={{ mr: 2 }} />
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          Trivia Quiz
        </Typography>
        
        {/* Score is always visible if the game is active or finished */}
        {(gameState.isGameActive || gameState.isFinished) && (
          <Box>
            <Chip 
              label={`Score: ${gameState.score}`} 
              color="secondary" 
              variant="filled" 
              sx={{ fontWeight: 'bold' }}
            />
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Header;
