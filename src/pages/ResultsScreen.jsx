import React from 'react';
import { 
  Typography, 
  Box, 
  Button, 
  Grid, 
  Paper, 
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemIcon
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import ReplayIcon from '@mui/icons-material/Replay';
import SettingsIcon from '@mui/icons-material/Settings';
import { useQuiz } from '../context/QuizContext';
import { decodeString } from '../utils/decodeHTML';

/**
 * ResultsScreen Component.
 * Purpose: Displays the final score, accuracy, and a summary of answers.
 */
const ResultsScreen = () => {
  const { gameState, userAnswers, resetGame } = useQuiz();
  
  const { score, totalQuestions } = gameState;
  const accuracy = Math.round((score / totalQuestions) * 100);

  return (
    <Box>
      <Typography variant="h3" align="center" gutterBottom color="primary" sx={{ fontWeight: 'bold' }}>
        Quiz Complete!
      </Typography>
      
      <Grid container spacing={4} sx={{ mt: 2, mb: 4 }}>
        <Grid item xs={12} sm={6}>
          <Paper elevation={0} sx={{ p: 3, textAlign: 'center', bgcolor: '#e3f2fd' }}>
            <Typography variant="h6" color="textSecondary">Final Score</Typography>
            <Typography variant="h2" color="primary">{score} / {totalQuestions}</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Paper elevation={0} sx={{ p: 3, textAlign: 'center', bgcolor: accuracy > 70 ? '#e8f5e9' : '#fff3e0' }}>
            <Typography variant="h6" color="textSecondary">Accuracy</Typography>
            <Typography variant="h2" color={accuracy > 70 ? 'success.main' : 'warning.main'}>
              {accuracy}%
            </Typography>
          </Paper>
        </Grid>
      </Grid>

      <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
        Answer Review
      </Typography>
      <Divider sx={{ mb: 2 }} />
      
      <List sx={{ maxHeight: 300, overflow: 'auto', mb: 4, border: '1px solid #eee', borderRadius: 1 }}>
        {userAnswers.map((answer, index) => (
          <ListItem key={index} divider={index !== userAnswers.length - 1}>
            <ListItemIcon>
              {answer.isCorrect ? <CheckCircleIcon color="success" /> : <CancelIcon color="error" />}
            </ListItemIcon>
            <ListItemText 
              primary={decodeString(gameState.questions[index].question)}
              secondary={`Your answer: ${decodeString(answer.selectedAnswer)}`}
            />
          </ListItem>
        ))}
      </List>

      <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
        <Button 
          variant="contained" 
          size="large" 
          startIcon={<ReplayIcon />}
          onClick={() => resetGame()} // This will trigger return to Config via App logic
        >
          Play Again
        </Button>
        <Button 
          variant="outlined" 
          size="large" 
          startIcon={<SettingsIcon />}
          onClick={() => resetGame()}
        >
          Change Settings
        </Button>
      </Box>
    </Box>
  );
};

export default ResultsScreen;
