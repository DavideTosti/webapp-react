import { BrowserRouter, Routes, Route } from "react-router";
import AboutUs from "./pages/AboutUs";
import FullPageLayout from "./components/layout/FullPageLayout";
import Avventure from "./pages/Avventure";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<FullPageLayout />}>
          <Route path="/" element={<AboutUs />} />
          <Route path="/avventure" element={<Avventure />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
