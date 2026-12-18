export const categories = ['All designs', 'Good vibes', 'Family & love', 'Everyday', 'Celebrations'];

export function readCatalogFilters(hash) {
  const params = new URLSearchParams(hash.slice('#designs?'.length));
  const category = params.get('category');
  return {
    query: params.get('q') ?? '',
    category: categories.includes(category) ? category : categories[0],
    sort: params.get('sort') === 'name' ? 'name' : 'featured',
  };
}

export function catalogHash({ query, category, sort }) {
  const params = new URLSearchParams();
  if (query) params.set('q', query);
  if (category !== categories[0]) params.set('category', category);
  if (sort !== 'featured') params.set('sort', sort);
  const queryString = params.toString();
  return queryString ? `#designs?${queryString}` : '#designs';
}

export const designs = [
  { id: 'good-energy', name: 'Good Energy Club', category: 'Good vibes', color: '#eee4f4', tag: 'Fan favorite', description: 'A little retro. A lot of good energy. Bold flower power for your next favorite tee.' },
  { id: 'sunshine', name: 'A Little Sunshine', category: 'Good vibes', color: '#fff0c5', tag: 'Fresh pick', description: 'Sunny days start here. A warm, feel-good design with a vintage touch.' },
  { id: 'mama', name: 'Mama, Made With Love', category: 'Family & love', color: '#f8e2e9', description: 'For the one who does it all. A playful floral tribute to mama.' },
  { id: 'creative', name: 'Stay Creative', category: 'Everyday', color: '#def0ed', tag: 'Studio pick', description: 'Made for the makers, dreamers, and people who color outside the lines.' },
  { id: 'birthday', name: 'It’s My Birthday', category: 'Celebrations', color: '#f8e3d7', description: 'Big birthday energy. Bring the confetti to a one-of-a-kind celebration.' },
  { id: 'local', name: 'Support Your Local', category: 'Everyday', color: '#dfeaf6', description: 'A statement for the small businesses making big things happen.' },
  { id: 'love', name: 'Love Looks Good', category: 'Family & love', color: '#f4dfda', description: 'Wear your heart out loud with this bold, love-filled print.' },
  { id: 'bloom', name: 'Keep On Blooming', category: 'Good vibes', color: '#e5eddb', description: 'A gentle reminder to grow your own way. Soft florals with a bold message.' },
].map(d => ({ ...d, image: `/designs/${d.id}.svg` }));
