const community = 'https://peterhofmuseum.ru/special/natural_communities'
const trees = 'https://sciup.org/spisok-vidov-i-kultivarov-drevesnyh-rastenij-proizrastajushhih-na-territorii-146278237'

export const sheets = {
  'animals-1': [1536, 1024],
  'animals-2': [1312, 1199],
  'plants-1': [1254, 1254],
  'plants-2': [1237, 1272],
} as const

export type Species = {
  id: string
  name: string
  latin: string
  group: 'Растения' | 'Звери' | 'Птицы'
  clue: string
  source: string
  sheet: keyof typeof sheets
  // Each rectangle follows the actual drawing, including tails and ear tips.
  bounds: [left: number, top: number, width: number, height: number]
}

export const species: Species[] = [
  {
    id: 'mallard', name: 'Кряква', latin: 'Anas platyrhynchos', group: 'Птицы',
    clue: 'Присмотрись к уткам на Нижнем пруду. У селезня весной зелёная голова с белым колечком на шее. Когда утка ищет корм на дне, из воды иногда торчит один хвост!',
    source: community, sheet: 'animals-1', bounds: [796, 480, 740, 544],
  },
  {
    id: 'oak', name: 'Дуб черешчатый', latin: 'Quercus robur', group: 'Растения',
    clue: 'Весной 1828 года в Александрии уже сажали дубы. Ищи на дорожке жёлудь в шапочке или лист с плавными округлыми выемками.',
    source: trees, sheet: 'plants-1', bounds: [0, 0, 636, 596],
  },
  {
    id: 'squirrel', name: 'Белка', latin: 'Sciurus vulgaris', group: 'Звери',
    clue: 'Понаблюдай за белкой у старых дубов. Зачем она спускается по стволу вниз головой? Возможно, она собралась спрятать жёлудь в земле.',
    source: community, sheet: 'animals-1', bounds: [0, 0, 742, 475],
  },
  {
    id: 'birch', name: 'Берёза повислая', latin: 'Betula pendula', group: 'Растения',
    clue: 'Посмотри, как тонкие веточки свисают с больших ветвей. Издали они похожи на занавеску. Найди на белой коре тёмные поперечные чёрточки.',
    source: trees, sheet: 'plants-1', bounds: [640, 597, 614, 657],
  },
  {
    id: 'tit', name: 'Большая синица', latin: 'Parus major', group: 'Птицы',
    clue: 'В Александрии эти птицы живут круглый год. Поищи у пруда жёлтую грудку с чёрным «галстуком» и две яркие белые щёчки.',
    source: community, sheet: 'animals-1', bounds: [810, 0, 726, 482],
  },
  {
    id: 'linden', name: 'Липа мелколистная', latin: 'Tilia cordata', group: 'Растения',
    clue: 'У некоторых лип Александрии за плечами полтора века. Поищи лист в форме сердца. Заметишь, что одна его половинка чуть шире другой?',
    source: community, sheet: 'plants-1', bounds: [652, 0, 602, 596],
  },
  {
    id: 'woodpecker', name: 'Большой пёстрый дятел', latin: 'Dendrocopos major', group: 'Птицы',
    clue: 'Слышишь барабанную дробь в дубовой роще? Найди на стволе чёрно-белую птицу с красным пятном под хвостом. Посмотри, как она опирается на хвост.',
    source: community, sheet: 'animals-1', bounds: [0, 475, 695, 549],
  },
  {
    id: 'pine', name: 'Сосна обыкновенная', latin: 'Pinus sylvestris', group: 'Растения',
    clue: 'В южной части Александрии сосны растут рядом с дубами и липами. На упавшей веточке поищи длинные иголки. Сколько их в пучке? У этой сосны по две.',
    source: community, sheet: 'plants-1', bounds: [0, 597, 638, 657],
  },
  {
    id: 'rowan', name: 'Рябина обыкновенная', latin: 'Sorbus aucuparia', group: 'Растения',
    clue: 'Разгляди гроздья красных плодов. На что похож лист рябины? Он словно птичье перо, собранное из маленьких зубчатых листочков.',
    source: trees, sheet: 'plants-2', bounds: [0, 632, 608, 640],
  },
  {
    id: 'chaffinch', name: 'Зяблик', latin: 'Fringilla coelebs', group: 'Птицы',
    clue: 'В кронах лип и клёнов поищи птицу с двумя белыми полосками на каждом крыле. Весной у самца голубовато-серая шапочка и рыжеватая грудка.',
    source: community, sheet: 'animals-2', bounds: [33, 18, 586, 539],
  },
  {
    id: 'maple', name: 'Клён остролистный', latin: 'Acer platanoides', group: 'Растения',
    clue: 'Найди лист с острыми кончиками и сравни его со своей ладонью. Осенью понаблюдай, как парные крылатки крутятся в воздухе.',
    source: trees, sheet: 'plants-2', bounds: [595, 0, 642, 631],
  },
  {
    id: 'mole', name: 'Крот', latin: 'Talpa europaea', group: 'Звери',
    clue: 'Самого крота увидеть трудно. Ищи на траве холмики свежей земли. В старых кротовых ходах иногда прячутся соседи — мыши и полёвки.',
    source: community, sheet: 'animals-2', bounds: [627, 657, 685, 529],
  },
  {
    id: 'spruce', name: 'Ель обыкновенная', latin: 'Picea abies', group: 'Растения',
    clue: 'Посмотри вверх. У ели длинные шишки свисают с ветвей. На опавшей веточке проверь, как растут короткие хвоинки — по одной или парами?',
    source: trees, sheet: 'plants-2', bounds: [0, 0, 594, 631],
  },
  {
    id: 'willow', name: 'Ива белая', latin: 'Salix alba', group: 'Растения',
    clue: 'Ивы высаживали в Александрии ещё в мае 1828 года. Дождись порыва ветра и посмотри, как узкие листья белой ивы блеснут серебристой изнанкой.',
    source: trees, sheet: 'plants-2', bounds: [610, 632, 627, 640],
  },
]
