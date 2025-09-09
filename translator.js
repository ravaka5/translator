import { ChatOllama } from "@langchain/ollama";
const llm = new ChatOllama({
  model: "llama3.2",
  temperature: 0.5,
});

function getPrompt() {
  const TargetLanguate = process.argv[2];
  let n = 3;
  let TextToTranslate = "";
  while (process.argv[n] !== undefined) {
    TextToTranslate += " " + process.argv[n];
    n++;
  }

  return `you are a professional translator.
    Translate the following text to ${TargetLanguate} : ${TextToTranslate}.
    You should respect the original text's context and meaning.
    You can fix the grammar and orthography mistakes with the text to translate if there is any.
    Don't add any explanation, just give me the translation.
    `;
}

const promptTemplate = getPrompt();

const result = await llm.invoke(promptTemplate);

console.log(result.content);
