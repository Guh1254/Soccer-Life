export const POSITIONS = [
  { id: 'ST', label: { 'pt-BR': 'Atacante', en: 'Striker', es: 'Delantero', fr: 'Attaquant', it: 'Attaccante' }, emoji: '🎯' },
  { id: 'RW', label: { 'pt-BR': 'Ponta', en: 'Winger', es: 'Extremo', fr: 'Ailier', it: 'Ala' }, emoji: '⚡' },
  { id: 'AM', label: { 'pt-BR': 'Meia', en: 'Midfielder', es: 'Mediocampista', fr: 'Milieu', it: 'Centrocampista' }, emoji: '🧠' },
  { id: 'DF', label: { 'pt-BR': 'Defensor', en: 'Defender', es: 'Defensa', fr: 'Defenseur', it: 'Difensore' }, emoji: '🛡️' },
  { id: 'GK', label: { 'pt-BR': 'Goleiro', en: 'Goalkeeper', es: 'Portero', fr: 'Gardien', it: 'Portiere' }, emoji: '🧤' },
];

export const STYLES = [
  { id: 'technical', label: { 'pt-BR': 'Tecnico', en: 'Technical', es: 'Tecnico', fr: 'Technique', it: 'Tecnico' }, hint: 'Controle, leitura e passe', color: '#22c55e' },
  { id: 'street', label: { 'pt-BR': 'De rua', en: 'Street', es: 'Callejero', fr: 'Street', it: 'Street' }, hint: 'Improviso e coragem', color: '#f97316' },
  { id: 'power', label: { 'pt-BR': 'Potencia', en: 'Power', es: 'Potencia', fr: 'Puissance', it: 'Potenza' }, hint: 'Fisico e impacto', color: '#ef4444' },
  { id: 'leader', label: { 'pt-BR': 'Lider', en: 'Leader', es: 'Lider', fr: 'Leader', it: 'Leader' }, hint: 'Comando e mentalidade', color: '#38bdf8' },
];

export const BACKGROUNDS = [
  { id: 'humble', label: { 'pt-BR': 'Familia humilde', en: 'Humble family', es: 'Familia humilde', fr: 'Famille modeste', it: 'Famiglia umile' }, hint: 'Pouco recurso, muita fome', color: '#f59e0b' },
  { id: 'rich', label: { 'pt-BR': 'Familia rica', en: 'Rich family', es: 'Familia rica', fr: 'Famille riche', it: 'Famiglia ricca' }, hint: 'Estrutura e pressao social', color: '#a78bfa' },
  { id: 'player_kid', label: { 'pt-BR': 'Filho de jogador', en: 'Player kid', es: 'Hijo de jugador', fr: 'Fils de joueur', it: 'Figlio di giocatore' }, hint: 'Legado, comparacao e cobranca', color: '#22d3ee' },
  { id: 'street', label: { 'pt-BR': 'Cria da rua', en: 'Street kid', es: 'Chico de la calle', fr: 'Gamin de la rue', it: 'Ragazzo di strada' }, hint: 'Talento bruto e ousadia', color: '#fb7185' },
  { id: 'middle', label: { 'pt-BR': 'Classe media', en: 'Middle class', es: 'Clase media', fr: 'Classe moyenne', it: 'Ceto medio' }, hint: 'Equilibrio entre sonho e realidade', color: '#34d399' },
];

export const COUNTRIES = [
  { code: 'BR', name: 'Brasil', regions: ['SP', 'RJ', 'MG', 'RS', 'BA', 'PR'] },
  { code: 'GB', name: 'Inglaterra', regions: ['London', 'Manchester', 'Liverpool', 'Birmingham'] },
  { code: 'ES', name: 'Espanha', regions: ['Madrid', 'Cataluna', 'Andalucia', 'Valencia'] },
  { code: 'IT', name: 'Italia', regions: ['Milan', 'Roma', 'Napoli', 'Turin'] },
  { code: 'FR', name: 'Franca', regions: ['Paris', 'Lyon', 'Marseille'] },
  { code: 'PT', name: 'Portugal', regions: ['Lisboa', 'Porto', 'Braga'] },
  { code: 'AR', name: 'Argentina', regions: ['Buenos Aires', 'Cordoba', 'Rosario'] },
];

