import { createBrowserRouter } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Home from '../pages/Home';
import Services from '../pages/Services';
import Industries from '../pages/Industries';
import About from '../pages/About';
import Careers from '../pages/Careers';
import Contact from '../pages/Contact';
import AiSolutions from '../pages/AiSolutions';
import Blog from '../pages/Blog';
import NotFound from '../pages/NotFound';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'services', element: <Services /> },
      { path: 'industries', element: <Industries /> },
      { path: 'about', element: <About /> },
      { path: 'careers', element: <Careers /> },
      { path: 'contact', element: <Contact /> },
      { path: 'ai-solutions', element: <AiSolutions /> },
      { path: 'blog', element: <Blog /> },
      { path: '*', element: <NotFound /> }, // 404 catch-all
    ],
  },
]);
