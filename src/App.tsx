import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Home, NotFound } from "./Pages";
import { MasterLayout } from "./Components";

import { useEffect, useState } from "react"
import Loader from "./Pages/Loader/Loader";

function App() {
     const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (loading){
     return <Loader loading={loading}/>
  }
  const routes = createBrowserRouter(
    [
      {
        path: "/",
        element: <MasterLayout />,
        errorElement: <NotFound/>,
        children: [
          { index: true, element: <Home /> },
          { path: "home", element: <Home /> },
        ],
      },
    ],
    {
      basename: "/hs-landing-page/",
    }
  );
  return <RouterProvider router={routes} />;
}

export default App;
