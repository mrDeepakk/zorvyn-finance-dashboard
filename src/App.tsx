import React, {useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/layout/Sidebar";
import Navbar from "./components/layout/Navbar";
import Container from "./components/layout/Container";
import BottomNav from "./components/layout/BottomNav";

import Dashboard from "./pages/Dashboard";
import TransactionsPage from "./pages/Transactions";
import Insights from "./pages/Insights";
import NotFound from "./pages/NotFound";

import { AppProvider } from "./context/AppContext";
import { ThemeProvider } from "./context/ThemeContext";

const App: React.FC = () => {
  useEffect(() => {
    if(!localStorage.getItem("name")){
    localStorage.setItem("name", "Deepak")
  }},
  []);

  return (
    <AppProvider>
      <ThemeProvider>
      <BrowserRouter>
        {/* Add bottom padding for mobile */}
        <div className="flex bg-root h-screen overflow-hidden pb-16 md:pb-0">

          {/* Sidebar (desktop only) */}
          <Sidebar />

          {/* Main - make this the only scrollable area; add left margin on md+ to account for fixed sidebar */}
          <div className="flex-1 flex flex-col overflow-auto md:ml-64">
            <Navbar />

            <Container>
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/transactions" element={<TransactionsPage />} />
                <Route path="/insights" element={<Insights />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Container>
          </div>

          {/* Mobile Bottom Nav */}
          <BottomNav />
        </div>
        </BrowserRouter>
      </ThemeProvider>
    </AppProvider>
  );
};

export default App;