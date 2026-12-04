
/*
 SQL GAME — ARQUIVO CORROMPIDO
 BeaverBytes Tech
*/

var INTRO_STORY = `Três funcionários são contratados por uma empresa de tecnologia chamada BeaverBytes Tech para formar a nova equipe de dados da empresa.

Daphne, Diana e Danilo estão em seu primeiro dia de trabalho. Eles são apresentados ao ambiente da empresa e recebem algumas orientações.

Durante a integração, surge a necessidade de investigar e organizar informações no banco de dados da empresa. Para cumprir suas tarefas, a equipe precisará utilizar comandos SQL e solucionar os desafios apresentados pelo sistema.

Agora, é hora de colocar os conhecimentos em prática!`;

var SQL = null;
var db = null;

var nivelAtual = 0;
var desafioAtual = 0;

var concluidos = [[], [], []];

/* =====================================
   CONFIGURAÇÃO DOS NÍVEIS E DESAFIOS
===================================== */

var niveis = [

    /* =================================
       NÍVEL 1 — BÁSICO
    ================================= */

    {
        nome: "NÍVEL 1 — BÁSICO",

        tarefas: [

            {
                titulo: "A primeira consulta",
                tema: "SELECT / FROM",

                descricao: "Daphne precisa consultar o inventário da BeaverBytes Tech para conhecer todos os equipamentos cadastrados.",

                objetivo: "Mostre todas as colunas e todos os registros da tabela equipamentos.",

                esquema: `equipamentos(
  id,
  nome,
  categoria,
  setor,
  quantidade
)`,

                exemplo: "SELECT * FROM equipamentos;",

                validar: function(sql, resultados) {

                    return tem(sql, /select\s+\*\s+from\s+equipamentos/i) &&
                    linhasIguais(ultimo(resultados), [
                        [1,"Notebook","Computador","TI",8],
                        [2,"Mouse","Periférico","TI",15],
                        [3,"Teclado","Periférico","TI",12],
                        [4,"Projetor","Imagem","Eventos",3],
                        [5,"Roteador","Rede","Infraestrutura",4]
                    ]);
                }
            },

            {
                titulo: "Encontrando um setor",
                tema: "WHERE",

                descricao: "Diana precisa localizar os equipamentos pertencentes ao setor de TI.",

                objetivo: "Use WHERE para encontrar os equipamentos cujo setor seja 'TI'. Mostre somente nome e quantidade.",

                esquema: `equipamentos(
  id,
  nome,
  categoria,
  setor,
  quantidade
)`,

                exemplo: "SELECT nome, quantidade FROM equipamentos WHERE setor = 'TI';",

                validar: function(sql, resultados) {

                    return tem(sql, /where/i) &&
                    linhasIguais(ultimo(resultados), [
                        ["Notebook",8],
                        ["Mouse",15],
                        ["Teclado",12]
                    ]);
                }
            },

            {
                titulo: "Filtro combinado",
                tema: "AND / OR",

                descricao: "Danilo precisa encontrar equipamentos de TI com quantidade maior que 10 OU todos os equipamentos pertencentes ao setor de Eventos.",

                objetivo: "Combine as condições utilizando AND e OR. Mostre nome e setor.",

                esquema: `equipamentos(
  id,
  nome,
  categoria,
  setor,
  quantidade
)`,

                exemplo: "SELECT nome, setor FROM equipamentos WHERE (setor = 'TI' AND quantidade > 10) OR setor = 'Eventos';",

                validar: function(sql, resultados) {

                    return tem(sql, /and/i) &&
                    tem(sql, /or/i) &&
                    linhasIguais(ultimo(resultados), [
                        ["Mouse","TI"],
                        ["Teclado","TI"],
                        ["Projetor","Eventos"]
                    ]);
                }
            },

            {
                titulo: "Organizando os resultados",
                tema: "ORDER BY",

                descricao: "Daphne precisa organizar o inventário para identificar os equipamentos com maior quantidade disponível.",

                objetivo: "Mostre nome e quantidade dos equipamentos, ordenando a quantidade do maior para o menor.",

                esquema: `equipamentos(
  id,
  nome,
  categoria,
  setor,
  quantidade
)`,

                exemplo: "SELECT nome, quantidade FROM equipamentos ORDER BY quantidade DESC;",

                validar: function(sql, resultados) {

                    return tem(sql, /order\s+by/i) &&
                    tem(sql, /desc/i) &&
                    linhasIguais(ultimo(resultados), [
                        ["Mouse",15],
                        ["Teclado",12],
                        ["Notebook",8],
                        ["Roteador",4],
                        ["Projetor",3]
                    ]);
                }
            }

        ]
    },

    /* =================================
       NÍVEL 2 — INTERMEDIÁRIO
    ================================= */

    {
        nome: "NÍVEL 2 — INTERMEDIÁRIO",

        tarefas: [

            {
                titulo: "Analisando as vendas",
                tema: "AGREGAÇÃO",

                descricao: "A administração precisa de um relatório geral sobre as vendas registradas no banco de dados.",

                objetivo: "Utilize COUNT, SUM, AVG, MIN e MAX em uma única consulta para descobrir: quantidade de vendas, total de itens, média de itens por venda, menor quantidade e maior quantidade.",

                esquema: `vendas(
  id,
  produto,
  categoria,
  quantidade,
  valor_unit
)`,

                exemplo: `SELECT
COUNT(*) AS total_vendas,
SUM(quantidade) AS total_itens,
AVG(quantidade) AS media_itens,
MIN(quantidade) AS menor_venda,
MAX(quantidade) AS maior_venda
FROM vendas;`,

                validar: function(sql, resultados) {

                    var funcoes = [
                        /count\s*\(/i,
                        /sum\s*\(/i,
                        /avg\s*\(/i,
                        /min\s*\(/i,
                        /max\s*\(/i
                    ];

                    var usouTodas = funcoes.every(function(regex) {
                        return regex.test(sql);
                    });

                    if (!usouTodas) return false;

                    var valores = ultimo(resultados);

                    return valores &&
                    valores.length === 1 &&
                    valores[0].length === 5 &&
                    numerosIguais(valores[0], [6,20,20/6,1,5]);
                }
            },

            {
                titulo: "Resumo por categoria",
                tema: "GROUP BY",

                descricao: "A equipe precisa comparar a quantidade total de itens vendidos em cada categoria.",

                objetivo: "Use SUM e GROUP BY para somar a quantidade de produtos vendidos por categoria. Ordene os resultados pelo nome da categoria.",

                esquema: `vendas(
  id,
  produto,
  categoria,
  quantidade,
  valor_unit
)`,

                exemplo: "SELECT categoria, SUM(quantidade) FROM vendas GROUP BY categoria ORDER BY categoria;",

                validar: function(sql, resultados) {

                    return tem(sql, /group\s+by/i) &&
                    tem(sql, /sum\s*\(/i) &&
                    linhasIguais(ultimo(resultados), [
                        ["Acessórios",7],
                        ["Computadores",3],
                        ["Periféricos",10]
                    ]);
                }
            },

            {
                titulo: "Atualizando o inventário",
                tema: "INSERT / UPDATE / DELETE",

                descricao: "Diana recebeu informações sobre mudanças no inventário: uma webcam chegou, a quantidade de mouses foi atualizada e um monitor antigo foi retirado.",

                objetivo: "Execute três operações: INSERT para adicionar (4, 'Webcam', 3), UPDATE para mudar a quantidade do Mouse para 7 e DELETE para remover o Monitor. Utilize WHERE nas operações de atualização e exclusão.",

                esquema: `inventario(
  id,
  item,
  quantidade
)

Registros iniciais:

(1, 'Teclado', 8)
(2, 'Mouse', 5)
(3, 'Monitor', 2)`,

                exemplo: `INSERT INTO inventario VALUES (4, 'Webcam', 3);

UPDATE inventario
SET quantidade = 7
WHERE item = 'Mouse';

DELETE FROM inventario
WHERE item = 'Monitor';`,

                validar: function(sql) {

                    if (!tem(sql, /insert\s+into/i)) return false;
                    if (!tem(sql, /update/i)) return false;
                    if (!tem(sql, /delete\s+from/i)) return false;

                    var atualizou = tem(sql, /where[\s\S]*item\s*=\s*'mouse'/i);
                    var removeu = tem(sql, /where[\s\S]*item\s*=\s*'monitor'/i);

                    if (!atualizou || !removeu) return false;

                    var resultado = db.exec(
                        "SELECT id, item, quantidade FROM inventario ORDER BY id;"
                    );

                    return linhasIguais(ultimo(resultado), [
                        [1,"Teclado",8],
                        [2,"Mouse",7],
                        [4,"Webcam",3]
                    ]);
                }
            },

            {
                titulo: "Criando uma tabela",
                tema: "CREATE TABLE",

                descricao: "A BeaverBytes Tech precisa de uma tabela para registrar os chamados de suporte e relacioná-los aos departamentos da empresa.",

                objetivo: "Crie uma tabela chamada chamados contendo: id INTEGER PRIMARY KEY, titulo TEXT NOT NULL, status TEXT NOT NULL e departamento_id INTEGER NOT NULL. departamento_id deve ser uma FOREIGN KEY que referencia id da tabela departamentos.",

                esquema: `departamentos(
  id INTEGER PRIMARY KEY,
  nome TEXT
)

Nova tabela:

chamados(
  id INTEGER PRIMARY KEY,
  titulo TEXT NOT NULL,
  status TEXT NOT NULL,
  departamento_id INTEGER NOT NULL,
  FOREIGN KEY (departamento_id)
  REFERENCES departamentos(id)
)`,

                exemplo: `CREATE TABLE chamados (
    id INTEGER PRIMARY KEY,
    titulo TEXT NOT NULL,
    status TEXT NOT NULL,
    departamento_id INTEGER NOT NULL,
    FOREIGN KEY (departamento_id)
    REFERENCES departamentos(id)
);`,

                validar: function(sql) {

                    if (!tem(sql, /create\s+table/i)) return false;

                    var info = db.exec("PRAGMA table_info(chamados);");

                    if (!info.length) return false;

                    var colunas = info[0].values;

                    var id = colunas.find(function(c) {
                        return c[1].toLowerCase() === "id";
                    });

                    var titulo = colunas.find(function(c) {
                        return c[1].toLowerCase() === "titulo";
                    });

                    var status = colunas.find(function(c) {
                        return c[1].toLowerCase() === "status";
                    });

                    var departamento = colunas.find(function(c) {
                        return c[1].toLowerCase() === "departamento_id";
                    });

                    if (!id || !titulo || !status || !departamento) {
                        return false;
                    }

                    if (id[5] !== 1) return false;
                    if (titulo[3] !== 1) return false;
                    if (status[3] !== 1) return false;
                    if (departamento[3] !== 1) return false;

                    var chaves = db.exec("PRAGMA foreign_key_list(chamados);");

                    if (!chaves.length) return false;

                    var fk = chaves[0].values.some(function(c) {
                        return c[2] === "departamentos" &&
                               c[3] === "departamento_id" &&
                               c[4] === "id";
                    });

                    return fk;
                }
            }

        ]
    },

    /* =================================
       NÍVEL 3 — AVANÇADO
    ================================= */

    {
        nome: "NÍVEL 3 — AVANÇADO",

        tarefas: [

            {
                titulo: "Consulta dentro de consulta",
                tema: "SUBQUERY",

                descricao: "A coordenação quer identificar os funcionários que recebem um salário acima da média da empresa.",

                objetivo: "Utilize uma subconsulta para comparar o salário de cada funcionário com a média salarial. Mostre nome e salario.",

                esquema: `funcionarios(
  id,
  nome,
  setor,
  salario,
  departamento_id
)`,

                exemplo: "SELECT nome, salario FROM funcionarios WHERE salario > (SELECT AVG(salario) FROM funcionarios);",

                validar: function(sql, resultados) {

                    return (sql.match(/select/ig) || []).length >= 2 &&
                    linhasIguais(ultimo(resultados), [
                        ["Carla",5200],
                        ["Diego",4800]
                    ]);
                }
            },

            {
                titulo: "Classificando equipamentos",
                tema: "CASE WHEN",

                descricao: "O setor de compras precisa classificar os equipamentos de acordo com seus preços.",

                objetivo: "Use CASE WHEN para classificar os produtos: preço maior ou igual a 3000 recebe a classificação 'Alto'; os demais recebem 'Normal'. Mostre nome e classificacao.",

                esquema: `produtos(
  id,
  nome,
  preco
)`,

                exemplo: `SELECT
nome,
CASE
    WHEN preco >= 3000 THEN 'Alto'
    ELSE 'Normal'
END AS classificacao
FROM produtos;`,

                validar: function(sql, resultados) {

                    return tem(sql, /case\s+when/i) &&
                    tem(sql, /then/i) &&
                    tem(sql, /else/i) &&
                    linhasIguais(ultimo(resultados), [
                        ["Notebook","Alto"],
                        ["Monitor","Alto"],
                        ["Mouse","Normal"],
                        ["Teclado","Normal"]
                    ]);
                }
            },

            {
                titulo: "Relacionando departamentos",
                tema: "JOIN",

                descricao: "Daphne precisa gerar um relatório relacionando os funcionários aos departamentos em que trabalham.",

                objetivo: "Use JOIN para relacionar as tabelas funcionarios e departamentos pela condição funcionarios.departamento_id = departamentos.id. Mostre o nome do funcionário e o nome do departamento.",

                esquema: `funcionarios(
  id,
  nome,
  setor,
  salario,
  departamento_id
)

departamentos(
  id,
  nome
)`,

                exemplo: `SELECT
funcionarios.nome,
departamentos.nome
FROM funcionarios
INNER JOIN departamentos
ON funcionarios.departamento_id = departamentos.id
ORDER BY funcionarios.id;`,

                validar: function(sql, resultados) {

                    return tem(sql, /join/i) &&
                    tem(sql, /on/i) &&
                    linhasIguais(ultimo(resultados), [
                        ["Ana","Suporte"],
                        ["Bruno","Suporte"],
                        ["Carla","Desenvolvimento"],
                        ["Diego","Desenvolvimento"],
                        ["Elisa","Financeiro"]
                    ]);
                }
            },

            {
                titulo: "Salvando uma consulta",
                tema: "VIEW",

                descricao: "A equipe consulta frequentemente os funcionários do setor de Suporte. Para facilitar esse processo, será criada uma visualização permanente.",

                objetivo: "Crie uma VIEW chamada vw_suporte que mostre nome e salario dos funcionários do setor Suporte. Depois, consulte a VIEW utilizando SELECT.",

                esquema: `funcionarios(
  id,
  nome,
  setor,
  salario,
  departamento_id
)

VIEW necessária:

vw_suporte`,

                exemplo: `CREATE VIEW vw_suporte AS
SELECT nome, salario
FROM funcionarios
WHERE setor = 'Suporte';

SELECT * FROM vw_suporte;`,

                validar: function(sql, resultados) {

                    if (!tem(sql, /create\s+view/i)) return false;
                    if (!tem(sql, /select/i)) return false;

                    var views = db.exec(
                        "SELECT name FROM sqlite_master WHERE type='view' AND name='vw_suporte';"
                    );

                    if (!views.length) return false;

                    return linhasIguais(ultimo(resultados), [
                        ["Ana",3500],
                        ["Bruno",2800]
                    ]);
                }
            }

        ]
    }

];


/* =====================================
   FUNÇÕES AUXILIARES
===================================== */

function tem(texto, regex) {
    return regex.test(texto);
}

function ultimo(resultados) {

    if (!resultados || !resultados.length) {
        return null;
    }

    return resultados[resultados.length - 1].values;
}

function linhasIguais(a, b) {

    if (!a || a.length !== b.length) {
        return false;
    }

    for (var i = 0; i < a.length; i++) {

        if (a[i].length !== b[i].length) {
            return false;
        }

        for (var j = 0; j < a[i].length; j++) {

            if (String(a[i][j]) !== String(b[i][j])) {
                return false;
            }
        }
    }

    return true;
}

function numerosIguais(a, b) {

    if (!a || a.length !== b.length) {
        return false;
    }

    for (var i = 0; i < a.length; i++) {

        if (Math.abs(Number(a[i]) - Number(b[i])) > 0.000001) {
            return false;
        }
    }

    return true;
}

function tarefa() {
    return niveis[nivelAtual].tarefas[desafioAtual];
}

function primeiroPendente(i) {

    for (var j = 0; j < niveis[i].tarefas.length; j++) {

        if (concluidos[i].indexOf(j) < 0) {
            return j;
        }
    }

    return niveis[i].tarefas.length - 1;
}


/* =====================================
   CRIAÇÃO DO BANCO DE DADOS
===================================== */

function criarBanco() {

    db = new SQL.Database();

    db.run("PRAGMA foreign_keys = ON;");

    /* EQUIPAMENTOS */

    db.run(`
        CREATE TABLE equipamentos (
            id INTEGER PRIMARY KEY,
            nome TEXT,
            categoria TEXT,
            setor TEXT,
            quantidade INTEGER
        );
    `);

    db.run(`
        INSERT INTO equipamentos VALUES
        (1,'Notebook','Computador','TI',8),
        (2,'Mouse','Periférico','TI',15),
        (3,'Teclado','Periférico','TI',12),
        (4,'Projetor','Imagem','Eventos',3),
        (5,'Roteador','Rede','Infraestrutura',4);
    `);

    /* VENDAS */

    db.run(`
        CREATE TABLE vendas (
            id INTEGER PRIMARY KEY,
            produto TEXT,
            categoria TEXT,
            quantidade INTEGER,
            valor_unit REAL
        );
    `);

    db.run(`
        INSERT INTO vendas VALUES
        (1,'Notebook','Computadores',2,3500),
        (2,'Mouse','Periféricos',5,50),
        (3,'Teclado','Periféricos',5,120),
        (4,'Cabo HDMI','Acessórios',4,35),
        (5,'Webcam','Acessórios',3,180),
        (6,'Desktop','Computadores',1,4200);
    `);

    /* FUNCIONÁRIOS */

    db.run(`
        CREATE TABLE funcionarios (
            id INTEGER PRIMARY KEY,
            nome TEXT,
            setor TEXT,
            salario REAL,
            departamento_id INTEGER
        );
    `);

    db.run(`
        INSERT INTO funcionarios VALUES
        (1,'Ana','Suporte',3500,1),
        (2,'Bruno','Suporte',2800,1),
        (3,'Carla','Desenvolvimento',5200,2),
        (4,'Diego','Desenvolvimento',4800,2),
        (5,'Elisa','Financeiro',3900,3);
    `);

    /* DEPARTAMENTOS */

    db.run(`
        CREATE TABLE departamentos (
            id INTEGER PRIMARY KEY,
            nome TEXT
        );
    `);

    db.run(`
        INSERT INTO departamentos VALUES
        (1,'Suporte'),
        (2,'Desenvolvimento'),
        (3,'Financeiro');
    `);

    /* PRODUTOS */

    db.run(`
        CREATE TABLE produtos (
            id INTEGER PRIMARY KEY,
            nome TEXT,
            preco REAL
        );
    `);

    db.run(`
        INSERT INTO produtos VALUES
        (1,'Notebook',3500),
        (2,'Monitor',3200),
        (3,'Mouse',50),
        (4,'Teclado',120);
    `);

    /* INVENTÁRIO */

    db.run(`
        CREATE TABLE inventario (
            id INTEGER PRIMARY KEY,
            item TEXT,
            quantidade INTEGER
        );
    `);

    db.run(`
        INSERT INTO inventario VALUES
        (1,'Teclado',8),
        (2,'Mouse',5),
        (3,'Monitor',2);
    `);
}


/* =====================================
   EXIBIÇÃO DOS RESULTADOS
===================================== */

function mostrarResultados(resultados) {

    var saida = document.getElementById("saida-sql");

    if (!resultados || !resultados.length) {

        saida.innerHTML = "<p>Comando executado. Não há linhas para exibir.</p>";

        return;
    }

    saida.innerHTML = "";

    resultados.forEach(function(res) {

        var tabela = document.createElement("table");

        var thead = document.createElement("thead");
        var trh = document.createElement("tr");

        res.columns.forEach(function(col) {

            var th = document.createElement("th");

            th.textContent = col;

            trh.appendChild(th);
        });

        thead.appendChild(trh);
        tabela.appendChild(thead);

        var tbody = document.createElement("tbody");

        res.values.forEach(function(row) {

            var tr = document.createElement("tr");

            row.forEach(function(valor) {

                var td = document.createElement("td");

                td.textContent = valor === null ? "NULL" : valor;

                tr.appendChild(td);
            });

            tbody.appendChild(tr);
        });

        tabela.appendChild(tbody);
        saida.appendChild(tabela);
    });
}


/* =====================================
   ATUALIZAÇÃO DA INTERFACE
===================================== */

function atualizarTela() {

    document.getElementById("titulo-nivel").textContent =
        niveis[nivelAtual].nome;

    var abas = document.getElementById("abas-niveis");

    abas.innerHTML = "";

    niveis.forEach(function(n, i) {

        var b = document.createElement("button");

        b.className = "aba" + (i === nivelAtual ? " ativa" : "");

        b.textContent = "NÍVEL " + (i + 1);

        b.disabled =
            i > nivelAtual ||
            (i < nivelAtual && concluidos[i].length < 4);

        b.addEventListener("click", function() {

            nivelAtual = i;

            desafioAtual = primeiroPendente(i);

            atualizarTela();
        });

        abas.appendChild(b);
    });

    /* LISTA DE TAREFAS */

    var lista = document.getElementById("lista-tarefas");

    lista.innerHTML = "";

    niveis[nivelAtual].tarefas.forEach(function(t, i) {

        var b = document.createElement("button");

        b.className =
            "item-tarefa" +
            (i === desafioAtual ? " selecionada" : "") +
            (concluidos[nivelAtual].indexOf(i) >= 0 ? " concluida" : "");

        b.disabled =
            concluidos[nivelAtual].indexOf(i) >= 0 ||
            i > primeiroPendente(nivelAtual);

        var check = document.createElement("span");

        check.className = "check";

        check.textContent =
            concluidos[nivelAtual].indexOf(i) >= 0 ? "✓" : "";

        var texto = document.createElement("span");

        texto.textContent = (i + 1) + ". " + t.titulo;

        b.appendChild(check);
        b.appendChild(texto);

        b.addEventListener("click", function() {

            desafioAtual = i;

            atualizarTela();
        });

        lista.appendChild(b);
    });

    /* PROGRESSO */

    var total = concluidos[nivelAtual].length;

    document.getElementById("texto-progresso").textContent =
        total + "/4";

    document.getElementById("barra-progresso").style.width =
        (total * 25) + "%";

    /* DESAFIO ATUAL */

    var t = tarefa();

    document.getElementById("numero-desafio").textContent =
        "DESAFIO " + String(desafioAtual + 1).padStart(2, "0");

    document.getElementById("tema-desafio").textContent = t.tema;

    document.getElementById("titulo-desafio").textContent = t.titulo;

    document.getElementById("descricao-desafio").textContent = t.descricao;

    document.getElementById("objetivo-desafio").textContent = t.objetivo;

    document.getElementById("esquema-banco").textContent = t.esquema;

    document.getElementById("editor-sql").value = "";

    document.getElementById("mensagem").textContent =
        "Digite seu comando e clique em EXECUTAR SQL.";

    document.getElementById("mensagem").className = "mensagem";

    document.getElementById("saida-sql").innerHTML =
        "<p>O resultado do seu comando aparecerá aqui.</p>";

    document.getElementById("estado-execucao").textContent =
        "SEM EXECUÇÃO";

    document.getElementById("area-proximo").classList.add("escondido");

    document.getElementById("btn-proximo").textContent =
        desafioAtual === 3 && nivelAtual === 2
            ? "FINALIZAR JOGO →"
            : desafioAtual === 3
                ? "PRÓXIMO NÍVEL →"
                : "PRÓXIMO DESAFIO →";
}


/* =====================================
   EXECUÇÃO E VALIDAÇÃO DO SQL
===================================== */

function executarSQL() {

    var texto = document.getElementById("editor-sql").value.trim();

    var msg = document.getElementById("mensagem");

    if (!texto) {

        msg.textContent = "Digite um comando SQL antes de executar.";

        msg.className = "mensagem erro";

        return;
    }

    try {

        /*
          SAVEPOINT permite desfazer uma tentativa
          incorreta sem perder os dados anteriores.
        */

        db.run("SAVEPOINT tentativa_sql;");

        var resultados = db.exec(texto);

        var correto = tarefa().validar(texto, resultados);

        mostrarResultados(resultados);

        document.getElementById("estado-execucao").textContent =
            "EXECUTADO";

        if (correto) {

            db.run("RELEASE SAVEPOINT tentativa_sql;");

            if (concluidos[nivelAtual].indexOf(desafioAtual) < 0) {

                concluidos[nivelAtual].push(desafioAtual);
            }

            msg.textContent = "Correto! O objetivo foi concluído.";

            msg.className = "mensagem sucesso";

            document.getElementById("area-proximo").classList.remove("escondido");

            atualizarListaSemLimpar();

        } else {

            db.run("ROLLBACK TO SAVEPOINT tentativa_sql;");

            db.run("RELEASE SAVEPOINT tentativa_sql;");

            msg.textContent =
                "O SQL foi executado, mas ainda não cumpriu o objetivo. Confira as condições e tente novamente.";

            msg.className = "mensagem erro";
        }

    } catch (erro) {

        try {

            db.run("ROLLBACK TO SAVEPOINT tentativa_sql;");

            db.run("RELEASE SAVEPOINT tentativa_sql;");

        } catch (erroRollback) {
            // Não há operação pendente para desfazer.
        }

        document.getElementById("estado-execucao").textContent = "ERRO";

        msg.textContent = "Erro SQL: " + erro.message;

        msg.className = "mensagem erro";

        document.getElementById("saida-sql").innerHTML =
            "<p>Revise a sintaxe do comando e tente novamente.</p>";
    }
}


/* =====================================
   ATUALIZAÇÃO DO PROGRESSO
===================================== */

function atualizarListaSemLimpar() {

    var lista = document.getElementById("lista-tarefas");

    var botoes = lista.querySelectorAll(".item-tarefa");

    botoes.forEach(function(b, i) {

        var feito = concluidos[nivelAtual].indexOf(i) >= 0;

        b.classList.toggle("concluida", feito);

        b.querySelector(".check").textContent = feito ? "✓" : "";
    });

    var total = concluidos[nivelAtual].length;

    document.getElementById("texto-progresso").textContent =
        total + "/4";

    document.getElementById("barra-progresso").style.width =
        (total * 25) + "%";
}


/* =====================================
   AVANÇAR DE DESAFIO E NÍVEL
===================================== */

function proximo() {

    if (concluidos[nivelAtual].indexOf(desafioAtual) < 0) {
        return;
    }

    if (desafioAtual < 3) {

        desafioAtual++;

        atualizarTela();

    } else if (nivelAtual < 2) {

        nivelAtual++;

        desafioAtual = 0;

        atualizarTela();

    } else {

        document.getElementById("tela-jogo").classList.add("escondido");

        document.getElementById("tela-final").classList.remove("escondido");
    }
}


/* =====================================
   INICIAR E REINICIAR
===================================== */

function iniciar() {

    if (!SQL) {
        return;
    }

    document.getElementById("texto-historia").textContent = INTRO_STORY;

    document.getElementById("tela-inicio").classList.add("escondido");

    document.getElementById("tela-jogo").classList.remove("escondido");

    if (db) {
        db.close();
    }

    criarBanco();

    nivelAtual = 0;

    desafioAtual = 0;

    concluidos = [[], [], []];

    atualizarTela();
}

function reiniciar() {

    if (!confirm("Tem certeza de que deseja reiniciar? Seu progresso será apagado.")) {
        return;
    }

    if (db) {
        db.close();
    }

    criarBanco();

    nivelAtual = 0;

    desafioAtual = 0;

    concluidos = [[], [], []];

    atualizarTela();
}

function voltarInicio() {

    document.getElementById("tela-final").classList.add("escondido");

    document.getElementById("tela-inicio").classList.remove("escondido");
}


/* =====================================
   CARREGAMENTO DO JOGO
===================================== */

document.addEventListener("DOMContentLoaded", function() {

    document.getElementById("texto-historia").textContent = INTRO_STORY;

    var botaoIniciar = document.getElementById("btn-iniciar");

    botaoIniciar.disabled = true;

    botaoIniciar.textContent = "CARREGANDO SISTEMA...";

    document.getElementById("btn-executar").addEventListener("click", executarSQL);

    document.getElementById("btn-proximo").addEventListener("click", proximo);

    document.getElementById("btn-limpar").addEventListener("click", function() {

        document.getElementById("editor-sql").value = "";
    });

    document.getElementById("btn-reiniciar").addEventListener("click", reiniciar);

    document.getElementById("btn-voltar").addEventListener("click", voltarInicio);

    document.getElementById("btn-esquema").addEventListener("click", function() {

        document.getElementById("esquema-banco").textContent = tarefa().esquema;
    });

    botaoIniciar.addEventListener("click", iniciar);

    if (typeof initSqlJs !== "function") {

        botaoIniciar.textContent = "FALHA AO CARREGAR SQL";

        document.getElementById("texto-historia").textContent =
            "Não foi possível carregar a biblioteca SQLite. Verifique sua conexão com a internet e atualize a página.";

        return;
    }

    initSqlJs({

        locateFile: function(file) {

            return "https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/" + file;
        }

    }).then(function(SQLlib) {

        SQL = SQLlib;

        botaoIniciar.disabled = false;

        botaoIniciar.innerHTML = 'ENTRAR NO SISTEMA <span>→</span>';

    }).catch(function() {

        botaoIniciar.textContent = "FALHA AO CARREGAR SQL";

        document.getElementById("texto-historia").textContent =
            "Falha ao carregar SQLite. Verifique a conexão com a internet e atualize a página.";
    });

});
