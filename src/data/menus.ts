export type MealTime = '아침' | '점심' | '저녁' | '야식';
export type MealTimeFilter = '전체' | MealTime;
export type CuisineType =
  | '한식'
  | '중식'
  | '일식'
  | '양식'
  | '분식'
  | '아시안'
  | '치킨';
export type SoupPreference = '상관없음' | '국물 있음' | '국물 없음';
export type MoodPreference = '상관없음' | '든든한' | '가벼운' | '매콤한' | '담백한';
export type AvoidIngredient = '갑각류' | '견과류' | '고수' | '매운맛';
export type MapApp = '네이버 지도' | '카카오맵';

export interface MenuItem {
  id: string;
  name: string;
  cuisine: CuisineType;
  soup: Exclude<SoupPreference, '상관없음'>;
  mealTimes: MealTime[];
  meta: string;
  image: string;
  avoid: AvoidIngredient[];
  reason: string;
  recentWithin3DaysDefault?: boolean;
}

export interface MealRecord {
  id: string;
  name: string;
  cuisine: CuisineType;
  image: string;
  dateLabel: string;
  mealTime?: MealTime;
  saved: boolean;
  logged: boolean;
  recentWithin3Days?: boolean;
}

export interface AppSettings {
  defaultMeal: MealTime;
  excludeRecent: boolean;
  avoidIngredients: string[];
  defaultMapApp: MapApp;
}

export interface FilterState {
  cuisines: CuisineType[];
  soup: SoupPreference;
  mood: MoodPreference;
  mealTime: MealTime;
}

export const MEAL_TIMES: MealTime[] = ['점심', '저녁', '야식', '아침'];
export const SETTINGS_MEAL_TIMES: MealTime[] = ['아침', '점심', '저녁', '야식'];
export const MEAL_TIME_FILTER_OPTIONS: MealTimeFilter[] = ['전체', '아침', '점심', '저녁', '야식'];
export const CUISINE_OPTIONS: CuisineType[] = [
  '한식',
  '중식',
  '일식',
  '양식',
  '분식',
  '아시안',
  '치킨',
];
export const SOUP_OPTIONS: SoupPreference[] = ['상관없음', '국물 있음', '국물 없음'];
export const MOOD_OPTIONS: MoodPreference[] = [
  '상관없음',
  '든든한',
  '가벼운',
  '매콤한',
  '담백한',
];
export const AVOID_OPTIONS: AvoidIngredient[] = ['갑각류', '견과류', '고수', '매운맛'];
export const MAP_APP_OPTIONS: MapApp[] = ['네이버 지도', '카카오맵'];

export const HERO_TABLE_IMAGE =
  '/src/assets/images/hero_hankki_table_1796625944119.jpg';

