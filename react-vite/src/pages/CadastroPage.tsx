import { useState } from "react"
import type { FormEvent } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Familiar } from "../domain/familiar"
import { Sistema } from "../domain/sistema"
import { Usuario } from "../domain/user"

export function CadastroPage() {
    const navegar = useNavigate()
    const [tipo, setTipo] = useState("paciente")
    const [nome, setNome] = useState("")
    const [sobrenome, setSobrenome] = useState("")
    const [email, setEmail] = useState("")
    const [senha, setSenha] = useState("")
    const [telefone, setTelefone] = useState("")
    const [dataNascimento, setDataNascimento] = useState("")
    const [sexo, setSexo] = useState("Selecione")
    const [emailVinculo, setEmailVinculo] = useState("")
    const [doencasTexto, setDoencasTexto] = useState("")

    function cadastrar(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()

        if (!nome.trim() || !email.trim() || !senha) {
            alert("Preencha nome, email e senha.")
            return
        }

        const sistema = Sistema.carregar()

        if (sistema.buscarUsuarioPorEmail(email.trim())) {
            alert("Já existe uma conta com este email.")
            return
        }

        const doencas = doencasTexto
            .split(",")
            .map((doenca) => doenca.trim())
            .filter(Boolean)

        const Construtor = tipo === "familiar" ? Familiar : Usuario
        const novoUsuario = new Construtor(
            sistema.proximoId(),
            nome.trim(),
            sobrenome.trim(),
            email.trim(),
            senha,
            dataNascimento ? new Date(dataNascimento) : new Date(),
            sexo,
            telefone.trim(),
            doencas
        )

        if (emailVinculo.trim()) {
            const pessoaVinculada = sistema.buscarUsuarioPorEmail(
                emailVinculo.trim()
            )

            if (!pessoaVinculada) {
                alert("Usuário para vínculo não encontrado.")
                return
            }

            if (
                novoUsuario instanceof Usuario &&
                !(novoUsuario instanceof Familiar) &&
                pessoaVinculada instanceof Familiar
            ) {
                novoUsuario.adicionarFamiliar(pessoaVinculada)
                pessoaVinculada.adicionarUsuario(novoUsuario)
            } else if (
                novoUsuario instanceof Familiar &&
                pessoaVinculada instanceof Usuario &&
                !(pessoaVinculada instanceof Familiar)
            ) {
                novoUsuario.adicionarUsuario(pessoaVinculada)
                pessoaVinculada.adicionarFamiliar(novoUsuario)
            } else {
                alert("Os perfis informados não podem ser vinculados.")
                return
            }
        }

        sistema.adicionarUsuario(novoUsuario)
        sistema.salvar()

        alert("Cadastro realizado com sucesso!")
        navegar("/")
    }

    return (
        <div className="container">
            <div className="topo">
                <h1>Cadastro de Usuário</h1>
                <p>Preencha os dados abaixo</p>
            </div>

            <form className="formulario" onSubmit={cadastrar}>
                <div className="campo">
                    <label htmlFor="cadTipo">Tipo de Perfil</label>
                    <select
                        id="cadTipo"
                        value={tipo}
                        onChange={(event) => setTipo(event.target.value)}
                    >
                        <option value="paciente">Paciente</option>
                        <option value="familiar">Familiar</option>
                    </select>
                </div>

                <div className="campo">
                    <label htmlFor="cadNome">Nome</label>
                    <input
                        id="cadNome"
                        type="text"
                        value={nome}
                        onChange={(event) => setNome(event.target.value)}
                        placeholder="Digite o nome"
                    />
                </div>

                <div className="campo">
                    <label htmlFor="cadSobrenome">Sobrenome</label>
                    <input
                        id="cadSobrenome"
                        type="text"
                        value={sobrenome}
                        onChange={(event) => setSobrenome(event.target.value)}
                        placeholder="Digite o sobrenome"
                    />
                </div>

                <div className="campo">
                    <label htmlFor="cadEmail">Email</label>
                    <input
                        id="cadEmail"
                        type="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        placeholder="Digite o email"
                    />
                </div>

                <div className="campo">
                    <label htmlFor="cadSenha">Senha</label>
                    <input
                        id="cadSenha"
                        type="password"
                        value={senha}
                        onChange={(event) => setSenha(event.target.value)}
                        placeholder="Digite a senha"
                    />
                </div>

                <div className="campo">
                    <label htmlFor="cadTelefone">Telefone</label>
                    <input
                        id="cadTelefone"
                        type="text"
                        value={telefone}
                        onChange={(event) => setTelefone(event.target.value)}
                        placeholder="Digite o telefone"
                    />
                </div>

                <div className="campo">
                    <label htmlFor="cadDataNascimento">
                        Data de Nascimento
                    </label>
                    <input
                        id="cadDataNascimento"
                        type="date"
                        value={dataNascimento}
                        onChange={(event) =>
                            setDataNascimento(event.target.value)
                        }
                    />
                </div>

                <div className="campo">
                    <label htmlFor="cadSexo">Sexo</label>
                    <select
                        id="cadSexo"
                        value={sexo}
                        onChange={(event) => setSexo(event.target.value)}
                    >
                        <option>Selecione</option>
                        <option>Masculino</option>
                        <option>Feminino</option>
                        <option>Outro</option>
                    </select>
                </div>

                <div className="campo">
                    <label htmlFor="cadEmailVinculo">
                        Email do Familiar (opcional)
                    </label>
                    <input
                        id="cadEmailVinculo"
                        type="email"
                        value={emailVinculo}
                        onChange={(event) =>
                            setEmailVinculo(event.target.value)
                        }
                    />
                </div>

                <div className="campo full">
                    <label htmlFor="cadDoenca">Doenças</label>
                    <textarea
                        id="cadDoenca"
                        value={doencasTexto}
                        onChange={(event) =>
                            setDoencasTexto(event.target.value)
                        }
                        placeholder="Digite as doenças separadas por vírgula"
                    />
                </div>

                <div className="botao">
                    <button type="submit" className="btn-login">
                        Cadastrar
                    </button>
                </div>
            </form>

            <p style={{ textAlign: "center", marginTop: "10px" }}>
                Já tem conta? <Link to="/">Entrar</Link>
            </p>
        </div>
    )
}
