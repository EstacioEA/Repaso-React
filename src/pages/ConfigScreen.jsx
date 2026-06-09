import React, { useState } from 'react';
import { 
  Typography, 
  FormControl, 
  InputLabel, 
  Select, 
  MenuItem, 
  TextField, 
  Button, 
  Box, 
  CircularProgress 
} from '@mui/material';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import { useQuiz } from '../context/QuizContext';

/**
 * --- PANTALLA DE CONFIGURACIÓN ---
 * Este componente demuestra cómo manejar formularios y estados locales en React.
 */
const ConfigScreen = () => {
  // Obtenemos funciones y datos del contexto global
  const { categories, startGame } = useQuiz();

  // --- ESTADO LOCAL (Local State) ---
  /**
   * ¿POR QUÉ LOCAL?: Estos valores solo importan mientras el usuario llena el formulario.
   * No necesitamos que toda la aplicación sepa qué categoría está seleccionando 
   * el usuario momentáneamente. Una vez que pulsa "Start", enviamos estos datos 
   * al contexto global y el estado local se puede descartar.
   */
  const [selectedCategory, setSelectedCategory] = useState('');
  const [difficulty, setDifficulty] = useState('easy');
  const [amount, setAmount] = useState(10);
  const [loading, setLoading] = useState(false);

  /**
   * --- MANEJO DE FORMULARIOS ---
   * En React usamos "Controlled Components" (Componentes Controlados).
   * El valor del input está ligado a una variable de estado y se actualiza con un evento 'onChange'.
   */
  const handleSubmit = async (e) => {
    e.preventDefault(); // Evitamos que la página se recargue
    setLoading(true);
    
    // Llamamos a la acción global para iniciar el juego con los datos locales
    await startGame(selectedCategory, difficulty, amount);
    setLoading(false);
  };

  // Renderizado de carga mientras se obtienen las categorías inicialmente
  if (categories.length === 0) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', p: 5 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box component="form" onSubmit={handleSubmit}>
      <Typography variant="h4" gutterBottom align="center">
        Configuración del Quiz
      </Typography>
      <Typography variant="body1" sx={{ mb: 4 }} align="center" color="textSecondary">
        Personaliza tu sesión de entrenamiento
      </Typography>

      {/* Selección de Categoría - Componente Controlado */}
      <FormControl fullWidth sx={{ mb: 3 }}>
        <InputLabel id="category-label">Categoría</InputLabel>
        <Select
          labelId="category-label"
          value={selectedCategory}
          label="Categoría"
          onChange={(e) => setSelectedCategory(e.target.value)}
          required
        >
          {categories.map((cat) => (
            <MenuItem key={cat.id} value={cat.id}>
              {cat.name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* Selección de Dificultad */}
      <FormControl fullWidth sx={{ mb: 3 }}>
        <InputLabel id="difficulty-label">Dificultad</InputLabel>
        <Select
          labelId="difficulty-label"
          value={difficulty}
          label="Dificultad"
          onChange={(e) => setDifficulty(e.target.value)}
          required
        >
          <MenuItem value="easy">Fácil</MenuItem>
          <MenuItem value="medium">Media</MenuItem>
          <MenuItem value="hard">Difícil</MenuItem>
        </Select>
      </FormControl>

      {/* Cantidad de Preguntas */}
      <TextField
        fullWidth
        type="number"
        label="Número de Preguntas"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        inputProps={{ min: 5, max: 50 }}
        sx={{ mb: 4 }}
        required
      />

      {/* Botón de envío */}
      <Button
        type="submit"
        fullWidth
        variant="contained"
        size="large"
        startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <PlayArrowIcon />}
        disabled={loading}
        sx={{ py: 1.5 }}
      >
        {loading ? 'Cargando Preguntas...' : 'Empezar Quiz'}
      </Button>
    </Box>
  );
};

export default ConfigScreen;

