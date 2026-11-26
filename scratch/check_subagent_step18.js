import fs from 'fs';

const lines = fs.readFileSync('C:/Users/ASHRAQ.M/.gemini/antigravity/brain/493ca378-50ba-4f14-b7c6-49d4e7a2fb2b/.system_generated/logs/transcript.jsonl', 'utf-8').split('\n');

for (const line of lines) {
  if (line.includes('"step_index":18') || line.includes('"step_index":19')) {
    const obj = JSON.parse(line);
    console.log(`Step ${obj.step_index} content:`, obj.content?.substring(0, 800));
  }
}
