# MANUAL DO JOGO — SQL GAME: ARQUIVO CORROMPIDO

## 1. Objetivo
O objetivo é concluir 12 desafios práticos usando comandos SQL para consultar, organizar, criar e manipular dados em um banco SQLite.

## 2. Número de jogadores
O jogo pode ser utilizado individualmente ou em equipe. Em uma atividade em grupo, os participantes podem discutir a solução e digitar os comandos em conjunto.

## 3. Como jogar
1. Abra o jogo pelo navegador.
2. Leia a introdução da história.
3. Clique em **Entrar no sistema**.
4. Escolha o desafio disponível.
5. Leia a descrição, o objetivo e a estrutura das tabelas.
6. Digite o comando SQL na área de texto.
7. Clique em **Executar SQL**.
8. Confira o resultado e a mensagem do sistema.
9. Quando o objetivo for concluído, clique em **Próximo desafio**.

## 4. Organização das fases

### Nível 1 — Básico
- SELECT e FROM
- WHERE
- AND e OR
- ORDER BY

### Nível 2 — Intermediário
- Funções de agregação
- GROUP BY
- CREATE TABLE e restrições
- INSERT, UPDATE e DELETE

### Nível 3 — Avançado
- Subqueries
- CASE WHEN
- JOIN
- VIEW

Cada nível possui quatro desafios. O nível seguinte é liberado após a conclusão dos quatro desafios do nível anterior.

## 5. Regras
- É necessário digitar comandos SQL, não apenas escolher respostas.
- O comando é executado em um banco SQLite real, carregado no navegador.
- O jogo verifica se o resultado ou a alteração realizada corresponde ao objetivo.
- Se houver erro de sintaxe, o sistema apresenta uma mensagem para que o jogador possa corrigir o comando.
- Se o comando executar, mas não cumprir o objetivo, o jogador pode tentar novamente.
- O botão **Reiniciar jogo** apaga o progresso e restaura os dados iniciais.
- Recomenda-se executar somente comandos relacionados ao desafio atual.

## 6. Como vencer
O jogador vence ao concluir os 12 desafios, quatro em cada nível.

## 7. Requisitos técnicos
- Navegador atualizado.
- Conexão com a internet para carregar a biblioteca SQLite e as fontes.
- Não é necessário instalar banco de dados ou servidor.

## 8. Tecnologias utilizadas
- HTML: estrutura das telas.
- CSS: aparência e organização visual.
- JavaScript: funcionamento, desafios e verificação.
- SQLite por meio da biblioteca SQL.js: execução real dos comandos SQL no navegador.

## 9. Observação
O banco de dados é criado no navegador e funciona em memória durante a partida. Ao reiniciar o jogo, os dados voltam ao estado inicial.
