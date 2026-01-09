import { Provider } from 'react-redux';
import './App.css';
import Body from './components/Body';
import Head from './components/Head';
import store from './store/store';
import { createBrowserRouter, RouterProvider } from 'react-router';
import MainContainer from './components/MainContainer';
import Watchpage from './components/Watchpage';

const appRouter = createBrowserRouter([
    {
    path: '/',
    element: <Body />,
    children:[
      {
        path: '/',
        element: <MainContainer />
      },
      {
        path: 'watch',
        element: <Watchpage />
      }
    ],
  },

])

function App() {
  return (
    <Provider store={store}>
      <RouterProvider router={appRouter} />
    </Provider>
  );
}

export default App;