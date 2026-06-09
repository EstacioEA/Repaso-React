import React, { useState, useEffect } from 'react';
import { 
  Typography, 
  Button, 
  Box, 
  Grid, 
  Alert, 
  Divider 
} from '@mui/material';
import { decodeString } from '../utils/decodeHTML';

/**
 * --- COMPONENTE DE PRESENTACIÓN (QuestionCard) ---
 * Este componente se encarga de mostrar la información de una pregunta.
 * Recibe datos y funciones a través de 'PROPS'.
 */
const QuestionCard = ({ question, onAnswer, isAnswered, feedback, selectedAnswer }) => {
  // --- ESTADO LOCAL ---
  // Guardamos las respuestas mezcladas para que no cambien en cada renderizado accidental
  const [shuffledAnswers, setShuffledAnswers] = useState([]);

  // --- LÓGICA DE EFECTO (useEffect) ---
  /**
   * Cuando la 'question' cambia, mezclamos las respuestas.
   * Esto es un efecto secundario de recibir una nueva prop.
   */
  useEffect(() => {
    if (question) {
      const allAnswers = [...question.incorrect_answers, question.correct_answer];
      
      // Mezclamos las respuestas aleatoriamente
      const shuffled = allAnswers.sort(() => Math.random() - 0.5);
      
      setShuffledAnswers(shuffled);
    }
  }, [question]); // Dependencia: se ejecuta cada vez que cambia la pregunta

  if (!question) return null;

  return (
    <Box sx={{ mt: 2 }}>
      {/* Datos informativos */}
      <Typography variant="overline" color="textSecondary" gutterBottom>
        {decodeString(question.category)} | {question.difficulty.toUpperCase()}
      </Typography>

      {/* Texto de la pregunta */}
      <Typography variant="h5" component="h2" sx={{ mb: 4, fontWeight: 'medium' }}>
        {decodeString(question.question)}
      </Typography>

      <Divider sx={{ mb: 4 }} />

      {/* Renderizado de lista de botones (Mapping) */}
      <Grid container spacing={2}>
        {shuffledAnswers.map((answer, index) => {
          const decodedAnswer = decodeString(answer);
          const isCorrect = answer === question.correct_answer;
          const isSelected = answer === selectedAnswer;
          
          /**
           * --- ESTILADO DINÁMICO ---
           * Dependiendo de si la pregunta ya fue respondida, cambiamos el color
           * y el estado de los botones para dar feedback visual.
           */
          let buttonColor = 'primary';
          let buttonVariant = isAnswered ? "contained" : "outlined";

          if (isAnswered) {
            if (isCorrect) {
              buttonColor = 'success'; // Correcta siempre en verde
            } else if (isSelected) {
              buttonColor = 'error'; // Si el usuario eligió esta y está mal, en rojo
            } else {
              buttonVariant = 'outlined';
              buttonColor = 'inherit';
            }
          }

          return (
            <Grid item xs={12} sm={6} key={index}>
              <Button
                fullWidth
                variant={buttonVariant}
                color={buttonColor}
                size="large"
                disabled={isAnswered} // Bloqueamos tras responder
                onClick={() => onAnswer(answer)}
                sx={{ 
                  py: 1.5, 
                  textTransform: 'none',
                  fontSize: '1rem',
                  // Sobrescribimos estilos de Material UI para el estado deshabilitado
                  "&.Mui-disabled": isAnswered && isCorrect ? {
                    backgroundColor: 'success.main',
                    color: 'white',
                    opacity: 1
                  } : isAnswered && isSelected && !isCorrect ? {
                    backgroundColor: 'error.main',
                    color: 'white',
                    opacity: 1
                  } : {}
                }}
              >
                {decodedAnswer}
              </Button>
            </Grid>
          );
        })}
      </Grid>

      {/* Mensaje de Feedback condicional */}
      {isAnswered && feedback && (
        <Box sx={{ mt: 4 }}>
          <Alert 
            severity={feedback.isCorrect ? "success" : "error"}
            variant="filled"
          >
            {feedback.isCorrect 
              ? "¡Correcto! Muy bien." 
              : `Incorrecto. La respuesta correcta era: ${decodeString(feedback.correctAnswer)}`
            }
          </Alert>
        </Box>
      )}
    </Box>
  );
};

export default QuestionCard;

