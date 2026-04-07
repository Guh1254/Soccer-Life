import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { generateLifeEvent } from '../services/AIService';
import { useLanguage } from './LanguageContext';
import { getCountryByCode } from '../data/worldData';

const STORAGE_KEY = '@soccer-life-save-v3';
const START_YEAR = 2010;
const RETIRE_AGE = 38;
const GameContext = createContext(null);

const initialState = {
  player: null,
  chapter: 1,
  year: START_YEAR,
  money: 0,
  fame: 0,
  morale: 50,
  discipline: 50,
  confidence: 50,
  finishing: 50,
  dribbling: 50,
  passing: 50,
  physical: 50,
  groupChemistry: 50,
  injuries: 0,
  retired: false,
  achievements: [],
  relationships: {
    squad: 50,
    family: 60,
    fans: 40,
  },
  currentEvent: null,
  loadingStory: false,
  loadingSave: true,
  history: [],
  aiSource: 'unknown',
};

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function toNumber(value, fallback = 0) {
  const parsed = Number(value);
  return Number.isNaN(parsed) ? fallback : parsed;
}

function computeCurrentClub(age, favoriteClubName) {
  if (age <= 8) return 'Escolinha local';
  if (age <= 12) return 'Torneios de bairro';
  if (age <= 15) return 'Varzea regional';
  if (age <= 18) return 'Base sub-20';
  if (age <= RETIRE_AGE) return 'Profissional';
  return `Ex-${favoriteClubName} (aposentado)`;
}

function isLegend(state) {
  return state.fame >= 90 && state.finishing >= 85 && state.discipline >= 75;
}

function evaluateAchievements(next) {
  const list = [...next.achievements];

  function ensure(id, label) {
    if (!list.find((item) => item.id === id)) {
      list.push({ id, label });
    }
  }

  if (next.chapter >= 3) ensure('chapter-3', 'Primeiros capitulos de carreira');
  if (next.fame >= 70) ensure('fame-70', 'Idolo regional');
  if (next.finishing >= 85) ensure('finishing-85', 'Finalizador letal');
  if (next.dribbling >= 90) ensure('dribbling-90', 'Rei do drible');
  if (next.injuries >= 3) ensure('injury-survivor', 'Sobreviveu a lesoes em serie');
  if (next.retired) ensure('retired', 'Aposentadoria oficial');
  if (isLegend(next)) ensure('goat-path', 'Rota para o GOAT');

  return list;
}

function applyEffects(prev, effects) {
  return {
    ...prev,
    money: Math.max(0, prev.money + toNumber(effects.money, 0)),
    fame: clamp(prev.fame + toNumber(effects.fame, 0), 0, 100),
    morale: clamp(prev.morale + toNumber(effects.morale, 0), 0, 100),
    discipline: clamp(prev.discipline + toNumber(effects.discipline, 0), 0, 100),
    confidence: clamp(prev.confidence + toNumber(effects.confidence, 0), 0, 100),
    finishing: clamp(prev.finishing + toNumber(effects.finishing, 0), 0, 100),
    dribbling: clamp(prev.dribbling + toNumber(effects.dribbling, 0), 0, 100),
    passing: clamp(prev.passing + toNumber(effects.passing, 0), 0, 100),
    physical: clamp(prev.physical + toNumber(effects.physical, 0), 0, 100),
    groupChemistry: clamp(prev.groupChemistry + toNumber(effects.groupChemistry, 0), 0, 100),
  };
}

function baseStatsByStyle(style) {
  const styles = {
    technical: { finishing: 54, dribbling: 56, passing: 58, discipline: 55, physical: 48, confidence: 52 },
    street: { finishing: 55, dribbling: 60, passing: 48, discipline: 45, physical: 50, confidence: 57 },
    power: { finishing: 58, dribbling: 46, passing: 48, discipline: 54, physical: 60, confidence: 50 },
    leader: { finishing: 50, dribbling: 49, passing: 60, discipline: 60, physical: 52, confidence: 55 },
  };

  return styles[style] || styles.technical;
}

function modifiersByBackground(background) {
  const map = {
    humble: { money: 20, fame: 0, morale: 4, discipline: 3, finishing: 1, dribbling: 1, passing: 1, physical: 3, confidence: 1 },
    rich: { money: 150, fame: 6, morale: 2, discipline: -1, finishing: 1, dribbling: 0, passing: 1, physical: 0, confidence: 2 },
    player_kid: { money: 70, fame: 8, morale: 1, discipline: 0, finishing: 2, dribbling: 2, passing: 1, physical: 0, confidence: 2 },
    street: { money: 25, fame: 2, morale: 2, discipline: -2, finishing: 2, dribbling: 4, passing: -1, physical: 2, confidence: 2 },
    middle: { money: 60, fame: 2, morale: 2, discipline: 1, finishing: 1, dribbling: 1, passing: 1, physical: 1, confidence: 1 },
  };

  return map[background] || map.middle;
}

