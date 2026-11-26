import { lerMensagens, salvarMensagens } from "../models/store.js";

let fila = Promise.resolve();

const enviarMensagem = (req, res) => {
  // 1. Pega os dados enviados (se não vier nada, usa um objeto vazio)
  const dados = req.body || {};
  const usuario = dados.usuario ? dados.usuario.trim() : "";
  const texto = dados.texto ? dados.texto.trim() : "";

  // 2. Verifica se veio vazio
  if (!usuario || !texto) {
    return res.status(400).json({ erro: "Informe usuário e mensagem." });
  }

  // 3. Verifica o tamanho máximo
  if (usuario.length > 40 || texto.length > 500) {
    return res.status(400).json({ erro: "Nome ou mensagem muito longos." });
  }

  // 4. Coloca na fila para salvar um de cada vez
  const tarefa = fila.then(() => {
    return lerMensagens().then((lista) => {
      // Descobre o maior ID existente usando um laço simples
      let maiorId = 0;
      for (const item of lista) {
        if (item.id > maiorId) {
          maiorId = item.id;
        }
      }

      // Cria a nova mensagem
      const nova = {
        id: maiorId + 1,
        usuario: usuario,
        texto: texto,
        data: new Date().toISOString()
      };

      // Adiciona na lista e salva no arquivo
      lista.push(nova);
      return salvarMensagens(lista).then(() => nova);
    });
  });

  fila = tarefa.catch(() => {});

  // 5. Responde para quem enviou
  tarefa
    .then((nova) => res.status(201).json(nova))
    .catch((erro) => {
      console.error(erro);
      res.status(500).json({ erro: "Não foi possível salvar a mensagem." });
    });
};

const listarMensagens = (req, res) => {
  lerMensagens()
    .then((mensagens) => res.json(mensagens))
    .catch((erro) => {
      console.error(erro);
      res.status(500).json({ erro: "Não foi possível ler as mensagens." });
    });
};

const buscarMensagem = (req, res) => {
  const idProcurado = Number(req.params.id);

  lerMensagens()
    .then((lista) => {
      const mensagem = lista.find((m) => m.id === idProcurado);

      if (!mensagem) {
        return res.status(404).json({ erro: "Mensagem não encontrada." });
      }

      res.json(mensagem);
    })
    .catch((erro) => {
      console.error(erro);
      res.status(500).json({ erro: "Falha ao consultar mensagem." });
    });
};

const totalMensagens = (req, res) => {
  lerMensagens()
    .then((lista) => {
      res.json({ total: lista.length });
    })
    .catch(() => {
      res.status(500).json({ erro: "Falha na contagem." });
    });
};

export { enviarMensagem, listarMensagens, buscarMensagem, totalMensagens };