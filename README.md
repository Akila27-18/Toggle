# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

counter


import { useState, useEffect } from "react";
This imports React Hooks:

useState → lets you store and update state variables in a function component.

useEffect → lets you run side effects (like setting up intervals, fetching data, etc.).

js
Copy code
const Timer = () => {
Declares a functional component named Timer.

In React, components are just functions that return UI elements (JSX).

js
Copy code
  const [seconds, setSeconds] = useState(0);
Declares a state variable called seconds, initialized with 0.

setSeconds is the function used to update seconds.

Whenever setSeconds is called, React will re-render the component with the new value.

js
Copy code
  useEffect(() => {
This hook runs after the component is rendered.

It’s used to run side effects (like timers, subscriptions, data fetching).

js
Copy code
    const interval = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
setInterval schedules a function to run every 1000 milliseconds (1 second).

Inside it, setSeconds is called with a callback:

(prev) => prev + 1 → takes the previous state (prev) and increments it by 1.

This ensures the counter updates correctly, even if multiple updates happen quickly.

js
Copy code
    return () => clearInterval(interval); // Cleanup function
This is the cleanup function for the effect.

When the component unmounts (or before running the effect again), clearInterval(interval) stops the timer.

Prevents memory leaks and duplicate intervals.

js
Copy code
  }, []);
The empty dependency array [] means:

Run this effect only once when the component first mounts.

It won’t re-run on updates.

js
Copy code
  return <h2>Timer: {seconds}s</h2>;
This is the UI output (JSX).

It displays the current seconds value inside an <h2> element.

Example output: Timer: 5s.

js
Copy code
};
export default Timer;
Closes the component function.

export default Timer; → allows you to import this component into another file.

🔑 Summary
This component:

Starts a timer when it mounts.

Increases seconds by 1 every second.

Displays the current number of seconds.

Cleans up the timer when the component unmounts.

