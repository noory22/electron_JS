// import React from 'react';
import { createRoot } from 'react-dom/client';
// import Profile from './components/Profile';
import Todo from './components/Todo';

const App = () => {
    return (
        <>
        <Todo/>
        </>
    )
}
const container = document.getElementById("root");
const root = createRoot(container);
root.render(<App/>);