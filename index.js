// ThemeContext.js
import React, { createContext, useState, useEffect } from 'react';

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('light');

  // Carregar tema do localStorage
  useEffect(() => {
    const storedTheme = localStorage.getItem('theme');
    if (storedTheme) setTheme(storedTheme);
  }, []);

  // Salvar tema no localStorage
  useEffect(() => {
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = (newTheme) => setTheme(newTheme);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};


// Header.js
import React, { useContext } from 'react';
import { ThemeContext } from './ThemeContext';

export const Header = () => {
  const { toggleTheme } = useContext(ThemeContext);

  return (
    <header>
      <h1>Meu Sistema de Tema</h1>
      <div>
        <button onClick={() => toggleTheme('light')}>Light</button>
        <button onClick={() => toggleTheme('dark')}>Dark</button>
        <button onClick={() => toggleTheme('blue')}>Blue</button>
      </div>
    </header>
  );
};
Content

// Content.js
import React, { useContext } from 'react';
import { ThemeContext } from './ThemeContext';

export const Content = () => {
  const { theme } = useContext(ThemeContext);

  return (
    <main className={`theme-${theme}`} style={{ minHeight: '200px', padding: '1rem' }}>
      <p>O tema atual muda a cor deste texto e do fundo!</p>
    </main>
  );
};



// Footer.js
import React, { useContext } from 'react';
import { ThemeContext } from './ThemeContext';

export const Footer = () => {
  const { theme } = useContext(ThemeContext);

  return (
    <footer className={`theme-${theme}`}>
      <p>Tema atual: {theme}</p>
    </footer>
  );
};

// App.js
import React, { useContext } from 'react';
import { ThemeProvider, ThemeContext } from './ThemeContext';
import { Header } from './Header';
import { Content } from './Content';
import { Footer } from './Footer';
import './theme.css';

const AppContent = () => {
  const { theme } = useContext(ThemeContext);
  return (
    <div className={`theme-${theme}`}>
      <Header />
      <Content />
      <Footer />
    </div>
  );
};

export const App = () => (
  <ThemeProvider>
    <AppContent />
  </ThemeProvider>
);
