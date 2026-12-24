import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom"
import { CadastroPage } from "./pages/CadastroPage"
import { EsqueceuSenhaPage } from "./pages/EsqueceuSenhaPage"
import { HomePage } from "./pages/HomePage"
import { LoginPage } from "./pages/loginPage"
import { MedicamentosPage } from "./pages/MedicamentosPage"
import { PacientesPage } from "./pages/PacientesPage"
import { EstoquesPage } from "./pages/EstoquesPage"
import { HorariosPage } from "./pages/HorariosPage"
import { PerfilPage } from "./pages/PerfilPage"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/cadastro" element={<CadastroPage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/medicamentos" element={<MedicamentosPage />} />
        <Route path="/pacientes" element={<PacientesPage />} />
        <Route path="/estoques" element={<EstoquesPage />} />
        <Route path="/horarios" element={<HorariosPage />} />
        <Route path="/perfil" element={<PerfilPage />} />
        <Route
          path="/esqueceu-senha"
          element={<EsqueceuSenhaPage />}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App