export const MENUS: MenuItem[] = [
  // 한식 (19)
  {
    id: 'kimchi_jjigae',
    name: '김치찌개',
    cuisine: '한식',
    soup: '국물 있음',
    mealTimes: ['아침', '점심', '저녁'],
    meta: '한식 · 밥 · 국물 있음',
    image: '/src/assets/images/food_kimchi_jjigae_1796625945716.jpg',
    avoid: ['매운맛'],
    reason: '익숙하고 실패 없는 한식 국물 메뉴로 점심·저녁 모두 부담 없이 즐길 수 있습니다.',
  },
  {
    id: 'doenjang_jjigae',
    name: '된장찌개',
    cuisine: '한식',
    soup: '국물 있음',
    mealTimes: ['아침', '점심', '저녁'],
    meta: '한식 · 밥 · 국물 있음',
    image: '/src/assets/images/food_doenjang_jjigae_1796627147441.jpg',
    avoid: [],
    reason: '구수한 된장 육수에 두부와 애호박이 어우러져 속 편한 한 끼로 제격입니다.',
  },
  {
    id: 'bibimbap',
    name: '비빔밥',
    cuisine: '한식',
    soup: '국물 없음',
    mealTimes: ['아침', '점심', '저녁'],
    meta: '한식 · 밥 · 국물 없음',
    image: '/src/assets/images/food_bibimbap_1796625946987.jpg',
    avoid: [],
    reason: '신선한 나물과 고소한 참기름이 어우러져 균형 잡힌 한 끼로 좋습니다.',
  },
  {
    id: 'samgyeopsal',
    name: '삼겹살',
    cuisine: '한식',
    soup: '국물 없음',
    mealTimes: ['저녁', '야식'],
    meta: '한식 · 고기 · 국물 없음',
    image: '/src/assets/images/food_samgyeopsal_1796627144861.jpg',
    avoid: [],
    reason: '노릇하게 구운 삼겹살에 쌈 채소와 김치를 곁들이는 든든한 식사 메뉴입니다.',
  },
  {
    id: 'sundubu_jjigae',
    name: '순두부찌개',
    cuisine: '한식',
    soup: '국물 있음',
    mealTimes: ['아침', '점심', '저녁'],
    meta: '한식 · 밥 · 국물 있음',
    image: '/src/assets/images/dishes/sundubu_jjigae.jpg',
    avoid: ['매운맛', '갑각류'],
    reason: '부드러운 순두부와 얼큰한 해물 육수가 어우러진 따끈한 찌개 메뉴입니다.',
  },
  {
    id: 'budae_jjigae',
    name: '부대찌개',
    cuisine: '한식',
    soup: '국물 있음',
    mealTimes: ['점심', '저녁', '야식'],
    meta: '한식 · 탕 · 국물 있음',
    image: '/src/assets/images/food_budae_jjigae_1796627801947.jpg',
    avoid: ['매운맛'],
    reason: '햄과 소시지, 김치와 라면 사리가 어우러져 푸짐하게 즐기기 좋습니다.',
  },
  {
    id: 'jeyuk_bokkeum',
    name: '제육볶음',
    cuisine: '한식',
    soup: '국물 없음',
    mealTimes: ['점심', '저녁'],
    meta: '한식 · 고기 · 국물 없음',
    image: '/src/assets/images/food_jeyuk_bokkeum_1796627801852.jpg',
    avoid: ['매운맛'],
    reason: '매콤달콤한 양념에 볶아낸 돼지고기로 밥 한 공기가 금세 비워지는 인기 메뉴입니다.',
  },
  {
    id: 'bulgogi',
    name: '불고기',
    cuisine: '한식',
    soup: '국물 없음',
    mealTimes: ['아침', '점심', '저녁'],
    meta: '한식 · 고기 · 국물 없음',
    image: '/src/assets/images/dishes/bulgogi.jpg',
    avoid: [],
    reason: '달짝지근한 간장 양념으로 남녀노소 부담 없이 즐기기 좋은 한식 고기 요리입니다.',
  },
  {
    id: 'dakgalbi',
    name: '닭갈비',
    cuisine: '한식',
    soup: '국물 없음',
    mealTimes: ['점심', '저녁', '야식'],
    meta: '한식 · 고기 · 국물 없음',
    image: '/src/assets/images/dishes/dakgalbi.jpg',
    avoid: ['매운맛'],
    reason: '양배추와 떡, 고구마를 매콤한 닭고기와 볶아내 여럿이 혹은 혼자서도 든든합니다.',
  },
  {
    id: 'galbitang',
    name: '갈비탕',
    cuisine: '한식',
    soup: '국물 있음',
    mealTimes: ['아침', '점심', '저녁'],
    meta: '한식 · 탕 · 국물 있음',
    image: '/src/assets/images/dishes/galbitang.jpg',
    avoid: [],
    reason: '맑고 진하게 고아 낸 소갈비 육수로 기력을 채우기 좋은 한 끼입니다.',
  },
  {
    id: 'seolleongtang',
    name: '설렁탕',
    cuisine: '한식',
    soup: '국물 있음',
    mealTimes: ['아침', '점심', '저녁', '야식'],
    meta: '한식 · 탕 · 국물 있음',
    image: '/src/assets/images/dishes/seolleongtang.jpg',
    avoid: [],
    reason: '담백하고 뽀얀 사골 국물에 깍두기를 곁들이는 깔끔한 국밥 메뉴입니다.',
  },
  {
    id: 'samgyetang',
    name: '삼계탕',
    cuisine: '한식',
    soup: '국물 있음',
    mealTimes: ['점심', '저녁'],
    meta: '한식 · 탕 · 국물 있음',
    image: '/src/assets/images/dishes/samgyetang.jpg',
    avoid: [],
    reason: '인삼과 대추를 넣고 푹 고아 낸 보양식으로 든든한 한 끼가 필요할 때 좋습니다.',
  },
  {
    id: 'yukgaejang',
    name: '육개장',
    cuisine: '한식',
    soup: '국물 있음',
    mealTimes: ['아침', '점심', '저녁'],
    meta: '한식 · 탕 · 국물 있음',
    image: '/src/assets/images/dishes/yukgaejang.jpg',
    avoid: ['매운맛'],
    reason: '결대로 찢은 소고기와 대파가 듬뿍 들어가 칼칼하고 개운한 국물 요리입니다.',
  },
  {
    id: 'sundaeguk',
    name: '순대국',
    cuisine: '한식',
    soup: '국물 있음',
    mealTimes: ['아침', '점심', '저녁', '야식'],
    meta: '한식 · 국밥 · 국물 있음',
    image: '/src/assets/images/dishes/sundaeguk.jpg',
    avoid: [],
    reason: '뜨끈한 국물에 순대와 고기가 푸짐하게 들어간 가성비 좋은 든든한 국밥입니다.',
  },
  {
    id: 'kalguksu',
    name: '칼국수',
    cuisine: '한식',
    soup: '국물 있음',
    mealTimes: ['점심', '저녁'],
    meta: '한식 · 면 · 국물 있음',
    image: '/src/assets/images/dishes/kalguksu.jpg',
    avoid: [],
    reason: '쫄깃한 면발과 시원한 바지락·멸치 육수가 속을 따뜻하게 채워줍니다.',
  },
  {
    id: 'naengmyeon',
    name: '물냉면',
    cuisine: '한식',
    soup: '국물 있음',
    mealTimes: ['점심', '저녁'],
    meta: '한식 · 면 · 국물 있음',
    image: '/src/assets/images/dishes/naengmyeon.jpg',
    avoid: [],
    reason: '살얼음 동동 띄운 새콤달콤한 육수로 입맛을 산뜻하게 돋워주는 면 요리입니다.',
  },
  {
    id: 'bibim_naengmyeon',
    name: '비빔냉면',
    cuisine: '한식',
    soup: '국물 없음',
    mealTimes: ['점심', '저녁'],
    meta: '한식 · 면 · 국물 없음',
    image: '/src/assets/images/dishes/bibim_naengmyeon.jpg',
    avoid: ['매운맛'],
    reason: '매콤새콤한 양념장에 쫄깃한 면발을 비벼 먹는 개운한 별미입니다.',
  },
  {
    id: 'kongguksu',
    name: '콩국수',
    cuisine: '한식',
    soup: '국물 있음',
    mealTimes: ['아침', '점심'],
    meta: '한식 · 면 · 국물 있음',
    image: '/src/assets/images/dishes/kongguksu.jpg',
    avoid: ['견과류'],
    reason: '진하게 갈아낸 고소한 콩 국물과 담백한 면이 어우러지는 건강한 메뉴입니다.',
  },
  {
    id: 'kimchi_bokkeumbap',
    name: '김치볶음밥',
    cuisine: '한식',
    soup: '국물 없음',
    mealTimes: ['아침', '점심', '저녁', '야식'],
    meta: '한식 · 밥 · 국물 없음',
    image: '/src/assets/images/dishes/kimchi_bokkeumbap.jpg',
    avoid: ['매운맛'],
    reason: '잘 익은 김치를 고슬고슬하게 볶아 반숙 계란프라이를 올린 실패 없는 메뉴입니다.',
  },

  // 중식 (7)
  {
    id: 'jjamppong',
    name: '짬뽕',
    cuisine: '중식',
    soup: '국물 있음',
    mealTimes: ['점심', '저녁', '야식'],
    meta: '중식 · 면 · 국물 있음',
    image: '/src/assets/images/food_jjamppong_1796627143239.jpg',
    avoid: ['매운맛', '갑각류'],
    reason: '시원하고 칼칼한 해물 육수가 당길 때 제격인 중식 국물 메뉴입니다.',
  },
  {
    id: 'jjajangmyeon',
    name: '짜장면',
    cuisine: '중식',
    soup: '국물 없음',
    mealTimes: ['점심', '저녁', '야식'],
    meta: '중식 · 면 · 국물 없음',
    image: '/src/assets/images/food_jjajangmyeon_1796627142737.jpg',
    avoid: [],
    reason: '진한 춘장 소스에 볶은 돼지고기와 양파가 면발과 어우러진 국민 중식 메뉴입니다.',
  },
  {
    id: 'malaxiangguo',
    name: '마라샹궈',
    cuisine: '중식',
    soup: '국물 없음',
    mealTimes: ['점심', '저녁', '야식'],
    meta: '중식 · 볶음 · 국물 없음',
    image: '/src/assets/images/food_malaxiangguo_1796625944127.jpg',
    avoid: ['매운맛', '갑각류', '고수', '견과류'],
    reason: '원하는 재료를 골라 얼얼한 마라 소스로 볶아내는 중독성 강한 중식 요리입니다.',
  },
  {
    id: 'tangsuyuk',
    name: '탕수육',
    cuisine: '중식',
    soup: '국물 없음',
    mealTimes: ['점심', '저녁', '야식'],
    meta: '중식 · 튀김 · 국물 없음',
    image: '/src/assets/images/dishes/tangsuyuk.jpg',
    avoid: [],
    reason: '바삭하게 튀긴 돼지고기에 새콤달콤한 소스를 곁들이는 인기 중식 메뉴입니다.',
  },
  {
    id: 'malatang',
    name: '마라탕',
    cuisine: '중식',
    soup: '국물 있음',
    mealTimes: ['점심', '저녁', '야식'],
    meta: '중식 · 탕 · 국물 있음',
    image: '/src/assets/images/food_malatang_1796627802931.jpg',
    avoid: ['매운맛', '고수', '견과류'],
    reason: '얼얼한 사골 마라 육수에 채소와 분모자·고기를 듬뿍 넣어 즐기는 탕 요리입니다.',
  },
  {
    id: 'fried_rice',
    name: '중식 볶음밥',
    cuisine: '중식',
    soup: '국물 없음',
    mealTimes: ['점심', '저녁'],
    meta: '중식 · 밥 · 국물 없음',
    image: '/src/assets/images/food_fried_rice_1796627802771.jpg',
    avoid: [],
    reason: '불향 가득 고슬고슬하게 볶아낸 밥에 짬뽕 국물이나 짜장 소스를 곁들이기 좋습니다.',
  },
  {
    id: 'mapo_tofu',
    name: '마파두부',
    cuisine: '중식',
    soup: '국물 없음',
    mealTimes: ['점심', '저녁'],
    meta: '중식 · 밥 · 국물 없음',
    image: '/src/assets/images/dishes/mapo_tofu.jpg',
    avoid: ['매운맛'],
    reason: '부드러운 두부와 다진 고기를 매콤한 두반장 소스에 볶아 밥과 비벼 먹기 좋습니다.',
  },

  // 일식 (9)
  {
    id: 'ramen',
    name: '돈코츠 라멘',
    cuisine: '일식',
    soup: '국물 있음',
    mealTimes: ['점심', '저녁', '야식'],
    meta: '일식 · 면 · 국물 있음',
    image: '/src/assets/images/food_ramen_1796625945538.jpg',
    avoid: [],
    reason: '진한 돈코츠 육수에 차슈와 반숙 계란이 어우러진 따뜻한 일본 라멘입니다.',
  },
  {
    id: 'tonkatsu',
    name: '돈까스',
    cuisine: '일식',
    soup: '국물 없음',
    mealTimes: ['점심', '저녁'],
    meta: '일식 · 튀김 · 국물 없음',
    image: '/src/assets/images/food_tonkatsu_1796627143974.jpg',
    avoid: [],
    reason: '겉은 바삭하고 속은 촉촉한 두툼한 등심 돈까스로 호불호 없는 한 끼입니다.',
  },
  {
    id: 'sushi',
    name: '모둠 초밥',
    cuisine: '일식',
    soup: '국물 없음',
    mealTimes: ['점심', '저녁', '야식'],
    meta: '일식 · 회 · 국물 없음',
    image: '/src/assets/images/food_sushi_1796627803930.jpg',
    avoid: ['갑각류'],
    reason: '신선한 활어와 연어, 새우 등을 한 번에 깔끔하게 즐길 수 있는 정갈한 메뉴입니다.',
  },
  {
    id: 'sashimi',
    name: '사시미',
    cuisine: '일식',
    soup: '국물 없음',
    mealTimes: ['저녁', '야식'],
    meta: '일식 · 회 · 국물 없음',
    image: '/src/assets/images/dishes/sashimi.jpg',
    avoid: [],
    reason: '담백하고 신선한 생선회를 깔끔하게 맛보고 싶은 날에 어울립니다.',
  },
  {
    id: 'udon',
    name: '우동',
    cuisine: '일식',
    soup: '국물 있음',
    mealTimes: ['아침', '점심', '저녁', '야식'],
    meta: '일식 · 면 · 국물 있음',
    image: '/src/assets/images/dishes/udon.jpg',
    avoid: [],
    reason: '가쓰오부시 감칠맛이 진한 따뜻한 국물과 탱글한 면발이 부담 없는 한 끼입니다.',
  },
  {
    id: 'soba',
    name: '메밀소바',
    cuisine: '일식',
    soup: '국물 있음',
    mealTimes: ['점심', '저녁'],
    meta: '일식 · 면 · 국물 있음',
    image: '/src/assets/images/dishes/soba.jpg',
    avoid: [],
    reason: '시원한 쯔유 장국에 메밀면을 적셔 먹는 산뜻하고 깔끔한 일식 면 요리입니다.',
  },
  {
    id: 'gyudon',
    name: '규동',
    cuisine: '일식',
    soup: '국물 없음',
    mealTimes: ['점심', '저녁'],
    meta: '일식 · 덮밥 · 국물 없음',
    image: '/src/assets/images/food_gyudon_1796627805647.jpg',
    avoid: [],
    reason: '달콤짭짤하게 졸인 소고기와 양파를 따뜻한 밥 위에 얹어 간편하게 먹기 좋습니다.',
  },
  {
    id: 'katsudon',
    name: '가츠동',
    cuisine: '일식',
    soup: '국물 없음',
    mealTimes: ['점심', '저녁'],
    meta: '일식 · 덮밥 · 국물 없음',
    image: '/src/assets/images/dishes/katsudon.jpg',
    avoid: [],
    reason: '바삭한 돈까스를 부드러운 계란과 쯔유 소스로 촉촉하게 덮은 인기 덮밥입니다.',
  },
  {
    id: 'curry_rice',
    name: '카레라이스',
    cuisine: '일식',
    soup: '국물 없음',
    mealTimes: ['아침', '점심', '저녁'],
    meta: '일식 · 밥 · 국물 없음',
    image: '/src/assets/images/dishes/curry_rice.jpg',
    avoid: [],
    reason: '깊은 풍미의 카레 소스를 밥과 함께 부드럽게 즐길 수 있는 든든한 일상식입니다.',
  },

  // 양식 (7)
  {
    id: 'truffle_pasta',
    name: '트러플 파스타',
    cuisine: '양식',
    soup: '국물 없음',
    mealTimes: ['점심', '저녁'],
    meta: '양식 · 면 · 국물 없음',
    image: '/src/assets/images/food_truffle_pasta_1796625945838.jpg',
    avoid: [],
    reason: '국물 없이 깔끔하게 즐기기 좋은 진한 버섯·트러플 풍미의 파스타 메뉴입니다.',
  },
  {
    id: 'margherita_pizza',
    name: '마르게리타 피자',
    cuisine: '양식',
    soup: '국물 없음',
    mealTimes: ['점심', '저녁', '야식'],
    meta: '양식 · 피자 · 국물 없음',
    image: '/src/assets/images/dishes/margherita_pizza.jpg',
    avoid: [],
    reason: '토마토 소스와 모차렐라 치즈, 생바질의 조화가 담백하고 깔끔한 정통 피자입니다.',
  },
  {
    id: 'cheeseburger',
    name: '치즈버거',
    cuisine: '양식',
    soup: '국물 없음',
    mealTimes: ['아침', '점심', '저녁', '야식'],
    meta: '양식 · 버거 · 국물 없음',
    image: '/src/assets/images/dishes/cheeseburger.jpg',
    avoid: [],
    reason: '육즙 가득한 소고기 패티와 녹아내린 치즈가 어우러진 간편하고 든든한 메뉴입니다.',
  },
  {
    id: 'steak',
    name: '비프 스테이크',
    cuisine: '양식',
    soup: '국물 없음',
    mealTimes: ['점심', '저녁'],
    meta: '양식 · 고기 · 국물 없음',
    image: '/src/assets/images/dishes/steak.jpg',
    avoid: [],
    reason: '특별한 기분을 내고 싶거나 양질의 단백질 식사가 필요할 때 제격입니다.',
  },
  {
    id: 'risotto',
    name: '크림 리조또',
    cuisine: '양식',
    soup: '국물 없음',
    mealTimes: ['점심', '저녁'],
    meta: '양식 · 밥 · 국물 없음',
    image: '/src/assets/images/dishes/risotto.jpg',
    avoid: [],
    reason: '부드러운 크림 소스에 쌀알의 식감이 살아있는 편안한 양식 밥 메뉴입니다.',
  },
  {
    id: 'omurice',
    name: '오므라이스',
    cuisine: '양식',
    soup: '국물 없음',
    mealTimes: ['아침', '점심', '저녁'],
    meta: '양식 · 밥 · 국물 없음',
    image: '/src/assets/images/dishes/omurice.jpg',
    avoid: [],
    reason: '고슬한 볶음밥을 부드러운 오믈렛으로 감싸 데미글라스·케첩 소스를 곁들인 메뉴입니다.',
  },
  {
    id: 'gratin',
    name: '치즈 그라탱',
    cuisine: '양식',
    soup: '국물 없음',
    mealTimes: ['점심', '저녁'],
    meta: '양식 · 오븐 · 국물 없음',
    image: '/src/assets/images/dishes/gratin.jpg',
    avoid: [],
    reason: '노릇하게 구워진 치즈 크러스트 아래 따끈하고 고소한 풍미가 가득한 오븐 요리입니다.',
  },

  // 분식 (5)
  {
    id: 'tteokbokki',
    name: '떡볶이',
    cuisine: '분식',
    soup: '국물 없음',
    mealTimes: ['점심', '저녁', '야식'],
    meta: '분식 · 떡 · 국물 없음',
    image: '/src/assets/images/food_tteokbokki_1796627143260.jpg',
    avoid: ['매운맛'],
    reason: '쫄깃한 떡과 어묵이 매콤달콤한 고추장 양념에 어우러진 대표 분식 메뉴입니다.',
  },
  {
    id: 'gimbap',
    name: '김밥',
    cuisine: '분식',
    soup: '국물 없음',
    mealTimes: ['아침', '점심', '저녁', '야식'],
    meta: '분식 · 밥 · 국물 없음',
    image: '/src/assets/images/dishes/gimbap.jpg',
    avoid: [],
    reason: '다양한 속 재료가 알차게 들어가 빠르고 깔끔하게 먹기 좋은 한 줄 식사입니다.',
  },
  {
    id: 'ramyeon',
    name: '라면',
    cuisine: '분식',
    soup: '국물 있음',
    mealTimes: ['아침', '점심', '저녁', '야식'],
    meta: '분식 · 면 · 국물 있음',
    image: '/src/assets/images/dishes/ramyeon.jpg',
    avoid: ['매운맛'],
    reason: '얼큰한 국물과 꼬들꼬들한 면발이 즉각적인 만족감을 주는 간편한 국물 메뉴입니다.',
  },
  {
    id: 'mandu',
    name: '만두',
    cuisine: '분식',
    soup: '국물 없음',
    mealTimes: ['아침', '점심', '저녁', '야식'],
    meta: '분식 · 만두 · 국물 없음',
    image: '/src/assets/images/dishes/mandu.jpg',
    avoid: [],
    reason: '속이 꽉 찬 고기·김치 만두로 가볍게 먹거나 다른 분식과 곁들이기 좋습니다.',
  },
  {
    id: 'jjolmyeon',
    name: '쫄면',
    cuisine: '분식',
    soup: '국물 없음',
    mealTimes: ['점심', '저녁', '야식'],
    meta: '분식 · 면 · 국물 없음',
    image: '/src/assets/images/dishes/jjolmyeon.jpg',
    avoid: ['매운맛'],
    reason: '아삭한 콩나물·양배추와 탱글한 면발을 새콤매콤한 양념에 비벼 먹는 인기 분식입니다.',
  },

  // 아시안 (4)
  {
    id: 'pho',
    name: '쌀국수',
    cuisine: '아시안',
    soup: '국물 있음',
    mealTimes: ['아침', '점심', '저녁'],
    meta: '아시안 · 면 · 국물 있음',
    image: '/src/assets/images/dishes/pho.jpg',
    avoid: ['고수'],
    reason: '향긋하고 맑은 소고기 육수에 부드러운 쌀면이 어우러져 속이 편한 메뉴입니다.',
  },
  {
    id: 'pad_thai',
    name: '팟타이',
    cuisine: '아시안',
    soup: '국물 없음',
    mealTimes: ['점심', '저녁'],
    meta: '아시안 · 면 · 국물 없음',
    image: '/src/assets/images/dishes/pad_thai.jpg',
    avoid: ['갑각류', '견과류', '고수'],
    reason: '새콤달콤한 타마린드 소스에 볶은 쌀국수와 새우, 땅콩 가루가 어우러진 태국 볶음면입니다.',
  },
  {
    id: 'bun_cha',
    name: '분짜',
    cuisine: '아시안',
    soup: '국물 없음',
    mealTimes: ['점심', '저녁'],
    meta: '아시안 · 면 · 국물 없음',
    image: '/src/assets/images/dishes/bun_cha.jpg',
    avoid: ['고수'],
    reason: '숯불 향이 밴 돼지고기와 신선한 채소, 쌀국수를 새콤달콤한 느억맘 소스에 적셔 먹습니다.',
  },
  {
    id: 'taco',
    name: '타코',
    cuisine: '아시안',
    soup: '국물 없음',
    mealTimes: ['점심', '저녁', '야식'],
    meta: '아시안 · 멕시칸 · 국물 없음',
    image: '/src/assets/images/dishes/taco.jpg',
    avoid: ['고수'],
    reason: '바삭하거나 부드러운 또띠아에 고기와 살사 소스를 채워 산뜻하게 즐길 수 있습니다.',
  },

  // 치킨 (2)
  {
    id: 'fried_chicken',
    name: '후라이드 치킨',
    cuisine: '치킨',
    soup: '국물 없음',
    mealTimes: ['저녁', '야식'],
    meta: '치킨 · 튀김 · 국물 없음',
    image: '/src/assets/images/dishes/fried_chicken.jpg',
    avoid: [],
    reason: '바삭한 튀김옷과 촉촉한 닭고기 육즙이 어우러진 언제 먹어도 반가운 치킨 메뉴입니다.',
  },
  {
    id: 'yangnyeom_chicken',
    name: '양념치킨',
    cuisine: '치킨',
    soup: '국물 없음',
    mealTimes: ['저녁', '야식'],
    meta: '치킨 · 튀김 · 국물 없음',
    image: '/src/assets/images/dishes/yangnyeom_chicken.jpg',
    avoid: ['매운맛', '견과류'],
    reason: '달콤하고 매콤한 특제 양념 소스가 겉면에 골고루 배어든 인기 치킨입니다.',
  },
];

