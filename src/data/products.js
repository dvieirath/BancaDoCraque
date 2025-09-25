export const mockProducts = [
  {
    id: 1,
    name: 'Camisa Santos 2012 (Neymar)',
    description: 'Camisa histórica do Santos da temporada 2012, usada pelo ídolo Neymar. Edição de colecionador.',
    price: 499.99,
    originalPrice: 549.99,
    image: require('../assets/Santos/santos-neymar-frente.jpeg'), 
    images: [
      require('../assets/Santos/santos-neymar-frente.jpeg'),
      require('../assets/Santos/NeymarAzulTraz.jpeg'),
      require('../assets/Santos/NeymarAzul.jpg'),
    ],
    team: 'Santos',
    league: 'Brasileirão',
    category: 'Mens',
    sizes: ['P', 'M', 'G'],
    colors: ['Azul'],
    stock: 25,
    isNew: true,
    isFeatured: false,
    rating: 5.0,
    reviews: 210,
  },
  {
    id: 2,
    name: 'Camisa Barcelona 2015',
    description: 'Reviva a temporada mágica do triplete de 2015. Camisa oficial do Barcelona, usada por Neymar Jr. durante a conquista da Champions League. Uma peça essencial para colecionadores e fãs do trio MSN.',
    price: 599.99,
    originalPrice: 649.99,
    image: require('../assets/Barcelona/NeymarBarcelona2.jpeg'), 
    images: [
      require('../assets/Barcelona/NeymarBarcelona2.jpeg'),
      require('../assets/Barcelona/NeymarBarcelonaTraz.jpeg'),
      require('../assets/Barcelona/NeymarBarcelona.jpg'),
    ],
    teamId: 'barcelona',
    leagueId: 'laliga',
    categoryId: 'mens',
    sizes: ['P', 'M', 'G', 'GG'],
    colors: ['Azul', 'Grená'],
    stock: 15,
    isNew: false,
    isFeatured: false,
    rating: 5.0,
    reviews: 255,
  },
  {
    id: 3,
    name: 'Camisa PSG 2017/18 (Neymar Jr.)',
    description: 'A camisa da transferência mais cara da história do futebol. Reviva a chegada de Neymar Jr. ao Paris Saint-Germain na temporada 2017/18. Um item histórico que marcou uma nova era para o clube.',
    price: 549.99,
    originalPrice: 599.99,
    image: require('../assets/PSG/NeymarPSG1.jpg'),
    images: [
      require('../assets/PSG/NeymarPSG1.jpg'),
      require('../assets/PSG/NeymarPSGTraz.png'),
      require('../assets/PSG/NeymarPSG.jpg'),
    ],
    teamId: 'psg',
    leagueId: 'ligue1',
    categoryId: 'mens',
    sizes: ['P', 'M', 'G', 'GG'],
    colors: ['Azul Marinho', 'Vermelho'],
    stock: 20,
    isNew: false,
    isFeatured: true,
    rating: 4.9,
    reviews: 310,
  },
  {
    id: 4,
    name: 'Camisa Vasco da Gama Edição Orgulho LGBT',
    description: 'Celebre a diversidade e o respeito com a camisa especial do Vasco da Gama em homenagem ao movimento LGBT. Um símbolo de inclusão no futebol e apoio à comunidade.',
    price: 289.99,
    originalPrice: 319.99,
    image: require('../assets/Vasco/VascoLGBTFrente.png'), 
    images: [
      require('../assets/Vasco/VascoLGBTFrente.png'),
      require('../assets/Vasco/VascoLGBTTraz.png'),
      require('../assets/Vasco/VascoLGBTFoto.jpg'),
    ],
    teamId: 'vasco',
    leagueId: 'brasileirao',
    categoryId: 'mens',
    sizes: ['P', 'M', 'G', 'GG'],
    colors: ['Preto', 'Branco', 'Arco-Íris'],
    stock: 40,
    isNew: true,
    isFeatured: false,
    rating: 4.9,
    reviews: 78,
  },
  {
    id: 5,
    name: 'Camisa Brasil 2002 (Pentacampeonato)',
    description: 'A armadura do Pentacampeonato. Vista a lendária camisa usada pela Seleção Brasileira na conquista da Copa do Mundo de 2002. O manto de Ronaldo Fenômeno, Rivaldo e Ronaldinho, um símbolo de glória e futebol arte.',
    price: 699.99,
    originalPrice: 749.99,
    image: require('../assets/SeleçãoBrasileira2002/CamisaBrasilFrente.png'), 
    images: [
      require('../assets/SeleçãoBrasileira2002/CamisaBrasilFrente.png'),
      require('../assets/SeleçãoBrasileira2002/CamisaBrasilTraz.jpg'),
      require('../assets/SeleçãoBrasileira2002/BrasilRonaldo.jpg'),
    ],
    teamId: 'brasil',
    leagueId: 'selecoes',
    categoryId: 'mens',
    sizes: ['P', 'M', 'G', 'GG'],
    colors: ['Amarelo', 'Verde'],
    stock: 10,
    isNew: false,
    isFeatured: false,
    rating: 5.0,
    reviews: 555,
  },
  {
    id: 6,
    name: 'Camisa Real Madrid 2017/18 (Preta)',
    description: 'O manto da 13ª Champions League. Vista a elegante camisa preta usada pelo Real Madrid na histórica temporada 2017/18, a última de Cristiano Ronaldo no clube. Um design icônico que representa uma era de domínio europeu.',
    price: 589.99,
    originalPrice: 639.99,
    image: require('../assets/RealMadrid/RealMadridFrente.jpg'), 
    images: [
      require('../assets/RealMadrid/RealMadridFrente.jpg'),
      require('../assets/RealMadrid/RealMadridTraz.jpeg'),
      require('../assets/RealMadrid/CristianoRonaldo.png'),
    ],
    teamId: 'real-madrid',
    leagueId: 'laliga',
    categoryId: 'mens',
    sizes: ['P', 'M', 'G', 'GG'],
    colors: ['Preto', 'Turquesa'],
    stock: 18,
    isNew: false,
    isFeatured: false,
    rating: 4.9,
    reviews: 420,
  },
  {
    id: 7,
    name: 'Camisa Fluminense III 2023 (Homenagem a Cartola)',
    description: 'Poesia em forma de manto. A camisa do Fluminense que homenageia o mestre do samba e torcedor ilustre, Cartola. As cores verde e rosa da Mangueira se unem ao tricolor em uma peça que celebra a união de duas paixões nacionais: o futebol e o samba.',
    price: 349.99,
    originalPrice: 399.99,
    image: require('../assets/Fluminense/CamisaFluminenseFrente.png'), 
    images: [
      require('../assets/Fluminense/CamisaFluminenseFrente.png'),
      require('../assets/Fluminense/CamisaFluminenseTraz.jpeg'),
      require('../assets/Fluminense/CartolaFluminense.jpg'),
    ],
    teamId: 'fluminense',
    leagueId: 'brasileirao',
    categoryId: 'mens',
    sizes: ['P', 'M', 'G', 'GG', 'XG'],
    colors: ['Verde', 'Rosa'],
    stock: 50,
    isNew: true,
    isFeatured: false,
    rating: 4.9,
    reviews: 150,
  },

  {
    id: 8,
    name: 'Camisa Flamengo 2019 (Libertadores / Brasileirão)',
    description: 'O Manto do Ano Mágico. Vista a camisa que testemunhou a conquista da Libertadores e do Brasileirão em 2019. O uniforme de Gabigol, Bruno Henrique e Arrascaeta, que marcou uma das temporadas mais vitoriosas e inesquecíveis da história do Flamengo.',
    price: 649.99,
    originalPrice: 699.99,
    image: require('../assets/Flamengo/FlamengoFrente.jpg'), 
    images: [
      require('../assets/Flamengo/FlamengoFrente.jpg'),
      require('../assets/Flamengo/FlamengoTraz.jpeg'),
      require('../assets/Flamengo/GabigolFlamengo.jpeg'),
    ],
    teamId: 'flamengo',       leagueId: 'brasileirao',    categoryId: 'mens',
    sizes: ['P', 'M', 'G', 'GG', 'XG'],
    colors: ['Vermelho', 'Preto'],
    stock: 12,    isNew: false,
    isFeatured: false,
    rating: 5.0,
    reviews: 612,
  },
  {
    id: 9,
    description: 'O manto da conquista que pintou o mundo de tricolor. Vista a histórica camisa do São Paulo do Tricampeonato Mundial de 2005. O uniforme imortalizado por Rogério Ceni, Lugano e Mineiro na inesquecível vitória sobre o Liverpool.',
    price: 359.99,
    originalPrice: 599.99,
    image: require('../assets/SaoPaulo/SPFrente.png'), 
    images: [
      require('../assets/SaoPaulo/SPFrente.png'),
      require('../assets/SaoPaulo/SPCosta.png'),
      require('../assets/SaoPaulo/SPJogador.png'),
    ],
    teamId: 'sao-paulo',      leagueId: 'brasileirao',     categoryId: 'mens',
    sizes: ['P', 'M', 'G', 'GG'],
    colors: ['Branco', 'Vermelho', 'Preto'],
    stock: 8,    isNew: true,
    isFeatured: false,
    rating: 5.0,
    reviews: 720,
  },
  {
    id: 10,
    name: 'Camisa Palmeiras 2021 (Bicampeão Libertadores)',
    description: 'O manto da Glória Eterna pela segunda vez consecutiva. Vista a camisa usada pelo Palmeiras na conquista do Bicampeonato da Libertadores em 2021. O uniforme imortalizado por Weverton, Veiga e Dudu, símbolo de uma era de vitórias e obsessão.',
    price: 629.99,
    originalPrice: 679.99,
    image: require('../assets/Palmeiras/PalmeirasFrente.jpg'), 
    images: [
      require('../assets/Palmeiras/PalmeirasFrente.jpg'),
      require('../assets/Palmeiras/PalmeirasTraz.jpg'),
      require('../assets/Palmeiras/DuduPalmeiras.jpg'),
    ],
    teamId: 'palmeiras',      leagueId: 'brasileirao',     categoryId: 'mens',
    sizes: ['P', 'M', 'G', 'GG', 'XG'],
    colors: ['Verde', 'Branco'],
    stock: 15,    isNew: false,
    isFeatured: false,
    rating: 5.0,
    reviews: 590,
  },
 
];

