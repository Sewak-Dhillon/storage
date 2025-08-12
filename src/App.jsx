import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AuthPage from "./pages/AuthPage";
import Dashboard from "./pages/Dashboard";
import { PersistGate } from "redux-persist/integration/react";
import { persistor, store } from "./redux/Store";
import { Provider } from "react-redux";
import { ToastContainer } from "react-toastify";
import Wrapper from "./components/Wrapper";
import Subscription from "./components/Subscription";
import Contact from "./components/Contact";
import Profile from "./components/Profile";
import Setting from "./components/Setting";
import Notes from "./components/Notes";
import Chats from "./components/Chats";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <AuthPage />,
    },
    {
      path: "/dashboard",
      element: <Dashboard />,
      children:[
        {
          path:"",
          element:<Wrapper/>
        },
        {
          path:"subscription",
          element:<Subscription/>
        },
        {
          path:"contact",
          element:<Contact/>
        },
        {
          path:"profile",
          element:<Profile/>
        },
        {
          path:"setting",
          element:<Setting/>
        },
        {
          path:"tasks",
          element:<Notes/>
        },
        {
          path:"chats",
          element:<Chats/>
        },
      ]
    },
  ]);

  return (
    <Provider store={store}>  
      <PersistGate loading={null} persistor={persistor}>
        <RouterProvider router={router} />
        <ToastContainer/>
      </PersistGate>
    </Provider>
  );
}

export default App;
