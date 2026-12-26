-- SIGEPS: esquema do banco de dados
-- Sistema de registro de chamados para instalação, reparo e upgrade de software.
-- A ordem das tabelas importa: quem aponta para outra tabela vem depois dela.

CREATE DATABASE IF NOT EXISTS sigeps;
USE sigeps;

-- Tipos de serviço: instalação, reparo, upgrade
CREATE TABLE IF NOT EXISTS especialidade (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(50) NOT NULL UNIQUE,
  descricao VARCHAR(255)
);

-- Clientes e especialistas (o campo "tipo" diferencia os dois)
CREATE TABLE IF NOT EXISTS usuario (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  senha_hash VARCHAR(255) NOT NULL,
  tipo ENUM('cliente', 'especialista') NOT NULL,
  documento VARCHAR(20),
  especialidade_id INT NULL,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (especialidade_id) REFERENCES especialidade(id)
);

-- Software do cliente
CREATE TABLE IF NOT EXISTS sistema (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  tipo VARCHAR(50),
  versao VARCHAR(20),
  cliente_id INT NOT NULL,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (cliente_id) REFERENCES usuario(id)
);

-- Pedido aberto pelo cliente; o especialista é preenchido quando alguém assume
CREATE TABLE IF NOT EXISTS chamado (
  id INT AUTO_INCREMENT PRIMARY KEY,
  titulo VARCHAR(150) NOT NULL,
  descricao TEXT,
  status ENUM('aberto', 'em_andamento', 'concluido', 'cancelado')
    NOT NULL DEFAULT 'aberto',
  cliente_id INT NOT NULL,
  sistema_id INT NOT NULL,
  especialidade_id INT NOT NULL,
  especialista_id INT NULL,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (cliente_id) REFERENCES usuario(id),
  FOREIGN KEY (sistema_id) REFERENCES sistema(id),
  FOREIGN KEY (especialidade_id) REFERENCES especialidade(id),
  FOREIGN KEY (especialista_id) REFERENCES usuario(id)
);

-- Plano de ação montado pelo especialista para um chamado
CREATE TABLE IF NOT EXISTS plano (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  descricao TEXT,
  data_inicio DATE,
  data_fim DATE,
  status ENUM('planejado', 'em_andamento', 'concluido', 'cancelado')
    NOT NULL DEFAULT 'planejado',
  chamado_id INT NOT NULL UNIQUE,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (chamado_id) REFERENCES chamado(id)
);

-- Passos de um plano (ex.: visita para verificar o hardware)
CREATE TABLE IF NOT EXISTS atividade (
  id INT AUTO_INCREMENT PRIMARY KEY,
  descricao TEXT NOT NULL,
  inicio DATE,
  fim DATE,
  status ENUM('pendente', 'em_andamento', 'concluida', 'cancelada')
    NOT NULL DEFAULT 'pendente',
  plano_id INT NOT NULL,
  FOREIGN KEY (plano_id) REFERENCES plano(id)
);

-- Itens que a empresa possui (ex.: carro, notebook).
-- quantidade_total é o que existe; o que está livre é calculado nas consultas.
CREATE TABLE IF NOT EXISTS recurso (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  quantidade_total INT NOT NULL
);

-- Tabela ponte: quais recursos cada plano usa, e quantos
CREATE TABLE IF NOT EXISTS plano_recurso (
  id INT AUTO_INCREMENT PRIMARY KEY,
  plano_id INT NOT NULL,
  recurso_id INT NOT NULL,
  quantidade INT NOT NULL DEFAULT 1,
  UNIQUE (plano_id, recurso_id),
  FOREIGN KEY (plano_id) REFERENCES plano(id),
  FOREIGN KEY (recurso_id) REFERENCES recurso(id)
);

-- Dados iniciais fixos
INSERT IGNORE INTO especialidade (nome, descricao) VALUES
  ('Instalação', 'Instalação de software na empresa cliente'),
  ('Reparo', 'Correção de falhas e problemas no software'),
  ('Upgrade', 'Atualização do software para uma versão mais nova');
