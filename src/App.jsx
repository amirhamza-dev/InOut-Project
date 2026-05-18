

import { BrowserRouter, Routes, Route } from "react-router";
import Layout from "./Component/Layout";   // ✅ FIXED
import Dashboard from "./Pages/Dashboard"; // ✅ FIXED
import { AccountProvider } from "./Component/AccountContext";

function App() {
  return (
    <AccountProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AccountProvider>
  );
}

export default App;