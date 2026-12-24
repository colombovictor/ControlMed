import { Link, Navigate } from "react-router-dom"
import { Sistema } from "../domain/sistema"

export function PacientesPage() {
  const usuario = Sistema.carregar().buscarUsuario(Number(localStorage.getItem("usuarioLogado")))
  if (!usuario) return <Navigate to="/" replace />
  const pacientes = [usuario, ...usuario.getFamiliar()]
  return <main className="pagina-container">
    <header className="topbar"><div className="topbar-info"><h1>Pacientes</h1><p>Dados cadastrais e acompanhamento</p></div><Link to="/home">Voltar à Home</Link></header>
    <section className="painel"><h2 className="pagina-titulo">Pacientes vinculados</h2>
      <div className="tabela-container"><table><thead><tr><th>Nome</th><th>Contato</th><th>Data de nascimento</th></tr></thead><tbody>
      {pacientes.map(p => <tr key={p.idUsuario}><td>{p.nome} {p.sobrenome}</td><td>{p.getTelefone() || "Não informado"}</td><td>{Number.isNaN(p.getDataNascimento().getTime()) ? "Não informada" : p.getDataNascimento().toLocaleDateString("pt-BR")}</td></tr>)}
      </tbody></table></div>
      <p className="pagina-descricao" style={{marginTop:20}}>Os dados são obtidos dos usuários já cadastrados no ControlMed.</p>
    </section>
  </main>
}
