import './App.css'
import RootLayout from './layouts/RootLayout';import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Lab01 from './pages/lab01.jsx';
import Lab02 from './pages/lab02.jsx';
import Home from './pages/home.jsx';
import Lab03 from './pages/Lab3Page.jsx';
import Lab04 from './pages/lab04.jsx';
import NotFound from './pages/notFound.jsx';
import { Routes, Route } from 'react-router';
import AppContext from './data/AppContext';
import AppReducer from './data/AppReducer';
import { data } from './module-data.js'; 
import { useReducer } from 'react';
import Lab4ProviderLayout from './layouts/Lab4ProviderLayout.jsx';
import Lab4AddForm from './pages/lab04/lab04AddForm.jsx';
import Lab4EditForm from './pages/lab04/lab04EditForm.jsx';
import AppProvider from './layouts/AppProvider.jsx';
import Lab5AddForm from './pages/lab05/lab05AddForm.jsx';
import Lab5EditForm from './pages/lab05/lab05EditForm.jsx';
import Lab5ProviderLayout from './layouts/Lab5ProviderLayout.jsx';
import Lab5Page from './pages/lab05/lab05Page.jsx';
import Lab05 from './pages/lab05.jsx';
import UserPage from './pages/lab05/UserPage.jsx';
import PostCommentsPage from './pages/lab05/PostCommentsPage.jsx';

function App() {
  // const [state, appDispatch] = useReducer(AppReducer, data);

  return (
    <>
      <Routes>
        <Route element={<RootLayout />}>
          <Route path="/home" element={<Home />} />

          <Route path="/lab01" element={<Lab01 />} />

          <Route path="/lab02/:id?" element={<Lab02 />} />

          <Route path="/lab03" element={<Lab03 />} />

          <Route path="/lab04" element={<Lab4ProviderLayout />}>
            <Route index element={<Lab04 />} />
            <Route path="add" element={<Lab4AddForm />} />
            <Route path="edit/:id?" element={<Lab4EditForm />} />
          </Route>

          <Route path="/lab05Hooks" element={<Lab5ProviderLayout />}>
            <Route index element={<Lab05 />} />
            <Route path="add" element={<Lab5AddForm />} />
            <Route path="edit/:id" element={<Lab5EditForm />} />
          </Route>

          <Route path="/lab05" element={<Lab5ProviderLayout />}>
            <Route index element={<Lab5Page />} />
            <Route path="users/:id" element={<UserPage />} />
            <Route path="posts/:id/comments" element={<PostCommentsPage />} />
            {}
          </Route>

          <Route path="/*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
