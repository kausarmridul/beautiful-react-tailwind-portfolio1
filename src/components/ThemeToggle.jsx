import { Moon, Sun } from "lucide-react";
import { useEffect } from "react";
import { cn } from "../lib/utils";

function ThemeToggle({ isDarkMode, setIsDarkMode }) {
  useEffect(() => {
    const storedTheme = localStorage.getItem("theme");
    if (storedTheme === "dark") {
      setIsDarkMode(true);
      document.documentElement.classList.add("dark");
    } else {
      localStorage.setItem("theme", "light");
      setIsDarkMode(false);
    }
  }, []);
  const toggleTheme = () => {
    if (isDarkMode) {
      setIsDarkMode(false);
      localStorage.setItem("theme", "light");
      document.documentElement.classList.remove("dark");
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setIsDarkMode(true);
    }
  };
  return (
    <>
      <button
        onClick={toggleTheme}
        className={cn(
          "rounded-full cursor-pointer duration-300 transition-all hover:-translate-y-0.5",
          "focus:outline-hidden",
        )}
      >
        {isDarkMode ? (
          <Sun className="h-6 w-6 text-yellow-300" />
        ) : (
          <Moon className="h-6 w-6 text-blue-900" />
        )}
      </button>
    </>
  );
}

export default ThemeToggle;
