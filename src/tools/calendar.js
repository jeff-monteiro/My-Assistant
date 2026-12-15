// Consultar data
// Consultar calendário
// Agendar novo compromisso
// Remarcar compromisso

const getTodayDate = {
    function: () => {
        return "01-01-2027"
    },
    description: {
        name: "getTodayDate",
        description: "Retorna a data de hoje no formato dd-MM-yyyy"
    }
}

const getEvents = {
    function: () => {
        return "01-01-2027"
    },
    description: {
        name: "getEvents",
        description: "Retorna os eventos do calendário para um determinado dia",
        parameters: {
            type: "OBJECT",
            properties: {
                date: {
                    type: "STRING",
                    description: "A data para a qual queremos retornar os eventos, no formato dd-MM-yyyy"
                }
            },
            required: ["date"]
        }
    }
}

const scheduleEvent = {
    function: () => {
        return "01-01-2027"
    },
    description: {
        name: "scheduleEvent",
        description: "Marca o novo evento na agenda",
        parameters: {
            type: "OBJECT",
            properties: {
                title: {
                    type: "STRING",
                    description: "O título do evento agendado",
                },
                date: {
                    type: "STRING",
                    description: "A data do evento, no formato dd-MM-yyyy"
                },
                time: {
                    type: "STRING",
                    description: "A hora que o evento está marcado, no formato HH:MM"
                },
                attendees: {
                    type: "ARRAY",
                    items: { type: "STRING"},
                    description: "Lista de pessoas que foram convidados para o evento"
                }
            },
            required: ["title", "date", "time"]
        }
    }
}

const rescheduleEvent = {
    function: () => {
        return "01-01-2027"
    },
    description: {
        name: "scheduleEvent",
        description: "Remarca o novo evento na agenda",
        parameters: {
            type: "OBJECT",
            properties: {
                title: {
                    type: "STRING",
                    description: "O título do evento agendado",
                },
                date: {
                    type: "STRING",
                    description: "A data do evento, no formato dd-MM-yyyy"
                },
                newtime: {
                    type: "STRING",
                    description: "A nova hora que o evento está marcado, no formato HH:MM"
                }
            },
            required: ["title", "date", "newtime"]
        }
    }
}

const allFunctions = [getTodayDate, getEvents, scheduleEvent, rescheduleEvent]

export {allFunctions}