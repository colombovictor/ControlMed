import { Link, useNavigate } from "react-router-dom"
import { Familiar } from "../domain/familiar"
import { Sistema } from "../domain/sistema"

export function PerfilPage() {
    const navegar = useNavigate()
    const idUsuario = Number(localStorage.getItem("usuarioLogado"))
    const usuario = Sistema.carregar().buscarUsuario(idUsuario)

    if (!usuario) {
        navegar("/")
        return null
    }

    function sair() {
        localStorage.removeItem("usuarioLogado")
        navegar("/")
    }

    return (
        <div className="home-container">
            <header className="topbar">
                <div className="topbar-info">
                    <h1>Meu Perfil 👤</h1>
                    <p>Suas informações cadastradas</p>
                </div>

                <Link to="/home" className="perfil-btn">
                    <i
                        className="fa-solid fa-house"
                        style={{ fontSize: "20px", color: "#5b34f2" }}
                    ></i>
                </Link>
            </header>

            <div className="container">
                <section
                    className="cards"
                    style={{ gridTemplateColumns: "1fr" }}
                >
                    <div
                        className="card roxo"
                        style={{ alignItems: "flex-start", textAlign: "left" }}
                    >
                        <h2>
                            {usuario.nome} {usuario.sobrenome}
                        </h2>

                        <div className="perfil-card">
                            <div className="campo">
                                <label>Nome</label>
                                <p>{usuario.nome}</p>
                            </div>

                            <div className="campo">
                                <label>Sobrenome</label>
                                <p>{usuario.sobrenome || "Não informado"}</p>
                            </div>

                            <div className="campo">
                                <label>E-mail</label>
                                <p>{usuario.getEmail()}</p>
                            </div>

                            <div className="campo">
                                <label>Telefone</label>
                                <p>{usuario.getTelefone() || "Não informado"}</p>
                            </div>

                            <div className="campo">
                                <label>Sexo</label>
                                <p>{usuario.sexo}</p>
                            </div>

                            <div className="campo">
                                <label>Data de Nascimento</label>
                                <p>
                                    {usuario
                                        .getDataNascimento()
                                        .toLocaleDateString()}
                                </p>
                            </div>

                            <div className="campo">
                                <label>Doenças</label>
                                <p>
                                    {usuario.getDoenca().length > 0
                                        ? usuario.getDoenca().join(", ")
                                        : "Nenhuma doença cadastrada"}
                                </p>
                            </div>

                            <div className="campo">
                                <label>Tipo de Conta</label>
                                <p>
                                    {usuario instanceof Familiar
                                        ? "Familiar"
                                        : "Paciente"}
                                </p>
                            </div>
                        </div>
                    </div>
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

                        <div className="atividade-item">
                            <div className="atividade-status"></div>
                            <div className="atividade-detalhes">
                                <p>Familiares vinculados</p>
                                <span>{usuario.getFamiliar().length}</span>
                            </div>
                        </div>
                    </div>
                </section>

                <div className="botao" style={{ marginTop: "20px" }}>
                    <button
                        type="button"
                        className="btn-login"
                        onClick={sair}
                    >
                        Sair da conta
                    </button>
                </div>
            </div>
        </div>
    )
}
