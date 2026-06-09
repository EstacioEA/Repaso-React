import React, { createContext, useState, useEffect, useContext } from 'react';
import { getCategories, getQuestions } from '../services/triviaApi';

/**
 * --- CONTEXTO EN REACT ---
 * El Context API permite pasar datos a través del árbol de componentes sin tener que
 * pasar props manualmente en cada nivel (prop drilling).
 */
const QuizContext = createContext();

/**
 * --- HOOK PERSONALIZADO (Custom Hook) ---
 * Una convención común es crear un hook para consumir el contexto de forma más sencilla.
 * Esto evita tener que importar 'useContext' y el objeto 'QuizContext' en cada componente.
 */
export const useQuiz = () => {
  const context = useContext(QuizContext);
  if (!context) {
    throw new Error('useQuiz debe usarse dentro de un QuizProvider');
  }
  return context;
};

/**
 * --- COMPONENTE PROVEEDOR (Provider) ---
 * Este componente envuelve a la aplicación (o una parte de ella) y "provee" el estado
 * global a todos sus hijos.
 */
export const QuizProvider = ({ children }) => {
  // --- ESTADO (useState) ---
  // useState define variables que, al cambiar, provocan que React vuelva a renderizar el componente.

  // Categorías obtenidas de la API
  const [categories, setCategories] = useState([]);
  
  // Estado complejo del juego (un objeto para agrupar valores relacionados)
  const [gameState, setGameState] = useState({
    currentQuestionIndex: 0,
    score: 0,
    totalQuestions: 10,
    selectedCategory: '',
    difficulty: 'easy',
    questions: [],
    isGameActive: false,
    isAnswered: false, 
    isFinished: false, 
  });

  // Historial de respuestas del usuario
  const [userAnswers, setUserAnswers] = useState([]);

  // --- EFECTOS (useEffect) ---
  // useEffect se usa para manejar "efectos secundarios" como llamadas a APIs,
  // suscripciones o manipulación del DOM.

  // EFECTO 1: Carga inicial de persistencia y datos base
  // El array vacío [] significa que solo se ejecuta una vez cuando el componente se monta.
  useEffect(() => {
    // Recuperar datos de localStorage para persistencia tras refrescar página
    const savedState = localStorage.getItem('quizGameState');
    const savedAnswers = localStorage.getItem('quizUserAnswers');

    if (savedState && savedAnswers) {
      setGameState(JSON.parse(savedState));
      setUserAnswers(JSON.parse(savedAnswers));
    }

    // Llamada asíncrona a la API
    const fetchCategories = async () => {
      try {
        const cats = await getCategories();
        setCategories(cats);
      } catch (err) {
        console.error('Error al cargar categorías:', err);
      }
    };
    fetchCategories();
  }, []);

  // EFECTO 2: Guardar estado automáticamente cuando cambie
  // Se ejecuta cada vez que 'gameState' o 'userAnswers' cambian (indicado en el array de dependencias).
  useEffect(() => {
    if (gameState.isGameActive || gameState.isFinished) {
      localStorage.setItem('quizGameState', JSON.stringify(gameState));
      localStorage.setItem('quizUserAnswers', JSON.stringify(userAnswers));
    }
  }, [gameState, userAnswers]);

  // --- ACCIONES (Funciones que modifican el estado) ---

  /**
   * Inicia un nuevo juego.
   * Es una función asíncrona porque espera la respuesta de la API.
   */
  const startGame = async (category, difficulty, amount) => {
    try {
      const fetchedQuestions = await getQuestions(amount, category, difficulty);
      
      const newState = {
        currentQuestionIndex: 0,
        score: 0,
        totalQuestions: parseInt(amount),
        selectedCategory: category,
        difficulty: difficulty,
        questions: fetchedQuestions,
        isGameActive: true,
        isAnswered: false,
        isFinished: false,
      };

      setGameState(newState);
      setUserAnswers([]); 
    } catch (error) {
      alert('Error al iniciar el juego: ' + error.message);
    }
  };

  /**
   * Procesa la respuesta seleccionada por el usuario.
   */
  const submitAnswer = (selectedAnswer) => {
    const currentQuestion = gameState.questions[gameState.currentQuestionIndex];
    const isCorrect = selectedAnswer === currentQuestion.correct_answer;

    // Calculamos el nuevo puntaje basado en el anterior
    const newScore = isCorrect ? gameState.score + 1 : gameState.score;

    const newAnswer = {
      questionIndex: gameState.currentQuestionIndex,
      selectedAnswer,
      isCorrect,
    };

    // Actualizamos el historial (inmutabilidad: creamos un nuevo array)
    setUserAnswers([...userAnswers, newAnswer]);
    
    // Actualizamos el estado del juego
    setGameState({
      ...gameState, // Mantenemos el resto del objeto igual
      score: newScore,
      isAnswered: true,
    });
  };

  /**
   * Avanza a la siguiente pregunta.
   */
  const nextQuestion = () => {
    const nextIndex = gameState.currentQuestionIndex + 1;
    
    if (nextIndex < gameState.totalQuestions) {
      setGameState({
        ...gameState,
        currentQuestionIndex: nextIndex,
        isAnswered: false,
      });
    } else {
      // Si no hay más preguntas, marcamos el juego como finalizado
      setGameState({
        ...gameState,
        isGameActive: false,
        isFinished: true,
      });
    }
  };

  /**
   * Reinicia el juego y limpia la persistencia.
   */
  const resetGame = () => {
    setGameState({
      ...gameState,
      isGameActive: false,
      isFinished: false,
      currentQuestionIndex: 0,
      score: 0,
    });
    setUserAnswers([]);
    localStorage.removeItem('quizGameState');
    localStorage.removeItem('quizUserAnswers');
  };

  // El objeto 'value' contiene todo lo que queremos exponer a los componentes hijos
  const value = {
    categories,
    gameState,
    userAnswers,
    startGame,
    submitAnswer,
    nextQuestion,
    resetGame,
  };

  return <QuizContext.Provider value={value}>{children}</QuizContext.Provider>;
};