export const INITIAL_MEAL_RECORDS: MealRecord[] = [
  {
    id: 'malaxiangguo',
    name: '마라샹궈',
    cuisine: '중식',
    image: '/src/assets/images/food_malaxiangguo_1796625944127.jpg',
    dateLabel: '최근 식사 · 어제 점심',
    mealTime: '점심',
    saved: true,
    logged: true,
    recentWithin3Days: true,
  },
  {
    id: 'ramen',
    name: '돈코츠 라멘',
    cuisine: '일식',
    image: '/src/assets/images/food_ramen_1796625945538.jpg',
    dateLabel: '최근 식사 · 3일 전 야식',
    mealTime: '야식',
    saved: true,
    logged: true,
    recentWithin3Days: true,
  },
  {
    id: 'kimchi_jjigae',
    name: '김치찌개',
    cuisine: '한식',
    image: '/src/assets/images/food_kimchi_jjigae_1796625945716.jpg',
    dateLabel: '최근 식사 · 지난주 저녁',
    mealTime: '저녁',
    saved: false,
    logged: true,
    recentWithin3Days: false,
  },
  {
    id: 'truffle_pasta',
    name: '트러플 파스타',
    cuisine: '양식',
    image: '/src/assets/images/food_truffle_pasta_1796625945838.jpg',
    dateLabel: '저장한 메뉴',
    saved: true,
    logged: false,
    recentWithin3Days: false,
  },
  {
    id: 'bibimbap',
    name: '비빔밥',
    cuisine: '한식',
    image: '/src/assets/images/food_bibimbap_1796625946987.jpg',
    dateLabel: '최근 식사 · 5일 전 아침',
    mealTime: '아침',
    saved: true,
    logged: true,
    recentWithin3Days: false,
  },
  {
    id: 'jjamppong',
    name: '짬뽕',
    cuisine: '중식',
    image: '/src/assets/images/food_jjamppong_1796627143239.jpg',
    dateLabel: '저장한 메뉴',
    saved: true,
    logged: false,
    recentWithin3Days: false,
  },
];

