-- Banco de dados do ControlMed - PostgreSQL
-- Primeiro, crie um banco chamado controlmed no pgAdmin.
-- Depois, abra o Query Tool desse banco e execute este arquivo.

-- 1. Cadastro de usuarios (pacientes e familiares).
CREATE TABLE IF NOT EXISTS usuarios (
    id_usuario SERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    sobrenome VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    senha_hash VARCHAR(255) NOT NULL,
    data_nascimento DATE NOT NULL,
    sexo VARCHAR(30) NOT NULL,
    telefone VARCHAR(20) NOT NULL,
    doencas TEXT[] DEFAULT '{}',
    tipo VARCHAR(10) NOT NULL DEFAULT 'usuario'
        CHECK (tipo IN ('usuario', 'familiar'))
);

-- A senha_hash deve ser gerada pelo backend. Nao guardar senhas em texto puro.

-- 2. Medicamentos de cada usuario.
CREATE TABLE IF NOT EXISTS medicamentos (
    id_medicamento SERIAL PRIMARY KEY,
    id_usuario INTEGER NOT NULL REFERENCES usuarios(id_usuario),
    nome VARCHAR(100) NOT NULL,
    dosagem VARCHAR(100) NOT NULL,
    estoque INTEGER NOT NULL CHECK (estoque >= 0),
    validade DATE NOT NULL,
    horarios TIME[] NOT NULL
);

-- 3. Historico de uso dos medicamentos.
CREATE TABLE IF NOT EXISTS historicos (
    id_historico SERIAL PRIMARY KEY,
    id_medicamento INTEGER NOT NULL REFERENCES medicamentos(id_medicamento),
    data_hora TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    status VARCHAR(30) NOT NULL,
    observacao TEXT DEFAULT ''
);

-- 4. Vinculo entre um familiar e um usuario acompanhado.
-- O familiar tambem tem cadastro na tabela usuarios.
CREATE TABLE IF NOT EXISTS familiares (
    id_familiar INTEGER NOT NULL REFERENCES usuarios(id_usuario),
    id_usuario INTEGER NOT NULL REFERENCES usuarios(id_usuario),
    PRIMARY KEY (id_familiar, id_usuario),
    CHECK (id_familiar <> id_usuario)
);

-- Consultas de exemplo (retire os dois tracos para executar).
-- Listar medicamentos de um usuario:
-- SELECT * FROM medicamentos WHERE id_usuario = 1;

-- Listar medicamentos com estoque baixo:
-- SELECT nome, estoque FROM medicamentos WHERE estoque <= 5;

-- Listar medicamentos vencidos:
-- SELECT nome, validade FROM medicamentos WHERE validade < CURRENT_DATE;

-- Listar o historico de um usuario com o nome do medicamento:
-- SELECT m.nome, h.data_hora, h.status, h.observacao
-- FROM historicos h
-- JOIN medicamentos m ON m.id_medicamento = h.id_medicamento
-- WHERE m.id_usuario = 1;

-- Verificar se um medicamento foi registrado como tomado hoje:
-- SELECT EXISTS (
--     SELECT 1 FROM historicos
--     WHERE id_medicamento = 1 AND status = 'Tomado'
--     AND data_hora::DATE = CURRENT_DATE
-- ) AS tomado_hoje;