export const categories = [
  { id: 'all', name: 'Todos', icon: 'grid' },
  { id: 'mens', name: 'Masculino', icon: 'user' },
  { id: 'womens', name: 'Feminino', icon: 'user-female' },
  { id: 'kids', name: 'Infantil', icon: 'child' },
  { id: 'trending', name: 'Em Alta', icon: 'trending-up' },
  { id: 'new', name: 'Novidades', icon: 'star' },
];

export const leagues = [
  { id: 'selecoes', name: 'Seleções Nacionais' },
  { id: 'ligue1', name: 'Ligue 1' },
  { id: 'brasileirao', name: 'Brasileirão' },
  { id: 'premier', name: 'Premier League' },
  { id: 'laliga', name: 'La Liga' },
  { id: 'seriea', name: 'Serie A' },
  { id: 'bundesliga', name: 'Bundesliga' },
  { id: 'champions', name: 'Champions League' },
];

export const teams = [
  { id: 'palmeiras', name: 'Palmeiras', league: 'brasileirao' },
  { id: 'sao-paulo', name: 'São Paulo', league: 'brasileirao' },
  { id: 'fluminense', name: 'Fluminense', league: 'brasileirao' },
  { id: 'brasil', name: 'Seleção Brasileira', league: 'selecoes' },
  { id: 'psg', name: 'Paris Saint-Germain', league: 'ligue1' },
  { id: 'santos', name: 'Santos', league: 'brasileirao' },
  { id: 'vasco', name: 'Vasco da Gama', league: 'brasileirao' },
  { id: 'flamengo', name: 'Flamengo', league: 'brasileirao' },
  { id: 'real-madrid', name: 'Real Madrid', league: 'laliga' },
  { id: 'barcelona', name: 'Barcelona', league: 'laliga' },
  { id: 'manchester-united', name: 'Manchester United', league: 'premier' },
  { id: 'liverpool', name: 'Liverpool', league: 'premier' },
  { id: 'juventus', name: 'Juventus', league: 'seriea' },
  { id: 'milan', name: 'AC Milan', league: 'seriea' },
];

export const filterProducts = (products, filters) => {
  return products.filter(product => {
    if (filters.category && filters.category !== 'all' && product.category !== filters.category) {
      return false;
    }

    if (filters.team && product.team !== filters.team) {
      return false;
    }

    if (filters.league && product.league !== filters.league) {
      return false;
    }

    if (filters.minPrice && product.price < filters.minPrice) {
      return false;
    }
    if (filters.maxPrice && product.price > filters.maxPrice) {
      return false;
    }

    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      const productName = product.name.toLowerCase();
      const teamName = product.team.toLowerCase();
      if (!productName.includes(searchTerm) && !teamName.includes(searchTerm)) {
        return false;
      }
    }

    return true;
  });
};

export const sortProducts = (products, sortBy) => {
  const sortedProducts = [...products];
  
  switch (sortBy) {
    case 'price-low':
      return sortedProducts.sort((a, b) => a.price - b.price);
    case 'price-high':
      return sortedProducts.sort((a, b) => b.price - a.price);
    case 'name':
      return sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
    case 'rating':
      return sortedProducts.sort((a, b) => b.rating - a.rating);
    case 'newest':
      return sortedProducts.sort((a, b) => b.isNew - a.isNew);
    default:
      return sortedProducts;
  }
};