export interface ExternalAppOption {
  name: string;
  isMap: boolean;
  getUrl: (menuName: string) => string;
}

export const EXTERNAL_APPS: ExternalAppOption[] = [
  {
    name: '네이버 지도',
    isMap: true,
    getUrl: (menuName) => `https://map.naver.com/p/search/${encodeURIComponent(menuName)}`,
  },
  {
    name: '카카오맵',
    isMap: true,
    getUrl: (menuName) => `https://map.kakao.com/?q=${encodeURIComponent(menuName)}`,
  },
  {
    name: '배달의민족',
    isMap: false,
    getUrl: () => 'https://www.baemin.com/',
  },
  {
    name: '쿠팡이츠',
    isMap: false,
    getUrl: () => 'https://www.coupangeats.com/',
  },
  {
    name: '요기요',
    isMap: false,
    getUrl: () => 'https://www.yogiyo.co.kr/',
  },
  {
    name: '땡겨요',
    isMap: false,
    getUrl: () => 'https://fd.ddangyo.com/',
  },
];

export const DISH_INGREDIENT_MAP: Record<string, string[]> = {
  kimchi_jjigae: ['김치', '돼지고기', '두부', '대파', '고춧가루'],
  doenjang_jjigae: ['된장', '두부', '애호박', '버섯', '콩'],
  bibimbap: ['밥', '나물', '계란', '달걀', '참기름', '고추장', '소고기'],
  samgyeopsal: ['돼지고기', '삼겹살', '마늘', '쌈채소', '고기'],
  sundubu_jjigae: ['순두부', '두부', '해산물', '조개', '바지락', '계란', '달걀', '고춧가루'],
  budae_jjigae: ['햄', '소시지', '돼지고기', '김치', '라면', '치즈', '밀가루'],
  jeyuk_bokkeum: ['돼지고기', '고기', '양파', '대파', '고추장'],
  bulgogi: ['소고기', '고기', '간장', '양파', '버섯'],
  dakgalbi: ['닭고기', '닭', '고기', '양배추', '고구마', '떡', '고추장'],
  galbitang: ['소고기', '소갈비', '고기', '당면', '대파'],
  seolleongtang: ['소고기', '사골', '고기', '소면', '밀가루', '대파'],
  samgyetang: ['닭고기', '닭', '인삼', '대추', '찹쌀', '마늘'],
  yukgaejang: ['소고기', '고기', '대파', '고사리', '숙주', '고춧가루'],
  sundaeguk: ['순대', '돼지고기', '고기', '부속고기', '들깨'],
  kalguksu: ['면', '밀가루', '국수', '바지락', '조개', '해산물'],
  naengmyeon: ['면', '메밀', '국수', '오이', '계란', '달걀', '소고기'],
  bibim_naengmyeon: ['면', '메밀', '국수', '오이', '계란', '달걀', '고추장'],
  kongguksu: ['면', '콩', '밀가루', '국수', '오이', '깨'],
  kimchi_bokkeumbap: ['밥', '김치', '돼지고기', '햄', '계란', '달걀'],
  jjamppong: ['면', '밀가루', '해산물', '오징어', '홍합', '새우', '갑각류', '돼지고기', '양파'],
  jjajangmyeon: ['면', '밀가루', '춘장', '돼지고기', '양파', '오이'],
  malaxiangguo: ['마라', '고추', '새우', '갑각류', '땅콩', '견과류', '고수', '소고기', '두부'],
  tangsuyuk: ['돼지고기', '고기', '튀김', '밀가루', '전분', '오이', '당근'],
  malatang: ['마라', '고추', '땅콩', '견과류', '고수', '소고기', '두부', '당면'],
  fried_rice: ['밥', '계란', '달걀', '대파', '새우', '햄'],
  mapo_tofu: ['두부', '돼지고기', '고추', '대파', '두반장'],
  ramen: ['면', '밀가루', '돼지고기', '차슈', '계란', '달걀', '마늘'],
  tonkatsu: ['돼지고기', '고기', '튀김', '밀가루', '빵가루', '계란', '달걀'],
  sushi: ['생선', '해산물', '회', '연어', '새우', '갑각류', '밥'],
  sashimi: ['생선', '해산물', '회', '광어', '연어'],
  udon: ['면', '밀가루', '우동', '어묵', '가쓰오부시', '생선'],
  soba: ['면', '메밀', '밀가루', '국수', '무', '파'],
  gyudon: ['소고기', '고기', '밥', '양파', '계란', '달걀'],
  katsudon: ['돼지고기', '고기', '튀김', '밥', '계란', '달걀', '밀가루'],
  curry_rice: ['밥', '카레', '돼지고기', '감자', '당근', '양파'],
  truffle_pasta: ['면', '파스타', '밀가루', '버섯', '크림', '우유', '유제품', '치즈', '트러플'],
  margherita_pizza: ['밀가루', '도우', '치즈', '유제품', '우유', '토마토', '바질'],
  cheeseburger: ['빵', '밀가루', '소고기', '고기', '치즈', '유제품', '우유', '양파'],
  steak: ['소고기', '고기', '버터', '유제품', '마늘'],
  risotto: ['밥', '쌀', '크림', '우유', '유제품', '치즈', '버섯'],
  omurice: ['밥', '계란', '달걀', '햄', '양파', '토마토'],
  gratin: ['치즈', '유제품', '우유', '크림', '면', '밀가루', '감자'],
  tteokbokki: ['떡', '어묵', '생선', '고추장', '계란', '달걀'],
  gimbap: ['밥', '김', '햄', '계란', '달걀', '단무지', '시금치', '당근', '오이'],
  ramyeon: ['면', '라면', '밀가루', '계란', '달걀', '고춧가루', '대파'],
  mandu: ['밀가루', '만두피', '돼지고기', '고기', '김치', '부추', '두부'],
  jjolmyeon: ['면', '밀가루', '콩나물', '양배추', '오이', '계란', '달걀', '고추장'],
  pho: ['쌀국수', '면', '소고기', '고기', '숙주', '양파', '고수'],
  pad_thai: ['쌀국수', '면', '새우', '갑각류', '해산물', '땅콩', '견과류', '계란', '달걀', '숙주', '고수'],
  bun_cha: ['쌀국수', '면', '돼지고기', '고기', '상추', '고수', '마늘'],
  taco: ['또띠아', '밀가루', '옥수수', '소고기', '돼지고기', '토마토', '양파', '고수', '치즈'],
  fried_chicken: ['닭고기', '닭', '고기', '튀김', '밀가루'],
  yangnyeom_chicken: ['닭고기', '닭', '고기', '튀김', '밀가루', '땅콩', '견과류', '고추장', '마늘'],
};

