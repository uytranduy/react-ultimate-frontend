
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './components/learn/todo/todo.css'
import '../node_modules/bootstrap/dist/css/bootstrap.min.css';
import '../node_modules/bootstrap/dist/js/bootstrap.bundle.min.js';
import './style/global.css'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import LoginPage from './pages/login.jsx';
import UserPage from './pages/user.jsx';
import BookPage from './pages/book.jsx';
import RegisterPage from './pages/register.jsx';
import TodoApp from './components/learn/todo/TodoApp.jsx';
import ErrorPage from './pages/error.jsx';

import { AuthWrapper } from './components/context/auth.context.jsx';
import PrivateRoute from './pages/private.route.jsx';
import '../node_modules/nprogress/nprogress.css'
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <TodoApp />
      },
      {
        path: "/users",
        element: <UserPage />,
      },
      {
        path: "/books",
        element: (
        <PrivateRoute>
          <BookPage />
        </PrivateRoute>
        ),
      }
    ]
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/register",
    element: <RegisterPage />,
  }


]);
ReactDOM.createRoot(document.getElementById('root')).render(

  // <React.StrictMode>
  <AuthWrapper>
    <RouterProvider router={router} />
  </AuthWrapper>

  // </React.StrictMode>,
)
