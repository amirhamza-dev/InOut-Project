// import React from "react";
// import { BrowserRouter, Route, Routes } from "react-router";
// import Layout from "./Component/Layout";
// import Home from "./Pages/Home";
// import CreateAccount from "./Component/CreateAccount";
// import UserAdd from "./Component/UI/UserAdd";
// import { AccountProvider } from "./Component/AccountContext";

// const App = () => {
//   return (
//     <AccountProvider>
//       <BrowserRouter>
//         <Routes>
//           <Route path="/" element={<Layout />}>
//             <Route index element={<Home />} />
//             <Route path="/account" index element={<CreateAccount />} />
//             <Route path="/user" index element={<UserAdd />} />
//           </Route>
//         </Routes>
//       </BrowserRouter>
//     </AccountProvider>
//   );
// };

// export default App;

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