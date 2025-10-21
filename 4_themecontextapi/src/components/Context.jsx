import React from "react";
import { useTheme } from "./ThemeContext";

const Context = () => {
  const { theme } = useTheme();
  return (
    <main>
      <p>The current theme is {theme}</p>
    </main>
  );
};

export default Context;
