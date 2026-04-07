const GEMINI_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function toNumber(value, fallback = 0) {
  const parsed = Number(value);
  return Number.isNaN(parsed) ? fallback : parsed;
}

function extractJson(text) {
  if (!text) return null;
  const first = text.indexOf('{');
  const last = text.lastIndexOf('}');
  if (first === -1 || last === -1 || last <= first) {
    return null;
  }

  try {
    return JSON.parse(text.slice(first, last + 1));
  } catch (error) {
    return null;
  }
}

function fallbackEvent(game, language) {
  const chapter = game.chapter || 1;
  const age = game.player.age;
  const year = game.player.year;

  const scenarios = [
    {
      title: `Capitulo ${chapter} | ${game.player.name} — ${age} anos | Ano: ${year}`,
      narration: 'A cidade esta quente e a pressao aumenta. Seu talento chama atencao, mas cada escolha deixa marca no vestiario e na carreira.',
      choices: [
        { label: 'Jogar para ser heroi e decidir sozinho', effects: { fame: 4, finishing: 3, confidence: 2, groupChemistry: -3, discipline: -1 } },
        { label: 'Jogar coletivo e buscar o passe certo', effects: { passing: 4, groupChemistry: 4, discipline: 2, fame: 1 } },
        { label: 'Treinar no limite e cuidar do corpo', effects: { finishing: 2, dribbling: 2, physical: 4, discipline: 3, morale: -1 } },
      ],
    },
    {
      title: `Capitulo ${chapter} | ${game.player.name} — ${age} anos | Ano: ${year}`,
      narration: 'Pressao do tecnico aumenta. Os olhos da torcida estao em voce. Falta pouco para o grande salto.',
      choices: [
        { label: 'Ignorar criticas e confiar em seu estilo', effects: { confidence: 3, fame: 2, discipline: -2, physical: 1 } },
        { label: 'Ouvir mais e treinar diferente', effects: { discipline: 4, passing: 2, morale: 2, confidence: -1 } },
        { label: 'Balada e aproveitar o momento', effects: { morale: 3, fame: 2, physical: -3, discipline: -2 } },
      ],
    },
    {
      title: `Capitulo ${chapter} | ${game.player.name} — ${age} anos | Ano: ${year}`,
      narration: 'Lesao aparece no treino. O corpo avisa. Decisoes agora afetam seu futuro.',
      choices: [
        { label: 'Descanso e fisioterapia intensiva', effects: { physical: 3, morale: -1, discipline: 2, money: -10 } },
        { label: 'Continua treinando normalmente', effects: { confidence: 2, fame: 1, physical: -2, injuries: 1 } },
        { label: 'Pedir emprestimo e treino de elite', effects: { physical: 4, money: -50, discipline: 2, confidence: 1 } },
      ],
    },
  ];

  const selectedScenario = scenarios[chapter % scenarios.length];
  const text = {
    'pt-BR': selectedScenario,
    en: selectedScenario,
  };

  const selected = text[language] || text.en;

  return {
    chapter,
    year,
    age,
    title: selected.title,
    narration: selected.narration,
    sceneKey: `fallback-${chapter}-${age}`,
    source: 'fallback',
    choices: selected.choices.map((item, index) => ({
      id: `fallback-choice-${index + 1}`,
      label: item.label,
      effects: item.effects,
    })),
  };
}

function sanitizeEvent(event, fallback) {
  if (!event || typeof event !== 'object') {
    return fallback;
  }

  const choices = Array.isArray(event.choices)
    ? event.choices.slice(0, 3).map((choice, index) => {
        const base = fallback.choices[index] || fallback.choices[0];
        const effects = choice?.effects || {};

        return {
          id: typeof choice?.id === 'string' ? choice.id : `choice-${index + 1}`,
          label: typeof choice?.label === 'string' ? choice.label : base.label,
          effects: {
            money: clamp(toNumber(effects.money, base.effects.money || 0), -1000, 1500),
            fame: clamp(toNumber(effects.fame, base.effects.fame || 0), -20, 20),
            morale: clamp(toNumber(effects.morale, base.effects.morale || 0), -20, 20),
            discipline: clamp(toNumber(effects.discipline, base.effects.discipline || 0), -20, 20),
            confidence: clamp(toNumber(effects.confidence, base.effects.confidence || 0), -20, 20),
            finishing: clamp(toNumber(effects.finishing, base.effects.finishing || 0), -20, 20),
            dribbling: clamp(toNumber(effects.dribbling, base.effects.dribbling || 0), -20, 20),
            passing: clamp(toNumber(effects.passing, base.effects.passing || 0), -20, 20),
            physical: clamp(toNumber(effects.physical, base.effects.physical || 0), -20, 20),
            groupChemistry: clamp(toNumber(effects.groupChemistry, base.effects.groupChemistry || 0), -20, 20),
          },
        };
      })
    : fallback.choices;

  return {
    chapter: toNumber(event.chapter, fallback.chapter),
    year: toNumber(event.year, fallback.year),
    age: toNumber(event.age, fallback.age),
    title: typeof event.title === 'string' ? event.title : fallback.title,
    narration: typeof event.narration === 'string' ? event.narration : fallback.narration,
    sceneKey: typeof event.sceneKey === 'string' ? event.sceneKey : fallback.sceneKey,
    source: 'gemini',
    choices: choices.length ? choices : fallback.choices,
  };
}

