export default [
  {
    id: 'q1',
    text: 'Which of the following definitions best describes React.js?',
    answers: [
      'A library to build user interfaces with help of declarative code.',
      'A library for managing state in web applications.',
      'A framework to build user interfaces with help of imperative code.',
      'A library used for building mobile applications only.',
    ],
  },
  {
    id: 'q2',
    text: 'What purpose do React hooks serve?',
    answers: [
      'Enabling the use of state and other React features in functional components.',
      'Creating responsive layouts in React applications.',
      'Handling errors within the application.',
      'Part of the Redux library for managing global state.',
    ],
  },
  {
    id: 'q3',
    text: 'Can you identify what JSX is?',
    answers: [
      'A JavaScript extension that adds HTML-like syntax to JavaScript.',
      'A JavaScript library for building dynamic user interfaces.',
      'A specific HTML version that was explicitly created for React.',
      'A tool for making HTTP requests in a React application.',
    ],
  },
  {
    id: 'q4',
    text: 'What is the most common way to create a component in React?',
    answers: [
      'By defining a JavaScript function that returns a renderable value.',
      'By defining a custom HTML tag in JavaScript.',
      'By creating a file with a .jsx extension.',
      'By using the "new" keyword followed by the component name.',
    ],
  },
  {
    id: 'q5',
    text: 'What does the term "React state" imply?',
    answers: [
      'An object in a component that holds values and may cause the component to render on change.',
      'The lifecycle phase a React component is in.',
      'The overall status of a React application, including all props and components.',
      'A library for managing global state in React applications.',
    ],
  },
  {
    id: 'q6',
    text: 'How do you typically render list content in React apps?',
    answers: [
      'By using the map() method to iterate over an array of data and returning JSX.',
      'By using the for() loop to iterate over an array of data and returning JSX.',
      'By using the forEach() method to iterate over an array of data and returning JSX.',
      'By using the loop() method to iterate over an array of data and returning JSX.',
    ],
  },
  {
    id: 'q7',
    text: 'Which approach can NOT be used to render content conditionally in React?',
    answers: [
      'Using the #if template syntax.',
      'Using a ternary operator.',
      'Using the && operator.',
      'Using an if-else statement.',
    ],
  },
  {
    id: 'q8',
    text: 'What is the main role of props in React?',
    answers: [
      'To pass data from a parent component to a child component.',
      'To manage the component’s internal state.',
      'To update the DOM directly.',
      'To handle component lifecycle events.',
    ],
  },
  {
    id: 'q9',
    text: 'Which hook would you use to perform side effects in a functional component?',
    answers: [
      'useEffect',
      'useState',
      'useMemo',
      'useReducer',
    ],
  },
  {
    id: 'q10',
    text: 'What is the purpose of the key prop in React lists?',
    answers: [
      'To help React identify which items have changed, been added, or removed.',
      'To set a unique HTML id attribute for list items.',
      'To encrypt list data before rendering.',
      'To apply CSS styles to list elements.',
    ],
  },
  {
    id: 'q11',
    text: 'What is the correct way to update state based on the previous state value?',
    answers: [
      'Passing a function to setState or useState’s setter function.',
      'Directly modifying the state object.',
      'Using a for loop to iterate and change state.',
      'Calling setState without arguments.',
    ],
  },
  {
    id: 'q12',
    text: 'What will happen if you call setState multiple times in one function?',
    answers: [
      'React may batch the updates for performance optimization.',
      'React will crash with an error.',
      'Each update will re-render the component instantly.',
      'The updates will be ignored.',
    ],
  },
  {
    id: 'q13',
    text: 'Which hook is used to optimize performance by memoizing a computed value?',
    answers: [
      'useMemo',
      'useEffect',
      'useCallback',
      'useRef',
    ],
  },
  {
    id: 'q14',
    text: 'What is the purpose of React.Fragment?',
    answers: [
      'To group multiple elements without adding extra nodes to the DOM.',
      'To create a reusable component.',
      'To add styling to multiple elements.',
      'To handle asynchronous operations.',
    ],
  },
  {
    id: 'q15',
    text: 'What is the difference between controlled and uncontrolled components?',
    answers: [
      'Controlled components have their form data managed by React state; uncontrolled components store data in the DOM.',
      'Uncontrolled components can’t handle form inputs.',
      'Controlled components work only in class components.',
      'There is no difference between them.',
    ],
  },
  {
    id: 'q16',
    text: 'What does useRef primarily provide?',
    answers: [
      'A way to persist a mutable value without causing re-renders.',
      'A way to trigger side effects.',
      'A way to store global state.',
      'A way to memoize functions.',
    ],
  },
  {
    id: 'q17',
    text: 'How does React Router help in a React application?',
    answers: [
      'It enables navigation between views without full page reloads.',
      'It handles HTTP requests.',
      'It manages global state.',
      'It compiles JSX into JavaScript.',
    ],
  },
  {
    id: 'q18',
    text: 'What does the useCallback hook do?',
    answers: [
      'Memoizes a function so it is not recreated on every render unless dependencies change.',
      'Memoizes a value.',
      'Executes code after a component renders.',
      'Triggers a re-render of the component.',
    ],
  },
  {
    id: 'q19',
    text: 'What is the virtual DOM in React?',
    answers: [
      'A lightweight copy of the real DOM that React uses to optimize updates.',
      'The browser’s DOM API.',
      'A plugin to manage HTML in JavaScript.',
      'A debugging tool in React DevTools.',
    ],
  },
  {
    id: 'q20',
    text: 'Why should you avoid mutating state directly in React?',
    answers: [
      'Because React may not detect the change and will not re-render the component.',
      'Because it will always throw an error.',
      'Because it will clear all props.',
      'Because React automatically resets state on every render.',
    ],
  },
];
