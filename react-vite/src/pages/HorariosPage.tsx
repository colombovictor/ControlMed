import { Link, Navigate } from "react-router-dom"
import { Sistema } from "../domain/sistema"

export function HorariosPage() {
  const usuario = Sistema.carregar().buscarUsuario(Number(localStorage.getItem("usuarioLogado")))
  if (!usuario) return <Navigate to="/" replace />
  const horarios = usuario.getMedicamentos().flatMap(m => m.horarios.map(horario => ({horario, nome:m.nome, dosagem:m.dosagem}))).sort((a,b) => a.horario.localeCompare(b.horario))
  return <main className="pagina-container">
    <header className="topbar"><div className="topbar-info"><h1>Horários</h1><p>Agenda de administração dos medicamentos</p></div><Link to="/home">Voltar à Home</Link></header>
    <section className="painel"><h2 className="pagina-titulo">Horários cadastrados</h2>
      <div className="tabela-container"><table><thead><tr><th>Horário</th><th>Medicamento</th><th>Dosagem</th></tr></thead><tbody>
      {horarios.map((item,index) => <tr key={`${item.nome}-${item.horario}-${index}`}><td><strong>{item.horario}</strong></td><td>{item.nome}</td><td>{item.dosagem}</td></tr>)}
      {horarios.length === 0 && <tr><td colSpan={3}>Nenhum horário cadastrado. <Link to="/medicamentos">Cadastrar medicamento e horários</Link></td></tr>}
      </tbody></table></div>
      <p className="pagina-descricao" style={{marginTop:20}}>Para adicionar horários, utilize o cadastro de medicamentos.</p>
    </section>
  </main>
}
