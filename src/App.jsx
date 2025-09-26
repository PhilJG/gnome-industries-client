import React from "react";
import { AuthProvider } from "./context/AuthContext";
import TestPage from "./pages/TestPage";

function App() {
  return (
    <AuthProvider>
      <TestPage />
    </AuthProvider>
  );
}

export default App;
