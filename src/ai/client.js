// src/ai/client.js — Envoie les demandes d'EDITH vers ton serveur sécurisé
export const EDITH_API_URL = 'https://edith-api.hanane-zfizef.workers.dev';

async function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(',')[1]);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

async function callEdith(prompt, { mode = 'text', images = [], signal } = {}) {
  let imageBase64 = null;
  let mimeType = 'image/jpeg';

  if (images.length > 0 && images[0] instanceof Blob) {
    imageBase64 = await blobToBase64(images[0]);
    mimeType = images[0].type || 'image/jpeg';
  }

  const res = await fetch(EDITH_API_URL, {
    method: 'POST',
    signal,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt, mode, imageBase64, mimeType }),
  });

  if (!res.ok) {
    const err = new Error('API_ERROR_' + res.status);
    err.code = res.status === 429 ? 'rate_limited' : 'api_error';
    throw err;
  }
  return res.json();
}

export const EdithAI = Object.assign(
  async (prompt, opts = {}) => {
    const out = await callEdith(prompt, { ...opts, mode: 'text' });
    if (opts.onText && out.text) opts.onText({ text: out.text });
    return out;
  },
  {
    async generateLessonAndPath({ level, subject, topic, memoryProfile = 'mixte' }, opts = {}) {
      const prompt = `Tu es Edi, un tuteur bienveillant expert en pédagogie Montessori et en accompagnement des élèves dyspraxiques/DYS.
Crée une leçon sur mesure ET un parcours de révision progressif pour :
- Niveau : ${level}
- Matière : ${subject}
- Thème obligatoire : ${topic}
- Profil mémoire : ${memoryProfile}

Réponds UNIQUEMENT en JSON valide :
{
  "title": "Titre clair de la leçon",
  "summary": "L'essentiel en 2 phrases simples et rassurantes",
  "keyPoints": ["Notion clé 1", "Notion clé 2", "Notion clé 3"],
  "analogy": "Image concrète pour ancrer la notion",
  "example": "Exemple résolu étape par étape",
  "trap": "Le piège classique à éviter",
  "revisionPath": [
    { "step": 1, "label": "Comprendre", "goal": "Action simple pour s'approprier la base" },
    { "step": 2, "label": "S'entraîner", "goal": "Exercice guidé sur la notion principale" },
    { "step": 3, "label": "Valider", "goal": "Mini-défi pour vérifier la maîtrise" }
  ],
  "deepDiveTopic": "Sujet avancé et passionnant pour aller plus loin si l'élève dépasse 90%"
}`;

      return callEdith(prompt, { ...opts, mode: 'json' });
    },

    async generateMontessoriNextStep({ level, subject, topic, score, weakPoints = [] }, opts = {}) {
      const mode = score >= 90 ? 'approfondissement' : 'remediation';
      const prompt = `Tu es Edi, tuteur bienveillant (pédagogie Montessori).
L'élève vient d'obtenir ${score}% sur le thème « ${topic} » (${subject}, niveau ${level}).
${mode === 'approfondissement'
  ? `Il maîtrise très bien (>90%). Propose-lui d'aller plus loin vers des notions avancées et stimulantes qui nourrissent sa curiosité.`
  : `Il a encore besoin d'accompagnement sur : ${weakPoints.join(', ') || 'les bases du thème'}. Propose une explication différente, ultra-concrète et encourageante pour lever le blocage sans le décourager.`}

Réponds UNIQUEMENT en JSON valide :
{
  "mode": "${mode}",
  "message": "Message d'Edi encourageant et personnalisé",
  "nextTopic": "Prochaine notion précise recommandée",
  "steps": ["Étape 1 concrète", "Étape 2 concrète", "Étape 3 concrète"]
}`;

      return callEdith(prompt, { ...opts, mode: 'json' });
    },

    json: (prompt, opts = {}) => callEdith(prompt, { ...opts, mode: 'json' }),
    limits: async () => ({ images: true }),
  }
);