export function GameProvider({ children }) {
  const { language } = useLanguage();
  const [state, setState] = useState(initialState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let active = true;

    async function hydrate() {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (!raw) {
          if (active) {
            setState((prev) => ({ ...prev, loadingSave: false }));
          }
          return;
        }

        const parsed = JSON.parse(raw);
        if (active) {
          setState((prev) => ({ ...prev, ...parsed, loadingSave: false }));
        }
      } catch (error) {
        if (active) {
          setState((prev) => ({ ...prev, loadingSave: false }));
        }
      } finally {
        if (active) {
          setHydrated(true);
        }
      }
    }

    hydrate();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) {
      return;
    }

    async function persist() {
      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (error) {
        // Silent fallback.
      }
    }

    persist();
  }, [hydrated, state]);

  async function createPlayer(profile) {
    const country = getCountryByCode(profile.countryCode);
    const styleBase = baseStatsByStyle(profile.style);
    const bg = modifiersByBackground(profile.background);

    const age = 6;
    const year = START_YEAR;
    const favoriteClubName = profile.favoriteClubName;

    const player = {
      name: profile.name,
      countryCode: country.code,
      countryName: country.name,
      region: profile.region,
      age,
      year,
      position: profile.position,
      style: profile.style,
      background: profile.background,
      favoriteClubName,
      favoriteLeagueName: profile.favoriteLeagueName,
      currentClub: computeCurrentClub(age, favoriteClubName),
      roleAfterRetirement: null,
    };

    setState({
      ...initialState,
      loadingSave: false,
      player,
      chapter: 1,
      year,
      money: Math.max(0, bg.money),
      fame: clamp(bg.fame, 0, 100),
      morale: clamp(62 + bg.morale, 0, 100),
      discipline: clamp(styleBase.discipline + bg.discipline, 0, 100),
      confidence: clamp(styleBase.confidence + bg.confidence, 0, 100),
      finishing: clamp(styleBase.finishing + bg.finishing, 0, 100),
      dribbling: clamp(styleBase.dribbling + bg.dribbling, 0, 100),
      passing: clamp(styleBase.passing + bg.passing, 0, 100),
      physical: clamp(styleBase.physical + bg.physical, 0, 100),
      groupChemistry: 50,
      injuries: 0,
      retired: false,
      achievements: [],
      relationships: {
        squad: 48,
        family: 65,
        fans: 35,
      },
      history: [],
      currentEvent: null,
      aiSource: 'unknown',
    });
  }

  async function buildNextEvent(base) {
    const event = await generateLifeEvent(base, language);

    return {
      ...event,
      chapter: event.chapter || base.chapter,
      age: event.age || base.player.age,
      year: event.year || base.player.year,
      source: event.source || 'fallback',
    };
  }

  async function startStory() {
    if (!state.player || state.loadingStory) {
      return;
    }

    setState((prev) => ({ ...prev, loadingStory: true }));
    const nextEvent = await buildNextEvent(state);

    setState((prev) => ({
      ...prev,
      currentEvent: nextEvent,
      aiSource: nextEvent.source,
      loadingStory: false,
    }));
  }

  async function chooseOption(choice) {
    if (!state.player || !state.currentEvent || state.loadingStory) {
      return;
    }

    setState((prev) => ({ ...prev, loadingStory: true }));

    const agedPlayer = {
      ...state.player,
      age: state.player.age + 1,
      year: state.player.year + 1,
      currentClub: computeCurrentClub(state.player.age + 1, state.player.favoriteClubName),
    };

    let nextState = {
      ...state,
      player: agedPlayer,
      chapter: state.chapter + 1,
      year: agedPlayer.year,
      retired: agedPlayer.age > RETIRE_AGE,
    };

    nextState = applyEffects(nextState, choice?.effects || {});
    nextState.injuries = nextState.physical < 30 ? nextState.injuries + 1 : nextState.injuries;

    if (nextState.retired && !agedPlayer.roleAfterRetirement) {
      const willCoach = nextState.discipline >= 60 || nextState.passing >= 70;
      nextState.player = {
        ...agedPlayer,
        roleAfterRetirement: willCoach ? 'Treinador' : 'Comentarista',
      };
    }

    nextState.achievements = evaluateAchievements(nextState);

    const nextEvent = await buildNextEvent(nextState);

    setState((prev) => ({
      ...nextState,
      currentEvent: nextEvent,
      aiSource: nextEvent.source,
      history: [
        ...prev.history.slice(-14),
        {
          chapter: prev.chapter,
          sceneKey: prev.currentEvent?.sceneKey || `scene-${prev.chapter}`,
          title: prev.currentEvent?.title || 'Inicio da carreira',
          choice: choice?.label || 'Sem escolha',
        },
      ],
      loadingStory: false,
    }));
  }

  async function resetGame() {
    setState({ ...initialState, loadingSave: false });

    try {
      await AsyncStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      // Silent fallback.
    }
  }

  const value = useMemo(
    () => ({
      state,
      createPlayer,
      startStory,
      chooseOption,
      resetGame,
    }),
    [state, language]
  );

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame() {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within GameProvider.');
  }
  return context;
}
