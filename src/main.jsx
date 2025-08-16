import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/Movie.css';
import "./styles/App.css";
import Home from './pages/HomePage.jsx';
import MovieDetailsPage from './pages/MovieDetailsPage.jsx';
import { createBrowserRouter, RouterProvider } from 'react-router-dom'; 

// Router configuration
const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />,
  },
  {
    path: '/movie/:imdbID',
    element: <MovieDetailsPage />,
  },
]);

const rootElement = document.getElementById('root');
if (rootElement) {
  createRoot(rootElement).render(
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>
  );
}
