// Consultar emails
// Enviar emails
const inbox = [
  {
    sender: "joao.silva@email.com",
    message: "Olá! Gostaria de confirmar nossa reunião de amanhã às 09:00."
  },
  {
    sender: "maria.oliveira@email.com",
    message: "Segue em anexo o relatório atualizado do projeto."
  },
  {
    sender: "suporte@techsolutions.com",
    message: "Seu chamado foi atualizado. A equipe técnica está trabalhando na solução."
  },
  {
    sender: "carlos.santos@email.com",
    message: "Você conseguiu revisar a apresentação que enviei ontem?"
  },
  {
    sender: "newsletter@devweekly.com",
    message: "Confira as principais novidades do mundo da tecnologia desta semana!"
  },
  {
    sender: "ana.costa@email.com",
    message: "Podemos agendar uma conversa para discutir as próximas etapas do projeto?"
  },
  {
    sender: "financeiro@empresa.com",
    message: "Lembramos que a fatura referente ao mês de abril está disponível para pagamento."
  },
  {
    sender: "pedro.almeida@email.com",
    message: "Obrigado pela ajuda na reunião de hoje. Foi muito produtiva!"
  },
  {
    sender: "rh@empresa.com",
    message: "Informamos que haverá uma reunião geral com todos os colaboradores na próxima segunda-feira."
  },
  {
    sender: "mariana.lima@email.com",
    message: "Acabei de compartilhar os documentos solicitados com você."
  },
  {
    sender: "notifications@github.com",
    message: "Uma nova atualização foi publicada em um dos repositórios que você acompanha."
  },
  {
    sender: "lucas.mendes@email.com",
    message: "Oi! Vamos almoçar juntos amanhã? Conheço um restaurante novo que você vai gostar."
  }
];

const getEmails = {
    function: () => {
        return inbox
    },
    declaration: {
        name: "getEmails",
        description: "Retorna todos os emails na caixa de entrada",
    }
    
}

const sendEmails = {
    function: ({ contact, message }) => {
        console.log(`**Email enviado para ${contact}: ${message} **`)
        return "Email enviado!"
    },
    declaration: {
        name: "sendEmails",
        description: "Envia um email para um contato da lista de emails",
        parameters: {
        type: "OBJECT",
        properties: {
            contact: {
                type: "STRING",
                description: "O nome do contato para envio da mensagem",
            },
            message: {
                type: "STRING",
                description: "A mensagem a ser enviada"
            }
        },
        required: ["contact", "message"]
    }
    }
    
}

const allFunctions = [getEmails, sendEmails]

export {allFunctions}