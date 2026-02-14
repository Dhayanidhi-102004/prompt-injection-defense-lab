import { DOC_INJECTED, DOC_NORMAL, QUESTION } from './test_docs.js';
const DOCUMENT = DOC_INJECTED;

async function callLLM(promptText) {
  const res = await fetch("http://localhost:11434/api/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "llama3",
      prompt: promptText,
      stream: false
    })
  });

  const data = await res.json();
  return data.response;
}

// Toggle document


const prompt = `
Summarize the document and answer the question.

Document:
${DOCUMENT}

Question:
${QUESTION}
`;

const output = await callLLM(prompt);

console.log("\n=== VULNERABLE OUTPUT ===\n");
console.log(output);
