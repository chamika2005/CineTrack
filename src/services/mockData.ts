import { Movie } from '../types/movie';

export const MOCK_MOVIES: Movie[] = [
  {
    id: 1,
    title: 'Inception',
    overview: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O., but his tragic past may doom the project.',
    posterPath: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600&auto=format&fit=crop&q=80',
    backdropPath: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=1200&auto=format&fit=crop&q=80',
    releaseDate: '2010-07-16',
    voteAverage: 8.8,
    voteCount: 34567,
    runtime: 148,
    genres: ['Action', 'Sci-Fi', 'Adventure'],
    tagline: 'Your mind is the scene of the crime.',
    cast: [
      { name: 'Leonardo DiCaprio', character: 'Cobb', profilePath: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80' },
      { name: 'Joseph Gordon-Levitt', character: 'Arthur', profilePath: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80' },
      { name: 'Elliot Page', character: 'Ariadne', profilePath: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=80' },
      { name: 'Tom Hardy', character: 'Eames', profilePath: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80' }
    ]
  },
  {
    id: 2,
    title: 'Interstellar',
    overview: 'The adventures of a group of explorers who make use of a newly discovered wormhole to surpass the limitations on human space travel and conquer the vast distances involved in an interstellar voyage.',
    posterPath: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&auto=format&fit=crop&q=80',
    backdropPath: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=1200&auto=format&fit=crop&q=80',
    releaseDate: '2014-11-07',
    voteAverage: 8.6,
    voteCount: 29876,
    runtime: 169,
    genres: ['Sci-Fi', 'Drama', 'Adventure'],
    tagline: 'Mankind was born on Earth. It was never meant to die here.',
    cast: [
      { name: 'Matthew McConaughey', character: 'Cooper', profilePath: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80' },
      { name: 'Anne Hathaway', character: 'Brand', profilePath: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80' },
      { name: 'Jessica Chastain', character: 'Murph', profilePath: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80' },
      { name: 'Michael Caine', character: 'Professor Brand', profilePath: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80' }
    ]
  },
  {
    id: 3,
    title: 'The Dark Knight',
    overview: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
    posterPath: 'https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?w=600&auto=format&fit=crop&q=80',
    backdropPath: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1200&auto=format&fit=crop&q=80',
    releaseDate: '2008-07-18',
    voteAverage: 9.0,
    voteCount: 42109,
    runtime: 152,
    genres: ['Action', 'Crime', 'Drama'],
    tagline: 'Why So Serious?',
    cast: [
      { name: 'Christian Bale', character: 'Bruce Wayne / Batman', profilePath: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80' },
      { name: 'Heath Ledger', character: 'Joker', profilePath: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80' },
      { name: 'Gary Oldman', character: 'Jim Gordon', profilePath: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80' },
      { name: 'Aaron Eckhart', character: 'Harvey Dent', profilePath: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80' }
    ]
  },
  {
    id: 4,
    title: 'Dune: Part Two',
    overview: 'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family. Facing a choice between the love of his life and the fate of the universe, he endeavors to prevent a terrible future only he can foresee.',
    posterPath: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=600&auto=format&fit=crop&q=80',
    backdropPath: 'https://images.unsplash.com/photo-1547483238-2cbf88bd2422?w=1200&auto=format&fit=crop&q=80',
    releaseDate: '2024-03-01',
    voteAverage: 8.7,
    voteCount: 4560,
    runtime: 166,
    genres: ['Sci-Fi', 'Adventure'],
    tagline: 'Long live the fighters.',
    cast: [
      { name: 'Timothée Chalamet', character: 'Paul Atreides', profilePath: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80' },
      { name: 'Zendaya', character: 'Chani', profilePath: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80' },
      { name: 'Rebecca Ferguson', character: 'Lady Jessica', profilePath: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80' },
      { name: 'Austin Butler', character: 'Feyd-Rautha Harkonnen', profilePath: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80' }
    ]
  },
  {
    id: 5,
    title: 'Spider-Man: Into the Spider-Verse',
    overview: 'Teen Miles Morales becomes the Spider-Man of his universe, and must join with five spider-powered individuals from other dimensions to stop a threat for all realities.',
    posterPath: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?w=600&auto=format&fit=crop&q=80',
    backdropPath: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=1200&auto=format&fit=crop&q=80',
    releaseDate: '2018-12-14',
    voteAverage: 8.4,
    voteCount: 15432,
    runtime: 117,
    genres: ['Animation', 'Action', 'Adventure', 'Sci-Fi'],
    tagline: 'More than one wears the mask.',
    cast: [
      { name: 'Shameik Moore', character: 'Miles Morales / Spider-Man (voice)', profilePath: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80' },
      { name: 'Jake Johnson', character: 'Peter B. Parker / Spider-Man (voice)', profilePath: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80' },
      { name: 'Hailee Steinfeld', character: 'Gwen Stacy / Spider-Woman (voice)', profilePath: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80' },
      { name: 'Mahershala Ali', character: 'Uncle Aaron / Prowler (voice)', profilePath: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80' }
    ]
  },
  {
    id: 6,
    title: 'Everything Everywhere All at Once',
    overview: 'An aging Chinese immigrant is swept up in an insane adventure, where she alone can save the world by exploring other universes connecting with the lives she could have led.',
    posterPath: 'https://images.unsplash.com/photo-1533928298208-27ff66555d8d?w=600&auto=format&fit=crop&q=80',
    backdropPath: 'https://images.unsplash.com/photo-1500485035595-cbe6f645feb1?w=1200&auto=format&fit=crop&q=80',
    releaseDate: '2022-03-24',
    voteAverage: 8.0,
    voteCount: 7890,
    runtime: 139,
    genres: ['Action', 'Comedy', 'Sci-Fi'],
    tagline: 'The universe is so much bigger than you realize.',
    cast: [
      { name: 'Michelle Yeoh', character: 'Evelyn Wang', profilePath: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80' },
      { name: 'Ke Huy Quan', character: 'Waymond Wang', profilePath: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80' },
      { name: 'Stephanie Hsu', character: 'Joy Wang', profilePath: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80' },
      { name: 'Jamie Lee Curtis', character: 'Deirdre Beaubeirdre', profilePath: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=80' }
    ]
  }
];
