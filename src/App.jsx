import { ThemeProvider, useTheme } from "./context/ThemeContext";
import ThemeToggle from "./components/ThemeToggle";

function Content() {
  const { theme } = useTheme();
  return (
    <div className="flex flex-col items-center justify-center min-h-screen 
                    bg-white text-black dark:bg-gray-900 dark:text-white 
                    transition-colors duration-500">
      <h1 className="text-3xl font-bold mb-6">
        {theme === "light" ? "Light Theme 🌞" : "Dark Theme 🌙"}
      </h1>
      <ThemeToggle />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <Content />
    </ThemeProvider>
  );
}

export default App;
