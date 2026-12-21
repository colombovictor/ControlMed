import { useState } from "react"
import type { FormEvent } from "react"
import { Link } from "react-router-dom"

export function EsqueceuSenhaPage() {
    const [email, setEmail] = useState("")

    function enviar(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        alert(
            `Solicitação registrada para ${email}. A recuperação real exige um backend.`
        )
    }

    return (
        <section className="forgot-container">
            <div className="forgot-topo" style={{ textAlign: "center" }}>
                <div
                    className="icon-lock"
                    style={{ marginBottom: "20px" }}
                >
                    <i
                        className="fa-solid fa-shield-halved"
                        style={{ fontSize: "48px", color: "#5b34f2" }}
                    ></i>
                </div>

                <h1>Esqueceu a senha?</h1>
                <p>
                    Informe o e-mail cadastrado para solicitar a recuperação.
                </p>
            </div>

            <form className="formulario" onSubmit={enviar}>
                <div className="campo">
                    <label htmlFor="emailRecuperacao">
                        E-mail cadastrado
                    </label>

                    <div className="input-icon">
                        <i className="fa-regular fa-envelope"></i>
                        <input
                            id="emailRecuperacao"
                            type="email"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            placeholder="Digite seu email"
                            required
                        />
                    </div>
                </div>

                <button type="submit" className="btn-recuperar">
                    Enviar solicitação
                </button>
            </form>

            <div
                className="voltar-login"
                style={{ marginTop: "25px", textAlign: "center" }}
            >
                <Link to="/">Voltar para o login</Link>
            </div>
        </section>
    )
}