const AVOID_SYNONYM_MAP: Record<string, string[]> = {
  돼지: ['돼지고기', '삼겹살', '차슈', '햄', '소시지'],
  돼지고기: ['돼지', '삼겹살', '차슈', '햄', '소시지'],
  소고기: ['쇠고기', '소갈비', '사골', '차슈'],
  쇠고기: ['소고기', '소갈비', '사골'],
  닭: ['닭고기'],
  닭고기: ['닭'],
  계란: ['달걀'],
  달걀: ['계란'],
  해산물: ['갑각류', '새우', '조개', '바지락', '오징어', '홍합', '생선', '회', '어묵', '연어', '광어'],
  생선: ['회', '연어', '광어', '어묵', '가쓰오부시'],
  새우: ['갑각류', '해산물'],
  유제품: ['우유', '치즈', '크림', '버터'],
  우유: ['유제품', '치즈', '크림', '버터'],
  땅콩: ['견과류'],
  매운: ['매운맛', '고추', '고춧가루', '고추장', '마라'],
  매운맛: ['매운', '고추', '고춧가루', '고추장', '마라'],
  밀가루: ['면', '국수', '우동', '라면', '파스타', '빵', '만두피', '튀김', '도우'],
  고기: ['돼지고기', '소고기', '닭고기', '삼겹살', '햄', '소시지', '차슈', '소갈비'],
};

