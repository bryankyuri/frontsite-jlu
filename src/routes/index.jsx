import React from 'react';
import { createBrowserRouter } from 'react-router-dom';
import Layout from '../components/Layout';
import Home from '../pages/Home';
import About from '../pages/About';
import Contact from '../pages/Contact';
import IndustriesAndCases from '../pages/IndustriesAndCases';
import Products from '../pages/Products';
import Services from '../pages/Services';
import NotFound from '../pages/NotFound';
import { ScrollToTop } from '../components/ScrollToTop';
import { RouterProgress } from '../components/RouterProgress';
import Company from '../pages/Company';

export const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <>
        <RouterProgress />
        <ScrollToTop>
          <Layout />
        </ScrollToTop>
      </>
    ),
    children: [
      {
        index: true,
        element: <Home />,
        loader: () => null
      },
      {
        path: 'about',
        element: <About />,
        loader: () => null
      },
      {
        path: 'company',
        element: <Company />,
        loader: () => null
      },
      {
        path: 'industries-use-cases',
        element: <IndustriesAndCases />,
        loader: () => null
      },
      {
        path: 'contact-us',
        element: <Contact />,
        loader: () => null
      },
      {
        path: 'solutions-products',
        element: <Products />,
        loader: () => null
      },
      {
        path: 'services',
        element: <Services />,
        loader: () => null
      },
      {
        path: '*',
        element: <NotFound />
      }
    ]
  }
]);

export default router;