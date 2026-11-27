<?php
$host = "localhost";
$usuario = "root";
$senha = "";
$banco = "docuras_aguilar";

$conexao = new mysqli($host, $usuario, $senha, $banco);

if ($conexao->connect_error) {
    die("Erro na conexão: " . $conexao->connect_error);
}

$conexao->set_charset("utf8mb4");

echo "Conexão com o banco realizada com sucesso!";
?>