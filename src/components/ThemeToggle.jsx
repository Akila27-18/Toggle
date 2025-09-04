import { useTheme } from "../context/ThemeContext";

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="px-4 py-2 rounded-lg shadow-md transition 
                 bg-gray-200 text-black dark:bg-gray-800 dark:text-white"
    >
      Switch to {theme === "light" ? "Dark 🌙" : "Light 🌞"} Mode
    </button>
  );
}

export default ThemeToggle;
