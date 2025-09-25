// src/services/llmService.js
export async function sendToLLM(responses) {
  try {
    const payload = {
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are an AI wingman creating dating summaries.',
        },
        {
          role: 'user',
          content: `
You are an AI wingman creating dating summaries. 
Given a user’s answers to personality questions, generate two short summaries (each under 350 characters, in paragraph form). 

1. "self_summary" → describe the user’s strengths and weaknesses in a supportive and reflective way, without giving advice. If input is vague, note that they haven’t shared much.
2. "public_summary" → a short personality story for potential matches, starting with “A person who…”. If vague, frame them positively as someone who hasn’t revealed much yet.

Return only valid JSON with exactly two keys: "self_summary" and "public_summary". Do not add explanations or extra text.

User responses:
- ${responses.join('\n- ')}
`,
        },
      ],
      response_format: { type: 'json_object' },
    }

    const res = await fetch('https://api.lemonfox.ai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer oPnbMv1ZKiqvl7dxVcbt5x2csi7ihexV`,
      },
      body: JSON.stringify(payload),
    })

    if (!res.ok) throw new Error(`Failed to fetch from LLM: ${res.status}`)

    const data = await res.json()
    let raw = data.choices[0].message.content.trim()

    // Clean up fences
    raw = raw.replace(/```json|```/g, '').trim()

    // ✅ Only take the FIRST JSON object
    const match = raw.match(/\{[\s\S]*?\}/)
    if (!match) throw new Error('No JSON object found in LLM response')

    return JSON.parse(match[0])
  } catch (err) {
    console.error('❌ LLM Error:', err)
    return {
      self_summary: '⚠️ Could not generate self summary.',
      public_summary: '⚠️ Could not generate public summary.',
    }
  }
}
