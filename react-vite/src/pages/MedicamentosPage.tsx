import { useState } from "react"
import type { FormEvent } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Medicamento } from "../domain/medicamento"
import { Sistema } from "../domain/sistema"

export function MedicamentosPage() {
    const navegar = useNavigate()
    const [nome, setNome] = useState("")
    const [dosagem, setDosagem] = useState("")
    const [estoque, setEstoque] = useState("")
    const [validade, setValidade] = useState("")
    const [horario1, setHorario1] = useState("")
    const [horario2, setHorario2] = useState("")

    function cadastrar(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()

        const idUsuario = Number(localStorage.getItem("usuarioLogado"))
        const sistema = Sistema.carregar()
        const usuario = sistema.buscarUsuario(idUsuario)

        if (!usuario) {
            alert("Nenhum usuário está logado.")
            navegar("/")
            return
        }

        const quantidadeEstoque = Number(estoque)

        if (
            !nome.trim() ||
            !dosagem.trim() ||
            !estoque ||
            !validade ||
            !Number.isFinite(quantidadeEstoque) ||
            quantidadeEstoque < 0
        ) {
            alert("Preencha os dados corretamente.")
            return
        }

        const horarios = [horario1, horario2].filter(Boolean)
        const novoMedicamento = new Medicamento(
            usuario.getMedicamentos().length + 1,
            nome.trim(),
            dosagem.trim(),
            quantidadeEstoque,
            new Date(validade),
            horarios
        )

        usuario.adicionarMedicamento(novoMedicamento)
        sistema.salvar()

        alert("Medicamento cadastrado com sucesso!")
        navegar("/home")
    }

    return (
        <div className="container">
            <div className="topo">
                <h1>Cadastro de Medicamento 💊</h1>
                <p>Preencha as informações abaixo</p>
            </div>

            <form className="formulario" onSubmit={cadastrar}>
                <div className="campo">
                    <label htmlFor="medNome">Nome do Medicamento</label>
                    <input
                        id="medNome"
                        type="text"
                        value={nome}
                        onChange={(event) => setNome(event.target.value)}
                        placeholder="Digite o nome"
                        required
                    />
                </div>

                <div className="campo">
                    <label htmlFor="medDosagem">Dosagem</label>
                    <input
                        id="medDosagem"
                        type="text"
                        value={dosagem}
                        onChange={(event) => setDosagem(event.target.value)}
                        placeholder="Ex: 500mg"
                        required
                    />
                </div>

                <div className="campo">
                    <label htmlFor="medEstoque">
                        Quantidade em Estoque
                    </label>
                    <input
                        id="medEstoque"
                        type="number"
                        value={estoque}
                        onChange={(event) => setEstoque(event.target.value)}
                        placeholder="Quantidade"
                        min="0"
                        required
                    />
                </div>

                <div className="campo">
                    <label htmlFor="medValidade">Data de Validade</label>
                    <input
                        id="medValidade"
                        type="date"
                        value={validade}
                        onChange={(event) => setValidade(event.target.value)}
                        required
                    />
                </div>

                <div className="campo">
                    <label htmlFor="medHorario1">Horário 1</label>
                    <input
                        id="medHorario1"
                        type="time"
                        value={horario1}
                        onChange={(event) => setHorario1(event.target.value)}
                    />
                </div>

                <div className="campo">
                    <label htmlFor="medHorario2">Horário 2</label>
                    <input
                        id="medHorario2"
                        type="time"
                        value={horario2}
                        onChange={(event) => setHorario2(event.target.value)}
                    />
                </div>

                <div className="botao campo-completo">
                    <button type="submit">Cadastrar Medicamento</button>
                </div>
            </form>

            <p style={{ textAlign: "center", marginTop: "10px" }}>
                <Link to="/home">Voltar para a Home</Link>
            </p>
        </div>
    )
}
