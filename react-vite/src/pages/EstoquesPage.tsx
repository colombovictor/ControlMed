import { useState } from "react"
import { Link, Navigate } from "react-router-dom"
import { Sistema } from "../domain/sistema"

export function EstoquesPage() {
  const [sistema, setSistema] = useState(() => Sistema.carregar())
  const [busca, setBusca] = useState("")
  const usuario = sistema.buscarUsuario(Number(localStorage.getItem("usuarioLogado")))
  if (!usuario) return <Navigate to="/" replace />
  const medicamentos = usuario.getMedicamentos().filter(m => m.nome.toLowerCase().includes(busca.toLowerCase()))
  function atualizar(id: number, valor: string) {
    const quantidade = Number(valor)
    if (!Number.isInteger(quantidade) || quantidade < 0) return
    const atualizado = Sistema.carregar()
    atualizado.buscarUsuario(usuario!.idUsuario)?.buscarMedicamento(id)?.alterarEstoque(quantidade)
    atualizado.salvar()
    setSistema(atualizado)
  }
  return <main className="pagina-container">
    <header className="topbar"><div className="topbar-info"><h1>Estoque de medicamentos</h1><p>Controle de quantidades disponíveis</p></div><Link to="/home">Voltar à Home</Link></header>
    <section className="painel"><div className="campo"><label htmlFor="busca-estoque">Buscar medicamento</label><input id="busca-estoque" value={busca} onChange={e => setBusca(e.target.value)} placeholder="Digite o nome" /></div>
      <div className="tabela-container" style={{marginTop:20}}><table><thead><tr><th>Medicamento</th><th>Dosagem</th><th>Quantidade</th><th>Situação</th></tr></thead><tbody>
      {medicamentos.map(m => <tr key={m.getId()}><td>{m.nome}</td><td>{m.dosagem}</td><td><input aria-label={`Quantidade de ${m.nome}`} type="number" min="0" defaultValue={m.estoque} key={`${m.getId()}-${m.estoque}`} style={{width:90,padding:8}} onBlur={e => atualizar(m.getId(),e.target.value)} /></td><td><span className={`status ${m.estoque === 0 ? "erro" : m.estoqueBaixo() ? "alerta" : "sucesso"}`}>{m.estoque === 0 ? "Sem estoque" : m.estoqueBaixo() ? "Estoque baixo" : "Disponível"}</span></td></tr>)}
      {medicamentos.length === 0 && <tr><td colSpan={4}>Nenhum medicamento encontrado. <Link to="/medicamentos">Cadastrar medicamento</Link></td></tr>}
      </tbody></table></div><p className="pagina-descricao" style={{marginTop:16}}>Altere a quantidade e saia do campo para salvar.</p>
    </section>
  </main>
}
