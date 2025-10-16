import React from "react";
import ReduxProvider from "./lib/theme-provider";
import TodoList from "./components/todo";


const Home = () => {
  return (
    <ReduxProvider>
      <TodoList/>
    </ReduxProvider>
  );
};

export default Home;
