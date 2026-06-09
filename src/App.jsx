import React from 'react';
import { Container, Box, Typography, Paper } from '@mui/material';
import { useQuiz } from './context/QuizContext';
import ConfigScreen from './pages/ConfigScreen';
import GameScreen from './pages/GameScreen';
import ResultsScreen from './pages/ResultsScreen';
import Header from './components/Header';

/**
 * --- COMPONENTE PRINCIPAL (App) ---
 * Este componente actúa como el orquestador de la aplicación.
 * Utiliza el estado global para decidir qué "pantalla" mostrar.
 */
function App() {
  // Consumimos el estado global a través de nuestro hook personalizado
  const { gameState } = useQuiz();

  /**
   * --- RENDERIZADO CONDICIONAL ---
   * En React, podemos usar lógica de JavaScript (if, switch, ternarios) para 
   * decidir qué JSX retornar. Aquí manejamos la navegación de la app.
   */
  const renderScreen = () => {
    // Si el juego ha terminado, mostramos los resultados
    if (gameState.isFinished) {
      return <ResultsScreen />;
    }

    // Si el juego está activo, mostramos la pantalla de preguntas
    if (gameState.isGameActive) {
      return <GameScreen />;
    }

    // Por defecto, mostramos la pantalla de configuración
    return <ConfigScreen />;
  };

  return (
    <Box sx={{ flexGrow: 1, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* 
        El Header se mantiene constante. Esto es un ejemplo de 
        composición de componentes donde una parte de la UI es estática 
        y otra es dinámica.
      */}
      <Header />

      {/* Contenedor principal con Material UI */}
      <Container maxWidth="md" sx={{ mt: 4, mb: 4, flex: 1 }}>
        <Paper elevation={3} sx={{ p: { xs: 2, md: 4 }, borderRadius: 2 }}>
          {/* Aquí se inyecta la pantalla correspondiente */}
          {renderScreen()}
        </Paper>
      </Container>

      {/* Footer sencillo */}
      <Box component="footer" sx={{ py: 3, px: 2, mt: 'auto', backgroundColor: '#e0e0e0', textAlign: 'center' }}>
        <Typography variant="body2" color="textSecondary">
          Trivia Quiz App - Recurso Educativo de React
        </Typography>
      </Box>
    </Box>
  );
}

export default App;