function buildPrompt(game, language) {
  const historyLines = (game.history || [])
    .slice(-10)
    .map((item) => `- cap ${item.chapter}: ${item.title} -> ${item.choice}`)
    .join('\n');

  const bannedSceneKeys = (game.history || []).slice(-12).map((item) => item.sceneKey).filter(Boolean);
  
  const contextClues = [
    game.injuries > 2 ? 'Jogador com historico de lesoes.' : '',
    game.fame > 80 ? 'Jogador eh idolo, lidia com pressao massiva.' : game.fame < 20 ? 'Jogador eh desconhecido, luta por reconhecimento.' : '',
    game.discipline < 40 ? 'Jogador indisciplinado, problematico fora de campo.' : game.discipline > 75 ? 'Jogador exemplar, referencia de profissionalismo.' : '',
    game.groupChemistry < 30 ? 'Isolado no elenco, conflitos internos.' : game.groupChemistry > 80 ? 'Lider do grupo, todos respeitam.' : '',
  ].filter(Boolean).join(' ');

  return `
Voce e roteirista de um simulador de vida de jogador de futebol.
Responda SOMENTE com JSON valido.
Idioma de saida: ${language}.
Contexto do jogador: ${contextClues || 'Fase inicial de carreira.'}

Formato obrigatorio:
{
  "chapter": ${game.chapter},
  "year": ${game.player.year},
  "age": ${game.player.age},
  "sceneKey": "id-unico-da-cena",
  "title": "Capitulo X | Nome — idade anos | Ano: XXXX | subtitulo",
  "narration": "Narrativa imersiva, dramatica, longa e especifica",
  "choices": [
    {"id":"c1","label":"...","effects":{"money":0,"fame":0,"morale":0,"discipline":0,"confidence":0,"finishing":0,"dribbling":0,"passing":0,"physical":0,"groupChemistry":0}},
    {"id":"c2","label":"...","effects":{"money":0,"fame":0,"morale":0,"discipline":0,"confidence":0,"finishing":0,"dribbling":0,"passing":0,"physical":0,"groupChemistry":0}},
    {"id":"c3","label":"...","effects":{"money":0,"fame":0,"morale":0,"discipline":0,"confidence":0,"finishing":0,"dribbling":0,"passing":0,"physical":0,"groupChemistry":0}}
  ]
}

Regras:
- Simulador de vida realista, sem idle.
- Se idade <= 12, foco em escola, varzea, familia, olheiros, escolinha.
- Se idade entre 13 e 18, foco em peneira, base, lesoes, rivalidade, disciplina, festa.
- Se idade >= 19, foco em profissional, transferencia, balada, imprensa, tecnico, empresario.
- Pode haver escolhas moralmente cinzentas (balada, faltar treino, egoismo, confusao), mas sem conteudo explicito sexual.
- Nao repetir enredo recente, evitar sceneKeys: ${bannedSceneKeys.join(', ') || 'nenhum'}
- Narre com nomes de bairro/cidade e contexto futebolistico.
- Reaja aos atributos atuais.
- Exatamente 3 escolhas.
- Nao use markdown.

CONTEXTO DA CARREIRA:
- Nome: ${game.player.name} (${game.player.age} anos, ${game.player.year})
- Posicao: ${game.player.position} | Estilo: ${game.player.style}
- Regiao: ${game.player.region} (${game.player.countryName}) | Time do coracao: ${game.player.favoriteClubName}
- Clube atual: ${game.player.currentClub}
- Atributos: Fama ${game.fame} | Disciplina ${game.discipline} | Finishing ${game.finishing} | Dribble ${game.dribbling} | Passe ${game.passing} | Fisico ${game.physical} | Entrosamento ${game.groupChemistry}

Historico recente (ultimos capitulos):
${historyLines || '- carreira iniciando'}

CRIATIVIDADE OBSESSIVA: Mudar tipo de drama a cada capitulo. Nao usar o mesmo cenario duas vezes. Criar narrativa unica.
`.trim();
}

export async function generateLifeEvent(game, language) {
  const fallback = fallbackEvent(game, language);
  const apiKey =
    process.env.EXPO_PUBLIC_GEMINI_API_KEY ||
    process.env.GEMINI_API_KEY ||
    '';

  if (!apiKey) {
    return fallback;
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 12000);

  try {
    const response = await fetch(`${GEMINI_URL}?key=${apiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: buildPrompt(game, language) }] }],
        generationConfig: {
          temperature: 1,
          topP: 0.95,
          maxOutputTokens: 1200,
          responseMimeType: 'application/json',
        },
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      return fallback;
    }

    const payload = await response.json();
    const candidate = payload?.candidates?.[0]?.content?.parts?.[0]?.text;
    const parsed = extractJson(candidate);

    if (!parsed) {
      return fallback;
    }

    return sanitizeEvent(parsed, fallback);
  } catch (error) {
    return fallback;
  } finally {
    clearTimeout(timeoutId);
  }
}