const LEAGUES = {
  BR: [
    {
      id: 'br-serie-a',
      name: 'Brasil Serie A',
      clubs: [
        'Corinthians', 'Palmeiras', 'Sao Paulo', 'Santos', 'Flamengo', 'Vasco', 'Fluminense', 'Botafogo',
        'Atletico Mineiro', 'Cruzeiro', 'Gremio', 'Internacional', 'Athletico Paranaense', 'Coritiba',
        'Bahia', 'Vitoria', 'Fortaleza', 'Ceara', 'Sport', 'Juventude'
      ],
    },
    {
      id: 'br-serie-b',
      name: 'Brasil Serie B',
      clubs: [
        'Ponte Preta', 'Guarani', 'Goias', 'Vila Nova', 'Criciuma', 'America Mineiro', 'Novorizontino', 'Avai',
        'Chapecoense', 'Paysandu', 'Remo', 'CRB', 'Ituano', 'Operario', 'Botafogo SP', 'Sampaio Correa',
        'Londrina', 'Brusque', 'Mirassol', 'Nautico'
      ],
    },
  ],
  GB: [
    {
      id: 'eng-premier-league',
      name: 'Premier League',
      clubs: [
        'Arsenal', 'Chelsea', 'Liverpool', 'Manchester City', 'Manchester United', 'Tottenham', 'Newcastle',
        'Aston Villa', 'West Ham', 'Brighton', 'Brentford', 'Wolves', 'Crystal Palace', 'Everton',
        'Fulham', 'Bournemouth', 'Leicester City', 'Leeds United', 'Southampton', 'Nottingham Forest'
      ],
    },
  ],
  ES: [
    {
      id: 'es-la-liga',
      name: 'La Liga',
      clubs: [
        'Real Madrid', 'Barcelona', 'Atletico Madrid', 'Sevilla', 'Valencia', 'Real Sociedad', 'Athletic Club',
        'Real Betis', 'Villarreal', 'Girona', 'Celta de Vigo', 'Getafe', 'Osasuna', 'Las Palmas',
        'Mallorca', 'Alaves', 'Rayo Vallecano', 'Espanyol', 'Cadiz', 'Granada'
      ],
    },
  ],
  IT: [
    {
      id: 'it-serie-a',
      name: 'Serie A',
      clubs: [
        'Inter', 'Milan', 'Juventus', 'Roma', 'Lazio', 'Napoli', 'Atalanta', 'Fiorentina', 'Bologna',
        'Torino', 'Genoa', 'Monza', 'Udinese', 'Empoli', 'Verona', 'Cagliari', 'Parma', 'Como', 'Lecce', 'Sassuolo'
      ],
    },
  ],
  FR: [
    {
      id: 'fr-ligue-1',
      name: 'Ligue 1',
      clubs: [
        'PSG', 'Marseille', 'Lyon', 'Monaco', 'Lille', 'Lens', 'Nice', 'Rennes', 'Nantes', 'Strasbourg',
        'Montpellier', 'Brest', 'Reims', 'Metz', 'Toulouse', 'Le Havre', 'Angers', 'Auxerre'
      ],
    },
  ],
  PT: [
    {
      id: 'pt-liga-portugal',
      name: 'Liga Portugal',
      clubs: [
        'Benfica', 'Porto', 'Sporting', 'Braga', 'Vitoria SC', 'Boavista', 'Famalicao', 'Casa Pia',
        'Estoril', 'Arouca', 'Rio Ave', 'Gil Vicente', 'Moreirense', 'Farense', 'Nacional', 'Santa Clara', 'AVS', 'Estrela Amadora'
      ],
    },
  ],
  AR: [
    {
      id: 'ar-primera',
      name: 'Primera Division',
      clubs: [
        'Boca Juniors', 'River Plate', 'Racing', 'Independiente', 'San Lorenzo', 'Rosario Central', 'Newells',
        'Velez', 'Estudiantes', 'Talleres', 'Huracan', 'Lanus', 'Banfield', 'Argentinos Juniors', 'Defensa y Justicia'
      ],
    },
  ],
};

export function getCountryByCode(code) {
  return COUNTRIES.find((country) => country.code === code) || COUNTRIES[0];
}

export function getLeaguesByCountry(countryCode) {
  return LEAGUES[countryCode] || [];
}

export function getFavoriteClubs(countryCode, leagueId) {
  const leagues = getLeaguesByCountry(countryCode);
  const selectedLeague = leagues.find((league) => league.id === leagueId) || leagues[0];
  return {
    leagues,
    selectedLeague,
    clubs: selectedLeague ? selectedLeague.clubs : [],
  };
}
