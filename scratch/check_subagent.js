import fs from 'fs';

const lines = fs.readFileSync('C:/Users/ASHRAQ.M/.gemini/antigravity/brain/493ca378-50ba-4f14-b7c6-49d4e7a2fb2b/.system_generated/logs/transcript.jsonl', 'utf-8').split('\n');

for (const line of lines) {
  if (line.includes('"step_index":13') || line.includes('"step_index":15') || line.includes('"step_index":17')) {
    const obj = JSON.parse(line);
    console.log(`Step ${obj.step_index}:`, obj.thinking?.substring(0, 300));
    if (obj.tool_calls) {
      console.log('Tool call:', JSON.stringify(obj.tool_calls));
    }
  }
}
