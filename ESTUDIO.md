# Guía de Estudio: Conceptos Clave de React

Esta guía resume los conceptos aplicados en el proyecto de Trivia Quiz y sirve como material de repaso para entender cómo se construye una aplicación moderna con React.

## 1. Componentes y JSX
Los componentes son las piezas de construcción de React. Permiten dividir la interfaz en partes independientes y reutilizables.
- **JSX**: Una extensión de sintaxis que parece HTML pero funciona dentro de JavaScript. Permite describir cómo debería verse la UI.
- **Composición**: Un componente puede contener otros componentes (ej: `App` contiene `Header`, `Container` y pantallas).

## 2. Hooks Esenciales
Los Hooks permiten "engancharse" al estado y otras funcionalidades de React sin escribir clases.

### `useState`
Maneja el estado local de un componente. Cuando el estado cambia, React vuelve a renderizar el componente.
```javascript
const [valor, setValor] = useState(inicial);
```
*Uso en el proyecto:* `ConfigScreen.jsx` maneja la selección del usuario antes de empezar el juego.

### `useEffect`
Maneja efectos secundarios (llamadas a API, timers, persistencia).
```javascript
useEffect(() => {
  // Código a ejecutar
}, [dependencias]);
```
*Uso en el proyecto:* Carga de categorías iniciales y guardado en `localStorage` en `QuizContext.jsx`.

### `useContext`
Permite acceder al estado global sin pasar props nivel por nivel.
*Uso en el proyecto:* Centralización de la lógica del juego en `QuizContext.jsx`.

## 3. Manejo de Estado Global (Context API)
El Context API es ideal para estados que necesitan muchos componentes (puntuación, configuración del juego, usuario autenticado).
1. **createContext**: Crea el objeto contexto.
2. **Provider**: Envuelve la app y entrega los valores.
3. **Consumer (useContext)**: Los componentes hijos acceden a los valores.

## 4. Consumo de APIs (Axios)
Utilizamos `axios` para realizar peticiones HTTP. Las llamadas suelen ser asíncronas (`async/await`) y se disparan dentro de un `useEffect` o una función de evento.

## 5. Renderizado Condicional
Técnica para mostrar diferentes componentes según una condición.
```javascript
{ isGameActive ? <GameScreen /> : <ConfigScreen /> }
```
*Uso en el proyecto:* `App.jsx` decide qué pantalla mostrar según el estado del juego.

## 6. Listas y Keys
Cuando renderizamos una lista de elementos (como las categorías o respuestas), debemos usar la prop `key` para ayudar a React a identificar qué elementos han cambiado.
```javascript
{items.map(item => <li key={item.id}>{item.name}</li>)}
```

## 7. Librerías de UI (Material UI)
El proyecto utiliza `@mui/material` para componentes pre-diseñados (Botones, Inputs, Layouts), lo que acelera el desarrollo y da un aspecto profesional.

---
*Tip de estudio: Revisa los comentarios añadidos en el código fuente (marcados como --- CONCEPTO ---) para ver estos puntos aplicados en tiempo real.*