export function doesMenuContainAvoid(
  menu: MenuItem,
  avoidIngredients: string[]
): boolean {
  if (avoidIngredients.length === 0) return false;
  const dishTags = DISH_INGREDIENT_MAP[menu.id] ?? [];
  const searchableTokens = [
    menu.name,
    menu.meta,
    menu.reason,
    ...menu.avoid,
    ...dishTags,
  ].map((s) => s.toLowerCase());

  return avoidIngredients.some((rawAvoid) => {
    const query = rawAvoid.trim().toLowerCase();
    if (!query) return false;
    const expandedTerms = [query, ...(AVOID_SYNONYM_MAP[query] ?? [])].map((t) =>
      t.toLowerCase()
    );
    return expandedTerms.some((term) =>
      searchableTokens.some(
        (token) => token.includes(term) || term.includes(token)
      )
    );
  });
}

const LIGHT_DISH_IDS = new Set([
  'bibimbap',
  'doenjang_jjigae',
  'kalguksu',
  'naengmyeon',
  'kongguksu',
  'sushi',
  'sashimi',
  'udon',
  'soba',
  'gimbap',
  'mandu',
  'pho',
  'bun_cha',
  'taco',
  'risotto',
  'omurice',
]);

const HEARTY_DISH_IDS = new Set([
  'kimchi_jjigae',
  'samgyeopsal',
  'budae_jjigae',
  'jeyuk_bokkeum',
  'bulgogi',
  'dakgalbi',
  'galbitang',
  'seolleongtang',
  'samgyetang',
  'yukgaejang',
  'sundaeguk',
  'kimchi_bokkeumbap',
  'jjamppong',
  'jjajangmyeon',
  'malaxiangguo',
  'tangsuyuk',
  'malatang',
  'fried_rice',
  'mapo_tofu',
  'ramen',
  'tonkatsu',
  'gyudon',
  'katsudon',
  'curry_rice',
  'truffle_pasta',
  'margherita_pizza',
  'cheeseburger',
  'steak',
  'risotto',
  'gratin',
  'fried_chicken',
  'yangnyeom_chicken',
]);

const SAVORY_MILD_IDS = new Set([
  'doenjang_jjigae',
  'bibimbap',
  'bulgogi',
  'galbitang',
  'seolleongtang',
  'samgyetang',
  'kalguksu',
  'naengmyeon',
  'kongguksu',
  'jjajangmyeon',
  'fried_rice',
  'ramen',
  'sushi',
  'sashimi',
  'udon',
  'soba',
  'gyudon',
  'curry_rice',
  'truffle_pasta',
  'margherita_pizza',
  'steak',
  'risotto',
  'omurice',
  'gimbap',
  'mandu',
  'pho',
  'bun_cha',
]);

export function doesMenuMatchMood(
  menu: MenuItem,
  mood: MoodPreference
): boolean {
  if (mood === '상관없음') return true;
  if (mood === '매콤한') return menu.avoid.includes('매운맛');
  if (mood === '가벼운') return LIGHT_DISH_IDS.has(menu.id);
  if (mood === '든든한') return HEARTY_DISH_IDS.has(menu.id);
  if (mood === '담백한') return SAVORY_MILD_IDS.has(menu.id);
  return true;
}


