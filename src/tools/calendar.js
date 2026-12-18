// Consultar data
// Consultar calendário
// Agendar novo compromisso
// Remarcar compromisso

const calendar = {
  "28-04-2026": [
    {
      "title": "Reunião de planejamento",
      "time": "09:00",
      "attendees": ["João", "Maria", "Pedro"]
    }
  ],
  "29-04-2026": [
    {
      "title": "Apresentação do projeto",
      "time": "14:30",
      "attendees": ["Ana", "Carlos"]
    }
  ],
  "30-04-2026": [
    {
      "title": "Revisão de código",
      "time": "10:00",
      "attendees": []
    }
  ],
  "01-05-2026": [
    {
      "title": "Workshop de tecnologia",
      "time": "08:30",
      "attendees": ["João", "Ana", "Carlos", "Mariana"]
    },
    {
      "title": "Reunião de alinhamento",
      "time": "15:00",
      "attendees": ["Pedro", "Maria"]
    }
  ],
  "02-05-2026": [
    {
      "title": "Encontro da equipe",
      "time": "16:00",
      "attendees": ["Pedro", "Maria"]
    }
  ],
  "03-05-2026": [
    {
      "title": "Estudo de novas tecnologias",
      "time": "11:00",
      "attendees": []
    }
  ],
  "04-05-2026": [
    {
      "title": "Reunião com clientes",
      "time": "13:30",
      "attendees": ["Carlos", "Mariana", "João"]
    }
  ],
  "05-05-2026": [
    {
      "title": "Entrega do relatório",
      "time": "17:00",
      "attendees": []
    },
    {
      "title": "Revisão de sprint",
      "time": "10:00",
      "attendees": ["Ana", "João"]
    }
  ],
  "06-05-2026": [
    {
      "title": "Brainstorming de produto",
      "time": "10:30",
      "attendees": ["Ana", "Pedro", "Maria"]
    }
  ],
  "07-05-2026": [
    {
      "title": "Daily com o time de desenvolvimento",
      "time": "09:30",
      "attendees": ["João", "Mariana", "Pedro"]
    }
  ],
  "08-05-2026": [
    {
      "title": "Treinamento de novas ferramentas",
      "time": "14:00",
      "attendees": []
    }
  ],
  "09-05-2026": [
    {
      "title": "Confraternização da equipe",
      "time": "18:30",
      "attendees": ["Ana", "Carlos", "Maria", "João"]
    }
  ]
}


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
    function: ({ date }) => {
        return calendar[date] ?? []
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
    function: ({ title, date, time, attendees }) => {
        const eventList = calendar[date] ?? []
        eventList.push(
            {
                title: title,
                time: time,
                attendees: attendees ?? []
            }

        )
        calendar[date] = eventList
        return "Evento adicionado com sucesso!"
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
    function: ({ title, date, newTime }) => {
        const eventList = calendar[date] ?? []

        if(eventList === null){
            return "Evento não encontrado"
        }

        const eventIndex = eventList.findIndex(obj => obj.title === title);
        calendar[date][eventIndex].time = newTime;
        eventList.push(
            {
                title: title,
                newtime: newtime,
                attendees: attendees ?? []
            }

        )
        calendar[date] = eventList
        return "Evento remarcado com sucesso!"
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