// Consultar emails
// Enviar emails

const getEmails = {
    name: "getEmails",
    description: "Retorna todos os emails na caixa de entrada",
}

const sendEmails = {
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