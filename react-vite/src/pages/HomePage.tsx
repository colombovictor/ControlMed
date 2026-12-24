import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Sistema } from "../domain/sistema"
import {
    buscarResumo,
    type ResumoDados
} from "../services/dadosService"

export function HomePage() {
    const navegar = useNavigate()
    const idUsuario = Number(localStorage.getItem("usuarioLogado"))
    const usuario = Sistema.carregar().buscarUsuario(idUsuario)
    const [resumo, setResumo] = useState<ResumoDados | null>(null)
    const [carregando, setCarregando] = useState(true)
    const [erro, setErro] = useState("")

    useEffect(() => {
        if (!usuario) {
            navegar("/", { replace: true })
            return
        }

        async function carregarResumo() {
            try {
                const dados = await buscarResumo()
                setResumo(dados)
            } catch {
                setErro("Não foi possível carregar os dados do sistema.")
            } finally {
                setCarregando(false)
            }
        }

        void carregarResumo()
    }, [navegar, usuario])

    if (!usuario) return null

    return (
        <div className="home-container">
            <header className="topbar">
                <div className="topbar-info">
                    <h1>ControlMed 💊</h1>
                    <p>
                        Bem-vindo(a), {usuario.nome} {usuario.sobrenome}!
                    </p>
                </div>

                <Link to="/perfil" className="perfil-btn">
                    <i
                        className="fa-solid fa-circle-user"
                        style={{ fontSize: "20px", color: "#5b34f2" }}
                    ></i>
                </Link>
            </header>

            <div className="home-content">
                <section className="cards">
                    <Link
                        to="/medicamentos"
                        className="card roxo"
                        style={{ textDecoration: "none", color: "inherit" }}
                    >
                        <div className="card-icon">
                            <i className="fa-solid fa-capsules"></i>
                        </div>
                        <h2>Medicamentos</h2>
                        <p>Gerencie as prescrições</p>
                    </Link>

                    <Link to="/estoques" className="card azul">
                        <div className="card-icon">
                            <i className="fa-solid fa-boxes-stacked"></i>
                        </div>
                        <h2>Estoque</h2>
                        <p>Controle de entradas e saídas</p>
                    </Link>

                    <Link to="/horarios" className="card laranja">
                        <div className="card-icon">
                            <i className="fa-regular fa-calendar-check"></i>
                        </div>
                        <h2>Horários</h2>
                        <p>Organize os agendamentos</p>
                    </Link>

                    <Link to="/pacientes" className="card verde">
                        <div className="card-icon">
                            <i className="fa-solid fa-hospital-user"></i>
                        </div>
                        <h2>Pacientes</h2>
                        <p>Histórico e dados cadastrais</p>
                    </Link>
                </section>

                <section className="atividade">
                    <h2>Resumo</h2>
                    <div className="atividade-box">
                        <div className="atividade-item">
                            <div className="atividade-status"></div>
                            <div className="atividade-detalhes">
                                <p>Medicamentos cadastrados</p>
                                <span>{usuario.quantidadeMedicamentos()}</span>
                            </div>
                        </div>

                        <div className="atividade-item">
                            <div className="atividade-status"></div>
                            <div className="atividade-detalhes">
                                <p>Registros de histórico</p>
                                <span>{usuario.quantidadeHistoricos()}</span>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="atividade">
                    <h2>Informações do sistema</h2>

                    {carregando && <p>Carregando dados...</p>}
                    {erro && <p>{erro}</p>}

                    {!carregando && !erro && resumo && (
                        <div className="atividade-box">
                            {resumo.mensagens.map((mensagem) => (
                                <div className="atividade-item" key={mensagem}>
                                    <div className="atividade-status"></div>
                                    <div className="atividade-detalhes">
                                        <p>{mensagem}</p>
                                    </div>
                                </div>
                            ))}

                            {resumo.alertas.map((alerta) => (
                                <div
                                    className="atividade-item"
                                    key={alerta.titulo}
                                >
                                    <div className="atividade-status"></div>
                                    <div className="atividade-detalhes">
                                        <p>{alerta.titulo}</p>
                                        <span>{alerta.descricao}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </section>
            </div>
        </div>
    )
}