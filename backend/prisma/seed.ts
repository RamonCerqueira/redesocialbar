import { PrismaClient, Role, UserStatus, RestaurantRole, CheckInStatus, PostType, ReactionType, InterestStatus, EventRsvpStatus, CouponStatus, MeetupStatus } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando Seed do Tô no Preto Bar...');

  // Limpar tabelas caso necessário
  await prisma.auditLog.deleteMany();
  await prisma.advertisement.deleteMany();
  await prisma.block.deleteMany();
  await prisma.report.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.message.deleteMany();
  await prisma.conversationParticipant.deleteMany();
  await prisma.conversation.deleteMany();
  await prisma.meetupParticipant.deleteMany();
  await prisma.meetup.deleteMany();
  await prisma.coupon.deleteMany();
  await prisma.promotion.deleteMany();
  await prisma.eventParticipant.deleteMany();
  await prisma.event.deleteMany();
  await prisma.match.deleteMany();
  await prisma.interest.deleteMany();
  await prisma.follow.deleteMany();
  await prisma.reaction.deleteMany();
  await prisma.comment.deleteMany();
  await prisma.postMedia.deleteMany();
  await prisma.post.deleteMany();
  await prisma.checkIn.deleteMany();
  await prisma.restaurantMember.deleteMany();
  await prisma.profile.deleteMany();
  await prisma.restaurant.deleteMany();
  await prisma.user.deleteMany();

  const passwordHash = await bcrypt.hash('PretoBar@2026', 10);

  // 1. Preto Bar (Pituba, Salvador - BA)
  const pretoBar = await prisma.restaurant.create({
    data: {
      name: 'Preto Bar',
      slug: 'pretobar',
      tagline: 'Ponto de encontro da vida noturna soteropolitana desde 2010',
      description:
        'Chopes Amstel e Heineken trincando, drinques autorais do Pretinho, pastéis e petiscos clássicos de boteco em um espaço descolado na Pituba com mesas na calçada, telão para jogos, música boa e sala climatizada exclusiva para aniversários e eventos.',
      address: 'Rua Guillard Muniz, 771',
      neighborhood: 'Pituba',
      city: 'Salvador',
      state: 'BA',
      phone: '(71) 99706-5636',
      instagram: '@pretobar',
      logoUrl: '/LogoPretoBarSemFundo.png',
      coverUrl: '/hero-preto-bar.png',
      rating: 4.8,
      approxLatitude: -13.007,
      approxLongitude: -38.46,
      openingHours: {
        monday: 'Fechado',
        tuesday: '18:00 - 00:00',
        wednesday: '18:00 - 00:00',
        thursday: '14:00 - 01:00',
        friday: '18:00 - 02:00',
        saturday: '18:00 - 02:00',
        sunday: '17:00 - 23:00',
      },
      menuCategories: [
        {
          name: 'Pastéis do Preto & Clássicos de Boteco',
          items: [
            { name: 'Pastéis do Preto (Porção Especial)', price: 'R$ 39,90', description: 'A especialidade da casa com massa sequinha e recheios generosos' },
            { name: 'Croquetes de Fumeiro', price: 'R$ 42,00', description: 'Crocantes por fora, cremosos por dentro com sabor marcante de fumeiro baiano' },
            { name: "L'amour (Queijo Brie Folhado)", price: 'R$ 56,00', description: 'Queijo brie envolto em massa folhada dourada com geleia de pimenta artesanal' },
            { name: 'Boteco (Provolone Empanado)', price: 'R$ 44,00', description: 'Cubos de provolone empanados e dourados na hora, perfeitos para o chopp' },
          ],
        },
        {
          name: 'Petiscos para Compartilhar',
          items: [
            { name: 'Bueno (Filé Mignon ao Gorgonzola)', price: 'R$ 79,00', description: 'Cubos de filé mignon flambados no conhaque com molho gorgonzola e torradas' },
            { name: 'Baiano (Carne do Sol com Fritas)', price: 'R$ 74,00', description: 'Carne do sol acebolada acompanhada de fritas crocantes, vinagrete e farofa' },
            { name: 'Atlântico (Camarão ao Gorgonzola)', price: 'R$ 84,00', description: 'Camarões salteados no creme de gorgonzola servidos bem quentes' },
            { name: 'Munik (Tiras de Frango Crocantes)', price: 'R$ 49,00', description: 'Tiras de frango empanadas com molho especial da casa' },
          ],
        },
        {
          name: 'Chopes & Drinks do Pretinho',
          items: [
            { name: 'Chopp Amstel (300ml / Pint 500ml)', price: 'R$ 9,90', description: 'Tirado na pressão com colarinho cremoso e temperatura trincando' },
            { name: 'Chopp Heineken (300ml / Pint 500ml)', price: 'R$ 12,90', description: 'Puro malte ultra gelado direto da torneira do Preto' },
            { name: 'Drink do Pretinho Autoral', price: 'R$ 34,00', description: 'Coquetel assinatura da casa com frutas frescas, cítricos e toque tropical' },
            { name: 'Caipiroska da Casa', price: 'R$ 29,00', description: 'Preparada com frutas selecionadas (limão, morango, maracujá ou tangerina)' },
          ],
        },
      ],
    },
  });

  console.log(`✅ Restaurante criado: ${pretoBar.name} (${pretoBar.slug})`);

  // 2. Criar Usuários Demonstrativos
  const usersData = [
    {
      email: 'ramon@tonopretobar.com.br',
      name: 'Ramon Valente',
      username: 'ramonvalente',
      role: Role.RESTAURANT_ADMIN,
      bio: 'Frequentador fiel do Preto Bar na Pituba. Apaixonado por chopp gelado, telão de futebol e boas conversas na calçada.',
      city: 'Salvador, BA',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
      interests: ['Tecnologia', 'Chopp Heineken', 'Resenha', 'Pituba'],
      isHere: true,
      checkInCount: 14,
    },
    {
      email: 'carolina.mendes@tonopretobar.com.br',
      name: 'Carolina Mendes',
      username: 'carol_mendes',
      role: Role.USER,
      bio: 'Jornalista cultural, fotógrafa amadora e fã dos Drinks do Pretinho. Sempre nas mesas externas da Guillard Muniz!',
      city: 'Salvador, BA',
      avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80',
      interests: ['Fotografia', 'Cultura Baiana', 'Coquetéis', 'Música'],
      isHere: true,
      checkInCount: 8,
    },
    {
      email: 'lucas.oliveira@tonopretobar.com.br',
      name: 'Lucas Oliveira',
      username: 'lucas_ssa',
      role: Role.USER,
      bio: 'Engenheiro civil e torcedor fanático do Bahia. Ponto certo no Preto Bar nos dias de jogo no telão.',
      city: 'Salvador, BA',
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
      interests: ['Futebol', 'Petiscos', 'Chopp Amstel', 'Amigos'],
      isHere: true,
      checkInCount: 19,
    },
    {
      email: 'marina.castro@tonopretobar.com.br',
      name: 'Marina Castro',
      username: 'marinacastro',
      role: Role.USER,
      bio: 'Designer de produto, viciada no L’amour (brie folhado) e nos pastéis do Preto. Aberta a conhecer pessoas bacanas!',
      city: 'Salvador, BA',
      avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80',
      interests: ['Design', 'Gastronomia', 'Arte', 'Drinks'],
      isHere: true,
      checkInCount: 11,
    },
    {
      email: 'gabriel.costa@tonopretobar.com.br',
      name: 'Gabriel Costa',
      username: 'gabrielcosta',
      role: Role.USER,
      bio: 'Músico e produtor cultural. Se tem resenha animada na calçada do Preto Bar, com certeza estou por perto.',
      city: 'Salvador, BA',
      avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
      interests: ['Música', 'Noite Baiana', 'Chopp', 'Pituba'],
      isHere: true,
      checkInCount: 6,
    },
    {
      email: 'beatriz.silva@tonopretobar.com.br',
      name: 'Beatriz Silva',
      username: 'biassilva',
      role: Role.USER,
      bio: 'Publicitária, adoro o happy hour de quinta e sexta no Preto Bar para descontrair da correria da agência.',
      city: 'Salvador, BA',
      avatarUrl: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80',
      interests: ['Happy Hour', 'Marketing', 'Risadas', 'Caipiroska'],
      isHere: true,
      checkInCount: 5,
    },
    {
      email: 'thiago.almeida@tonopretobar.com.br',
      name: 'Thiago Almeida',
      username: 'thiago_almeida',
      role: Role.USER,
      bio: 'Advogado nas horas vagas e fã incondicional do Bueno (filé ao gorgonzola) nos finais de semana.',
      city: 'Salvador, BA',
      avatarUrl: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=400&q=80',
      interests: ['Gastronomia', 'Vinho', 'Direito', 'Praia'],
      isHere: true,
      checkInCount: 4,
    },
    {
      email: 'juliana.rocha@tonopretobar.com.br',
      name: 'Juliana Rocha',
      username: 'jurocha_ssa',
      role: Role.USER,
      bio: 'Nutricionista que sabe que equilíbrio também é pedir um Pastel do Preto com a galera na sexta à noite!',
      city: 'Salvador, BA',
      avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
      interests: ['Bem-Estar', 'Petiscos', 'Ciclismo', 'Amizade'],
      isHere: true,
      checkInCount: 7,
    },
    {
      email: 'rodrigo.santos@tonopretobar.com.br',
      name: 'Rodrigo Santos',
      username: 'rodrigosantos',
      role: Role.USER,
      bio: 'Entusiasta de coquetelaria. Sempre experimentando um novo Drink do Pretinho ou um clássico com Jack Daniel’s.',
      city: 'Salvador, BA',
      avatarUrl: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=400&q=80',
      interests: ['Coquetelaria', 'Culinária', 'Música'],
      isHere: false,
      checkInCount: 15,
    },
    {
      email: 'amanda.ferreira@tonopretobar.com.br',
      name: 'Amanda Ferreira',
      username: 'amandaferreira',
      role: Role.USER,
      bio: 'Bióloga marinha e apaixonada pela noite de Salvador. Amando o novo Tô no Preto Bar!',
      city: 'Salvador, BA',
      avatarUrl: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=400&q=80',
      interests: ['Mar', 'Natureza', 'Drinks', 'Chopp'],
      isHere: true,
      checkInCount: 9,
    },
    {
      email: 'equipe.cozinha@tonopretobar.com.br',
      name: 'Cozinha Preto Bar',
      username: 'cozinha_pretobar',
      role: Role.RESTAURANT_ADMIN,
      bio: 'Responsável pelos Pastéis do Preto, Croquetes de Fumeiro, Bueno e todos os clássicos da Pituba desde 2010.',
      city: 'Salvador, BA',
      avatarUrl: '/LogoPretoBarSemFundo.png',
      interests: ['Gastronomia', 'Boteco', 'Culinária Baiana'],
      isHere: true,
      checkInCount: 42,
    },
    {
      email: 'bar.pretinho@tonopretobar.com.br',
      name: 'Bar do Pretinho',
      username: 'bar_pretinho',
      role: Role.RESTAURANT_ADMIN,
      bio: 'Torneiras de Chopp Amstel e Heineken trincando + carta autoral de Drinks do Pretinho.',
      city: 'Salvador, BA',
      avatarUrl: '/LogoPretoBarSemFundo.png',
      interests: ['Coquetelaria', 'Chopp Gelado', 'Destilados'],
      isHere: true,
      checkInCount: 38,
    },
    {
      email: 'larissa.nunes@tonopretobar.com.br',
      name: 'Larissa Nunes',
      username: 'larissa_nunes',
      role: Role.USER,
      bio: 'Dermatologista, adoro sentar na calçada do Preto e papear depois de um plantão corrido.',
      city: 'Salvador, BA',
      avatarUrl: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?auto=format&fit=crop&w=400&q=80',
      interests: ['Medicina', 'Vinho', 'Conversas'],
      isHere: true,
      checkInCount: 6,
    },
    {
      email: 'felipe.dias@tonopretobar.com.br',
      name: 'Felipe Dias',
      username: 'felipedias_ba',
      role: Role.USER,
      bio: 'Empreendedor, entusiasta de startups e apreciador de um bom chopp bem tirado na Pituba.',
      city: 'Salvador, BA',
      avatarUrl: 'https://images.unsplash.com/photo-1463453091185-61582044d556?auto=format&fit=crop&w=400&q=80',
      interests: ['Negócios', 'Inovação', 'Happy Hour'],
      isHere: true,
      checkInCount: 13,
    },
    {
      email: 'camila.peixoto@tonopretobar.com.br',
      name: 'Camila Peixoto',
      username: 'camilapeixoto',
      role: Role.USER,
      bio: 'Professora de dança, energia contagiante e fã número 1 da playlist do Preto Bar.',
      city: 'Salvador, BA',
      avatarUrl: 'https://images.unsplash.com/photo-1517365830460-955ce3ccd263?auto=format&fit=crop&w=400&q=80',
      interests: ['Dança', 'Música', 'Alegria', 'Amigos'],
      isHere: true,
      checkInCount: 10,
    },
    {
      email: 'andre.barreto@tonopretobar.com.br',
      name: 'André Barreto',
      username: 'andrebarreto',
      role: Role.USER,
      bio: 'Fotógrafo profissional e produtor de eventos. Registrando os melhores momentos da noite de Salvador.',
      city: 'Salvador, BA',
      avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80',
      interests: ['Fotografia', 'Eventos', 'Arte'],
      isHere: false,
      checkInCount: 8,
    },
    {
      email: 'patricia.leite@tonopretobar.com.br',
      name: 'Patrícia Leite',
      username: 'patyleite',
      role: Role.USER,
      bio: 'Psicóloga e entusiasta da convivência em comunidade. O Preto Bar é meu refúgio na Pituba.',
      city: 'Salvador, BA',
      avatarUrl: 'https://images.unsplash.com/photo-1534751516642-a171ed280d88?auto=format&fit=crop&w=400&q=80',
      interests: ['Psicologia', 'Livros', 'Drinks', 'Resenha'],
      isHere: true,
      checkInCount: 12,
    },
    {
      email: 'victor.hugo@tonopretobar.com.br',
      name: 'Victor Hugo',
      username: 'victorhugo_ssa',
      role: Role.USER,
      bio: 'Dev frontend, fã de design noturno e de chopp trincando de gelado.',
      city: 'Salvador, BA',
      avatarUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80',
      interests: ['Programação', 'Tech', 'Boteco Moderno'],
      isHere: true,
      checkInCount: 7,
    },
    {
      email: 'fernanda.lima@tonopretobar.com.br',
      name: 'Fernanda Lima',
      username: 'ferlimaba',
      role: Role.USER,
      bio: 'Veterinária e apaixonada pela energia boêmia da Guillard Muniz.',
      city: 'Salvador, BA',
      avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
      interests: ['Pets', 'Natureza', 'Petiscos', 'Amigos'],
      isHere: true,
      checkInCount: 11,
    },
    {
      email: 'marcelo.veiga@tonopretobar.com.br',
      name: 'Marcelo Veiga',
      username: 'marceloveiga',
      role: Role.USER,
      bio: 'Apreciador de chopp bem tirado e frequentador da casa desde os primeiros anos na Pituba.',
      city: 'Salvador, BA',
      avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80',
      interests: ['Chopp', 'Lúpulo', 'Futebol'],
      isHere: true,
      checkInCount: 22,
    },
  ];

  const createdUsers: any[] = [];

  for (const u of usersData) {
    const user = await prisma.user.create({
      data: {
        email: u.email,
        passwordHash,
        role: u.role,
        status: UserStatus.ACTIVE,
        profile: {
          create: {
            name: u.name,
            username: u.username,
            bio: u.bio,
            avatarUrl: u.avatarUrl,
            city: u.city,
            interests: u.interests,
            checkInCount: u.checkInCount,
            showInFlirtRadar: true,
            allowFlirtFrom: 'EVERYONE',
            invisibleMode: false,
          },
        },
      },
      include: {
        profile: true,
      },
    });

    createdUsers.push({ ...user, isHere: u.isHere });

    if (u.role === Role.RESTAURANT_ADMIN) {
      await prisma.restaurantMember.create({
        data: {
          restaurantId: pretoBar.id,
          userId: user.id,
          role: u.username === 'cozinha_pretobar' ? RestaurantRole.OWNER : RestaurantRole.MANAGER,
        },
      });
    }

    if (u.isHere) {
      const now = new Date();
      const startedAt = new Date(now.getTime() - Math.floor(Math.random() * 90 + 15) * 60000);
      const expiresAt = new Date(startedAt.getTime() + 4 * 3600000);

      await prisma.checkIn.create({
        data: {
          userId: user.id,
          restaurantId: pretoBar.id,
          status: CheckInStatus.ACTIVE,
          startedAt,
          expiresAt,
          approxDistanceMeters: Math.floor(Math.random() * 25 + 5),
        },
      });
    }
  }

  console.log(`✅ ${createdUsers.length} usuários criados e check-ins atribuídos.`);

  // 3. Criar Relações de Follow
  const ramon = createdUsers.find(u => u.profile.username === 'ramonvalente');
  const carol = createdUsers.find(u => u.profile.username === 'carol_mendes');
  const lucas = createdUsers.find(u => u.profile.username === 'lucas_ssa');
  const marina = createdUsers.find(u => u.profile.username === 'marinacastro');
  const gabriel = createdUsers.find(u => u.profile.username === 'gabrielcosta');

  if (ramon && carol && lucas && marina && gabriel) {
    await prisma.follow.createMany({
      data: [
        { followerId: ramon.id, followingId: carol.id },
        { followerId: carol.id, followingId: ramon.id },
        { followerId: ramon.id, followingId: lucas.id },
        { followerId: marina.id, followingId: ramon.id },
        { followerId: gabriel.id, followingId: carol.id },
      ],
    });
  }

  // 4. Publicações no Feed
  const post1 = await prisma.post.create({
    data: {
      type: PostType.FEED,
      restaurantId: pretoBar.id,
      authorId: ramon.id,
      content: 'Chopp Amstel trincando e Pastéis do Preto na mesa! A sexta-feira na calçada da Guillard Muniz começou do jeito que Salvador merece. Quem mais tá por aqui?',
      likesCount: 18,
      commentsCount: 4,
      media: {
        create: [
          {
            url: '/hero-preto-bar.png',
            type: 'IMAGE',
            sortOrder: 0,
          },
        ],
      },
    },
  });

  const post2 = await prisma.post.create({
    data: {
      type: PostType.FEED,
      restaurantId: pretoBar.id,
      authorId: carol.id,
      content: 'Os Drinks do Pretinho nunca erram! Esse coquetel cítrico com o L’amour (queijo brie folhado com geleia de pimenta) é covardia de tão bom. Parabéns @pretobar!',
      likesCount: 24,
      commentsCount: 6,
      media: {
        create: [
          {
            url: '/happy_hour_banner_clean.png',
            type: 'IMAGE',
            sortOrder: 0,
          },
        ],
      },
    },
  });

  const post3 = await prisma.post.create({
    data: {
      type: PostType.FEED,
      restaurantId: pretoBar.id,
      authorId: lucas.id,
      content: 'Mesa cheia na calçada, telão ligado pro jogo e porção de Bueno (filé mignon ao gorgonzola). Desde 2010 o melhor ponto da Pituba sem discussão!',
      likesCount: 15,
      commentsCount: 2,
      media: {
        create: [
          {
            url: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=80',
            type: 'IMAGE',
            sortOrder: 0,
          },
        ],
      },
    },
  });

  // Comentários e Reações nos Posts
  await prisma.comment.createMany({
    data: [
      { postId: post1.id, authorId: carol.id, content: 'Tô chegando nas mesas externas daqui a 10 minutinhos! Guarda um chopp pra mim!' },
      { postId: post1.id, authorId: lucas.id, content: 'O Croquete de Fumeiro hoje tá espetacular, pede também!' },
      { postId: post2.id, authorId: ramon.id, content: 'O melhor combo da casa de longe! Um brinde 🍻' },
      { postId: post2.id, authorId: marina.id, content: 'Nossa, sou apaixonada por esse brie folhado! Daqui a pouco peço o meu.' },
    ],
  });

  await prisma.reaction.createMany({
    data: [
      { postId: post1.id, userId: carol.id, type: ReactionType.CHEERS },
      { postId: post1.id, userId: lucas.id, type: ReactionType.FIRE },
      { postId: post1.id, userId: marina.id, type: ReactionType.HEART },
      { postId: post2.id, userId: ramon.id, type: ReactionType.CHEERS },
      { postId: post2.id, userId: gabriel.id, type: ReactionType.HEART },
    ],
  });

  // 5. Mural da Paquera (Notas e Interesses)
  await prisma.post.create({
    data: {
      type: PostType.FLIRT,
      flirtContext: 'Mesa 14 • Calçada da Guillard',
      restaurantId: pretoBar.id,
      authorId: ramon.id,
      content: 'Vi alguém de jaqueta jeans e riso fácil nas mesinhas da calçada... Se estiver solteira e a fim de uma conversa boa, o Chopp Heineken no Preto Bar tá pago! 👀🍻',
      likesCount: 12,
      commentsCount: 2,
    },
  });

  await prisma.post.create({
    data: {
      type: PostType.FLIRT,
      flirtContext: 'Balcão de Drinks',
      restaurantId: pretoBar.id,
      authorId: marina.id,
      content: 'Alguém no balcão tomando Drink do Pretinho com cara de quem precisa de uma companhia leve pra papear nessa sexta na Pituba?',
      likesCount: 19,
      commentsCount: 3,
    },
  });

  await prisma.post.create({
    data: {
      type: PostType.FLIRT,
      flirtContext: 'Área do Telão',
      restaurantId: pretoBar.id,
      authorId: gabriel.id,
      content: 'Troquei olhares com uma moça de vestido preto perto do telão agora há pouco. Energia surreal! ✨',
      likesCount: 14,
      commentsCount: 1,
    },
  });

  // 6. Mecânica de Match
  await prisma.interest.createMany({
    data: [
      { fromUserId: ramon.id, toUserId: marina.id, restaurantId: pretoBar.id, status: InterestStatus.MATCHED },
      { fromUserId: marina.id, toUserId: ramon.id, restaurantId: pretoBar.id, status: InterestStatus.MATCHED },
      { fromUserId: lucas.id, toUserId: carol.id, restaurantId: pretoBar.id, status: InterestStatus.PENDING },
    ],
  });

  const conversation = await prisma.conversation.create({
    data: {
      restaurantId: pretoBar.id,
      type: 'MATCH',
      participants: {
        create: [{ userId: ramon.id }, { userId: marina.id }],
      },
    },
  });

  await prisma.match.create({
    data: {
      user1Id: ramon.id,
      user2Id: marina.id,
      restaurantId: pretoBar.id,
      conversationId: conversation.id,
    },
  });

  await prisma.message.createMany({
    data: [
      { conversationId: conversation.id, senderId: marina.id, content: 'Oi Ramon! Vi sua nota no Mural da Paquera do Preto Bar, achei super fofa haha' },
      { conversationId: conversation.id, senderId: ramon.id, content: 'Oi Marina! Que bom que você viu! Vi que você tá aqui agora, tá na calçada ou na área interna?' },
      { conversationId: conversation.id, senderId: marina.id, content: 'Tô pertinho do balcão! Vamos dividir um Pastel do Preto e um chopp?' },
    ],
  });

  // 7. Eventos Oficiais do Preto Bar
  const event1 = await prisma.event.create({
    data: {
      title: 'Happy Hour do Preto & Chopp Gelado',
      category: 'HAPPY HOUR',
      description: 'O esquenta mais disputado da Pituba: Chopp Amstel e Heineken trincando, mesinhas na calçada, petiscos clássicos e trilha sonora de resenha até 02h.',
      date: new Date(Date.now() + 86400000 * 2),
      startTime: '18:00',
      coverImageUrl: '/happy_hour_banner_clean.png',
      restaurantId: pretoBar.id,
    },
  });

  const event2 = await prisma.event.create({
    data: {
      title: 'Noite de Telão & Resenha na Guillard',
      category: 'TELÃO & MÚSICA',
      description: 'Transmissão dos grandes jogos no telão do Preto Bar com porções para compartilhar, Drinks do Pretinho e clima de baladinha na Pituba.',
      date: new Date(Date.now() + 86400000 * 5),
      startTime: '19:00',
      coverImageUrl: '/hero-preto-bar.png',
      restaurantId: pretoBar.id,
    },
  });

  await prisma.eventParticipant.createMany({
    data: [
      { eventId: event1.id, userId: ramon.id, status: EventRsvpStatus.GOING },
      { eventId: event1.id, userId: carol.id, status: EventRsvpStatus.GOING },
      { eventId: event1.id, userId: lucas.id, status: EventRsvpStatus.GOING },
      { eventId: event2.id, userId: gabriel.id, status: EventRsvpStatus.GOING },
      { eventId: event2.id, userId: marina.id, status: EventRsvpStatus.INTERESTED },
    ],
  });

  // 8. Promoções e Cupons
  const promo1 = await prisma.promotion.create({
    data: {
      title: 'Happy Hour Chopp Amstel Especial',
      discountText: 'Chopp Amstel com preço especial de Happy Hour',
      description: 'Exclusivo para frequentadores com check-in ativo no Tô no Preto Bar no início da noite de terça a sexta.',
      validUntil: new Date(Date.now() + 86400000 * 30),
      terms: 'Válido para consumo no local na unidade Pituba. Limite de 1 resgate por cliente por dia.',
      totalCoupons: 100,
      redeemedCount: 14,
      badge: 'MAIS POPULAR',
      restaurantId: pretoBar.id,
    },
  });

  await prisma.promotion.create({
    data: {
      title: 'Combo Pastéis do Preto + Chopp',
      discountText: 'Desconto especial no clássico da casa',
      description: 'Apresente o cupom ao garçom ao pedir a porção de Pastéis do Preto acompanhada de Chopp Heineken ou Amstel.',
      validUntil: new Date(Date.now() + 86400000 * 15),
      terms: 'Não cumulativo com outras promoções. Válido para consumo no bar.',
      totalCoupons: 50,
      redeemedCount: 8,
      badge: 'CLÁSSICO DO PRETO',
      restaurantId: pretoBar.id,
    },
  });

  await prisma.coupon.create({
    data: {
      code: 'PRETOBAR-CHOPP-8821',
      promotionId: promo1.id,
      userId: ramon.id,
      status: CouponStatus.CLAIMED,
    },
  });

  // 9. Encontros Comunitários (Meetups da Galera)
  const meetup1 = await prisma.meetup.create({
    data: {
      title: '🍻 Mesa Aberta na Calçada da Pituba',
      description: 'Vou chegar às 19h30 nas mesas externas do Preto Bar para tomar um chopp Heineken, pedir um Bueno e colocar a resenha em dia. Quem quiser colar é super bem-vindo!',
      scheduledFor: new Date(Date.now() + 3600000 * 3),
      status: MeetupStatus.SCHEDULED,
      creatorId: ramon.id,
      restaurantId: pretoBar.id,
    },
  });

  await prisma.meetupParticipant.createMany({
    data: [
      { meetupId: meetup1.id, userId: ramon.id },
      { meetupId: meetup1.id, userId: carol.id },
      { meetupId: meetup1.id, userId: lucas.id },
      { meetupId: meetup1.id, userId: marina.id },
    ],
  });

  // 10. Publicidade / Destaque Interno (Sala de Eventos)
  await prisma.advertisement.create({
    data: {
      title: 'Comemore seu Aniversário na Sala Climatizada do Preto',
      description: 'Espaço exclusivo para até 35 pessoas com TV, atendimento personalizado e comanda individual na Pituba. Reserve pelo @pretobar.',
      imageUrl: '/hero-preto-bar.png',
      targetUrl: 'https://www.instagram.com/pretobar/',
      sponsorName: 'Preto Bar Eventos',
      restaurantId: pretoBar.id,
      impressions: 420,
      clicks: 34,
    },
  });

  // 11. Notificações para o Ramon
  await prisma.notification.createMany({
    data: [
      {
        userId: ramon.id,
        type: 'MATCH',
        title: '✨ Deu Match no Preto Bar!',
        body: 'Você e Marina Castro demonstraram interesse mútuo. Aproveitem a noite!',
        link: `/paquera`,
      },
      {
        userId: ramon.id,
        type: 'COMMENT',
        title: 'Novo comentário na sua foto',
        body: 'Carolina Mendes comentou: "Tô chegando nas mesas externas daqui a 10 minutinhos!"',
        link: '/',
      },
      {
        userId: ramon.id,
        type: 'COUPON',
        title: 'Cupom de Chopp ativado',
        body: 'Seu cupom PRETOBAR-CHOPP-8821 está pronto para resgate no bar.',
        link: '/promocoes',
      },
    ],
  });

  console.log('🎉 Seed concluído com sucesso!');
  console.log('--------------------------------------------------');
  console.log(`Restaurante: ${pretoBar.name} (slug: ${pretoBar.slug})`);
  console.log(`Credenciais de Teste Admin: ramon@tonopretobar.com.br / PretoBar@2026`);
  console.log(`Credenciais de Teste Usuário: carolina.mendes@tonopretobar.com.br / PretoBar@2026`);
  console.log('--------------------------------------------------');
}

main()
  .catch((e) => {
    console.error('❌ Erro no seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
