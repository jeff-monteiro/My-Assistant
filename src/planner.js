import { GoogleGenAI } from "@google/genai";

//import { allFunctions as calendarFuntions } from "./tools/calendar.js";
import { allFunctions as emailFunctions } from "./tools/email.js";

console.log(emailFunctions[1].function({ contact: "Mãe", message: "Olá, mãe, tudo bem?"}))

// const apiKey = process.env.GOOGLE_GEN_AI_API_KEY;

// const ai = new GoogleGenAI({ apiKey });

// const contents = [
//     {
//         role: "user",
//         parts: [{ text: "Que dia é hoje?" }]
//     },
// ]

// let response = await ai.models.generateContent({
//     model: "gemini-3.5-flash",
//     contents: contents,
//     config: {
//         tools: [
//             {
//                 functionDeclarations: [
//                     { name: "getTodayDate", description: "Essa função irá retornar a data do dia atual no formato dd-MM-yyyy"}
//                 ]
//             }
//         ]
//     }
// });

// contents.push(response.candidates[0].content);

// contents.push({
//     role: "user",
//     parts: [{
//         functionResponse: {
//             name: "getTodayDate",
//             response: { result: "11-12-2026"}
//         }
//     }]
// })

// console.log(contents)

// response = await ai.models.generateContent({
//     model: "gemini-3.5-flash",
//     contents: contents,
// })

// console.log(response.candidates[0].content)

