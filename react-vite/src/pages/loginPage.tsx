import { useState } from "react"
import type { FormEvent } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Sistema } from "../domain/sistema"

export function LoginPage() {
    const navegar = useNavigate()
    const [email, setEmail] = useState("")
    const [senha, setSenha] = useState("")

    function entrar(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()

        const sistema = Sistema.carregar()
        const usuario = sistema.login(email.trim(), senha)

        if (!usuario) {
            alert("Email ou senha incorretos.")
            return
        }

        localStorage.setItem("usuarioLogado", String(usuario.idUsuario))
        navegar("/home")
    }

    return (
        <section className="login-container">
            <div className="login-box">
                <div className="login-topo">
                    <h2>Bem-vindo 👋</h2>
                    <p>Faça login para continuar no sistema</p>
                </div>

                <form className="formulario" onSubmit={entrar}>
                    <div className="campo">
                        <label>Email</label>

                        <div className="input-icon">
                            <i className="fa-regular fa-envelope"></i>

                            <input
                                type="email"
                                placeholder="Digite seu email"
                                value={email}
                                onChange={(event) => setEmail(event.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="campo">
                        <label>Senha</label>

                        <div className="input-icon">
                            <i className="fa-solid fa-lock"></i>

                            <input
                                type="password"
                                placeholder="Digite sua senha"
                                value={senha}
                                onChange={(event) => setSenha(event.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="login-options">
                        <label className="remember">
                            <input type="checkbox" />
                            <span>Lembrar de mim</span>
                        </label>

                        <Link to="/esqueceu-senha">Esqueceu a senha?</Link>
                    </div>

                    <button type="submit" className="btn-login">
                        Entrar
                    </button>
                </form>

            <div className="cadastro-link">
                <p>Não tem uma conta? {" "}
                <Link to="/cadastro">Criar conta</Link>
                </p>
            </div>
        </div>
    </section>
    )
}