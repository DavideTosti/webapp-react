import { BrowserRouter, Routes, Route } from "react-router";
import AboutUsPage from "./pages/AboutUsPage";
import FullPageLayout from "./components/layout/FullPageLayout";
import NotFoundPage from "./pages/NotFoundPage";
import AvventurePage from "./pages/avventure/AvventurePage";
import SingolaAvventuraPage from "./pages/avventure/SingolaAvventuraPage";
import NuovaAvventuraPage from "./pages/avventure/NuovaAvventuraPage";
import SingoloEpisodioPage from "./pages/episodi/SingoloEpisodioPage";
import NuovoEpisodioPage from "./pages/episodi/NuovoEpisodioPage";
import ModificaEpisodioPage from "./pages/episodi/ModificaEpisodioPage";
import ModificaAvventuraPage from "./pages/avventure/ModificaAvventuraPage";
import LoginPage from "./pages/LoginPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<FullPageLayout />}>
          <Route path="/" element={<AboutUsPage />} />
          <Route path="/taverna" element={<LoginPage />} />
          <Route path="/avventure" element={<AvventurePage />} />
          <Route
            path="/avventure/nuova-avventura"
            element={<NuovaAvventuraPage />}
          />
          <Route
            path="/avventure/:slugAvventura"
            element={<SingolaAvventuraPage />}
          />

          <Route
            path="/avventure/:slugAvventura/modifica-avventura"
            element={<ModificaAvventuraPage />}
          />

          <Route
            path="/avventure/:slugAvventura/episodi/:slugEpisodio"
            element={<SingoloEpisodioPage />}
          />
          <Route
            path="/avventure/:slugAvventura/episodi/nuovo-episodio"
            element={<NuovoEpisodioPage />}
          />
          <Route
            path="/avventure/:slugAvventura/episodi/:slugEpisodio/modifica-episodio"
            element={<ModificaEpisodioPage />}
          />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
