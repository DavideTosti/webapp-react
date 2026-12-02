import { BrowserRouter, Routes, Route } from "react-router";
import AboutUsPage from "./pages/AboutUsPage";
import FullPageLayout from "./components/layout/FullPageLayout";
import AvventurePage from "./pages/AvventurePage";
import NotFoundPage from "./pages/NotFoundPage";
import SingolaAvventuraPage from "./pages/SingolaAvventuraPage";
import NuovaAvventuraPage from "./pages/NuovaAvventuraPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<FullPageLayout />}>
          <Route path="/" element={<AboutUsPage />} />
          <Route path="/avventure" element={<AvventurePage />} />
          <Route
            path="/avventure/nuova-avventura"
            element={<NuovaAvventuraPage />}
          />
          <Route
            path="/avventure/:slugAvventura"
            element={<SingolaAvventuraPage />}
          />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
