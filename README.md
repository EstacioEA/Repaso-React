# Aplicación de Trivia Quiz - Entrenamiento Corporativo

Estimado profesor, para esta tarea decidí implementar el uso de inteligencia artificial como una guía estratégica. Mi objetivo fue utilizarla para construir la aplicación paso a paso, comprendiendo cada decisión técnica, y emplear el resultado final como un material de estudio y repaso detallado para los exámenes. A continuación, presento la bitácora de desarrollo con todo el proceso documentado.

## Características Principales
- Configuración de Quiz: Selección de categoría, dificultad y cantidad de preguntas.
- Retroalimentación Inmediata: Respuesta visual instantánea después de cada pregunta.
- Puntaje en Tiempo Real: Seguimiento del puntaje durante toda la sesión.
- Persistencia: El progreso se guarda en localStorage, permitiendo retomar la sesión tras recargar la página.
- Resumen de Resultados: Análisis final con porcentaje de precisión y revisión de respuestas.

---

## Bitácora de Desarrollo 

### 1. Descripción de Componentes

#### Componente App
- Propósito: Actúa como el orquestador principal. Maneja el renderizado condicional de las tres pantallas principales (Configuración, Juego, Resultados).
- Manejo de Estado: Utiliza el contexto useQuiz para leer las banderas gameState.isGameActive y gameState.isFinished.

#### Componente QuestionCard 
- Propósito: Muestra una pregunta individual y sus opciones. Maneja la mezcla de respuestas y la retroalimentación.
- Props:
  - question: Objeto de la pregunta actual desde la API.
  - onAnswer: Callback para notificar la elección del usuario.
  - isAnswered: Booleano para deshabilitar interacciones.
  - feedback: Objeto con la información de la respuesta correcta.
- useState:
  - shuffledAnswers: Almacena el orden aleatorio de las respuestas. POR QUÉ: Necesario para evitar que el usuario memorice la posición de las respuestas correctas.
- useEffect:
  - Efecto 1: Mezcla las respuestas cada vez que la prop question cambia. POR QUÉ: Asegura que cada nueva pregunta comience con un orden aleatorio fresco.

#### Componente ConfigScreen
- Propósito: Formulario para configurar los parámetros del quiz.
- useState:
  - selectedCategory, difficulty, amount: Estado local del formulario. POR QUÉ: Estos valores son temporales y solo se vuelven globales (en el Contexto) cuando el usuario inicia el juego.

#### Componente GameScreen
- Propósito: Gestiona la interfaz del juego activo, incluyendo la barra de progreso y el botón de Siguiente.
- Lógica: Calcula el porcentaje de progreso y provee los datos al QuestionCard.

#### Componente ResultsScreen
- Propósito: Muestra estadísticas finales y permite reiniciar el juego.
- Lógica: Calcula la precisión basada en el puntaje y el total de preguntas desde el Contexto.

---

### 2. Decisiones sobre Context API

Se utilizó un QuizContext global para gestionar el estado compartido de la aplicación.

- gameState (Objeto): Almacena el índice actual, puntaje, preguntas y estados de activación.
  - POR QUÉ Global: El índice y el puntaje son necesarios en el Header (lectura), GameScreen (lectura/escritura) y ResultsScreen (lectura).
- categories (Array): Lista de categorías de la API.
  - POR QUÉ Global: Se obtiene una vez al inicio y es usada por ConfigScreen.
- userAnswers (Array): Historial de todas las selecciones.
  - POR QUÉ Global: Utilizado para la persistencia y la revisión final en ResultsScreen.

---

### 3. Manejo de Estado y Efectos (useState/useEffect)

#### Estrategia de Persistencia (localStorage)
- Lógica: Se implementaron dos useEffect dentro del QuizProvider.
- Efecto de Guardado: Observa [gameState, userAnswers]. Cada vez que cambian, escribe en localStorage. POR QUÉ: Asegura que el usuario no pierda el progreso si cierra la pestaña.
- Efecto de Carga: Se ejecuta solo una vez al montar ([]). Verifica datos existentes e hidrata el estado.

#### Integración con API
- Lógica: useEffect en QuizProvider carga las categorías al inicio.
- Lógica: La función startGame realiza la llamada Axios para obtener preguntas antes de activar el juego.

---

### 4. Prompts de IA y Uso

El desarrollo de esta aplicación se realizó de manera progresiva, utilizando la IA como un tutor técnico. A continuación, se detallan los prompts principales que guiaron la construcción paso a paso:

1. **Prompt de Inicio y Arquitectura:**
   - *Consulta:* "Hola. Necesito construir una aplicación de Trivia en React que consuma la API de Open Trivia DB. Quiero que me ayudes a diseñarla paso a paso, explicando cada decisión técnica porque este repositorio me servirá para repasar para mi examen de React. Empecemos por la estructura de archivos, la configuración de Vite y cómo crear un Context API que maneje el estado global (puntuación, preguntas y categorías) y que además persista los datos en localStorage."
   - *Uso:* Estableció la base del proyecto, el `QuizContext` y la lógica de persistencia.

2. **Prompt de Integración de API y Servicios:**
   - *Consulta:* "¿Cómo puedo configurar Axios para traer las categorías y las preguntas desde Open Trivia DB? Además, la API me devuelve caracteres raros como `&quot;`. ¿Cómo puedo decodificar eso de forma sencilla en mis componentes? Explícame cómo estructurar estos servicios para que sean fáciles de reutilizar."
   - *Uso:* Creación de `triviaApi.js` y el utilitario de decodificación de HTML.

3. **Prompt de Lógica del Juego y Componente Requerido:**
   - *Consulta:* "Ahora ayúdame a crear el componente `QuestionCard`. Necesito que reciba la pregunta y las respuestas, pero las respuestas deben salir en orden aleatorio cada vez. También necesito que al hacer clic en una opción se muestre inmediatamente si es correcta o no, y que se bloqueen los botones. Explícame el uso de `useEffect` para el mezclado de respuestas."
   - *Uso:* Implementación de la lógica central de juego y el componente `QuestionCard` con sus respectivos hooks.

4. **Prompt de Flujo de Pantallas y Refinamiento:**
   - *Consulta:* "Finalmente, integremos todo en pantallas separadas: `ConfigScreen` para el formulario inicial, `GameScreen` para el juego y `ResultsScreen` para el resumen. ¿Cómo puedo usar el estado de mi Context para que el componente `App` decida qué pantalla mostrar? Explícame el flujo de navegación sin usar librerías externas."
   - *Uso:* Orquestación final en `App.jsx` y finalización de las interfaces de usuario.

---

## Tecnologías Utilizadas
- Framework: React 18 + Vite
- Estilos: Material-UI (MUI)
- Cliente HTTP: Axios
- Estado: Context API
- Utilidades: html-entities

## Instrucciones de Ejecución
1. Instalar dependencias: npm install
2. Ejecutar servidor de desarrollo: npm run dev
