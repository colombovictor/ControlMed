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

CREATE TABLE IF NOT EXISTS medicamentos (
    id_medicamento SERIAL PRIMARY KEY,
    id_usuario INTEGER NOT NULL REFERENCES usuarios(id_usuario),
    nome VARCHAR(100) NOT NULL,
    dosagem VARCHAR(100) NOT NULL,
    estoque INTEGER NOT NULL CHECK (estoque >= 0),
    validade DATE NOT NULL,
    horarios TIME[] NOT NULL
);

CREATE TABLE IF NOT EXISTS historicos (
    id_historico SERIAL PRIMARY KEY,
    id_medicamento INTEGER NOT NULL REFERENCES medicamentos(id_medicamento),
    data_hora TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    status VARCHAR(30) NOT NULL,
    observacao TEXT DEFAULT ''
);

CREATE TABLE IF NOT EXISTS familiares (
    id_familiar INTEGER NOT NULL REFERENCES usuarios(id_usuario),
    id_usuario INTEGER NOT NULL REFERENCES usuarios(id_usuario),
    PRIMARY KEY (id_familiar, id_usuario),
    CHECK (id_familiar <> id_usuario)
);
