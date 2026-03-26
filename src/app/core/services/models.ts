import { Injectable, signal, computed } from '@angular/core';
import { Model, ModelFilter, Specialist } from '../models/model.interface';

const CITIES = [
  'Москва','Санкт-Петербург','Новосибирск','Екатеринбург','Казань',
  'Нижний Новгород','Краснодар','Челябинск','Самара','Ростов-на-Дону',
  'Уфа','Пермь','Воронеж','Волгоград','Красноярск','Тюмень',
  'Саратов','Тольятти','Барнаул','Иркутск',
];

const MOCK_MODELS: Model[] = [
  {
    id: 1, slug: 'anastasia-volkova',
    name: 'Анастасия Волкова', city: 'Москва', age: 22,
    height: 178, bust: 83, waist: 60, hips: 89, shoe: 37,
    eyeColor: 'серо-зелёные', hairColor: 'тёмно-русый',
    languages: ['Русский','Английский'],
    photos: [
      'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=600&q=80',
      'https://images.unsplash.com/photo-1488716820095-cbe80883c496?w=600&q=80',
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&q=80',
    ],
    isVip: true, isApproved: true, type: 'classic',
    experience: '3 года', about: 'Работала для ведущих московских брендов, участвовала в показах Недели Моды.',
  },
  {
    id: 2, slug: 'sofia-morozova',
    name: 'София Морозова', city: 'Санкт-Петербург', age: 20,
    height: 174, bust: 80, waist: 58, hips: 86, shoe: 36,
    eyeColor: 'голубые', hairColor: 'блонд',
    languages: ['Русский','Английский','Французский'],
    photos: [
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600&q=80',
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&q=80',
      'https://images.unsplash.com/photo-1546961342-ea5f62d7c839?w=600&q=80',
    ],
    isVip: true, isApproved: true, type: 'classic',
    experience: '2 года', about: 'Модель европейской внешности, опыт в editorial и рекламных съёмках.',
  },
  {
    id: 3, slug: 'alina-petrova',
    name: 'Алина Петрова', city: 'Екатеринбург', age: 24,
    height: 170, bust: 90, waist: 65, hips: 93, shoe: 38,
    eyeColor: 'карие', hairColor: 'шатен',
    languages: ['Русский'],
    photos: [
      'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&q=80',
      'https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=600&q=80',
    ],
    isVip: false, isApproved: true, type: 'commercial',
    experience: '4 года', about: 'Специализируется на коммерческой фотографии и рекламе.',
  },
  {
    id: 4, slug: 'marina-ivanova',
    name: 'Марина Иванова', city: 'Казань', age: 21,
    height: 180, bust: 82, waist: 59, hips: 88, shoe: 39,
    eyeColor: 'зелёные', hairColor: 'рыжий',
    languages: ['Русский','Английский','Татарский'],
    photos: [
      'https://images.unsplash.com/photo-1496440737103-cd596325d314?w=600&q=80',
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=600&q=80',
    ],
    isVip: true, isApproved: true, type: 'classic',
    experience: '1 год', about: 'Победительница регионального конкурса красоты, начинающая модель.',
  },
  {
    id: 5, slug: 'darya-kuznetsova',
    name: 'Дарья Кузнецова', city: 'Новосибирск', age: 25,
    height: 168, bust: 95, waist: 70, hips: 98, shoe: 37,
    eyeColor: 'карие', hairColor: 'тёмный',
    languages: ['Русский'],
    photos: [
      'https://images.unsplash.com/photo-1485893086445-ed75865251e0?w=600&q=80',
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&q=80',
    ],
    isVip: false, isApproved: true, type: 'plus-size',
    experience: '2 года', about: 'Plus-size модель, работает с ведущими брендами инклюзивной моды.',
  },
  {
    id: 6, slug: 'victoria-sokolova',
    name: 'Виктория Соколова', city: 'Краснодар', age: 19,
    height: 176, bust: 84, waist: 62, hips: 90, shoe: 38,
    eyeColor: 'серые', hairColor: 'блонд',
    languages: ['Русский','Английский'],
    photos: [
      'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=600&q=80',
      'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=600&q=80',
    ],
    isVip: false, isApproved: true, type: 'fitness',
    experience: '1 год', about: 'Fitness-модель, чемпионка по художественной гимнастике.',
  },
  {
    id: 7, slug: 'natalia-smirnova',
    name: 'Наталья Смирнова', city: 'Ростов-на-Дону', age: 23,
    height: 165, bust: 78, waist: 56, hips: 84, shoe: 36,
    eyeColor: 'голубые', hairColor: 'тёмный',
    languages: ['Русский','Английский','Китайский'],
    photos: [
      'https://images.unsplash.com/photo-1503104834685-7205e8607eb9?w=600&q=80',
      'https://images.unsplash.com/photo-1519742866993-66d3cfef4bbd?w=600&q=80',
    ],
    isVip: false, isApproved: true, type: 'petite',
    experience: '3 года', about: 'Petite-модель с опытом работы на рынке Пекина и Шанхая.',
  },
  {
    id: 8, slug: 'elena-kozlova',
    name: 'Елена Козлова', city: 'Самара', age: 26,
    height: 173, bust: 86, waist: 64, hips: 91, shoe: 38,
    eyeColor: 'карие', hairColor: 'тёмно-русый',
    languages: ['Русский'],
    photos: [
      'https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=600&q=80',
      'https://images.unsplash.com/photo-1514315384763-ba401779410f?w=600&q=80',
    ],
    isVip: false, isApproved: true, type: 'commercial',
    experience: '5 лет', about: 'Опытная коммерческая модель, обширное портфолио.',
  },
  {
    id: 9, slug: 'polina-orlova',
    name: 'Полина Орлова', city: 'Уфа', age: 20,
    height: 178, bust: 81, waist: 58, hips: 87, shoe: 38,
    eyeColor: 'зелёные', hairColor: 'русый',
    languages: ['Русский','Английский','Башкирский'],
    photos: [
      'https://images.unsplash.com/photo-1492138786289-d35ea832da43?w=600&q=80',
    ],
    isVip: false, isApproved: true, type: 'classic',
    experience: '1 год',
  },
  {
    id: 10, slug: 'anna-belova',
    name: 'Анна Белова', city: 'Москва', age: 27,
    height: 175, bust: 85, waist: 63, hips: 90, shoe: 37,
    eyeColor: 'карие', hairColor: 'тёмный',
    languages: ['Русский','Английский','Немецкий'],
    photos: [
      'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=600&q=80',
      'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=600&q=80',
    ],
    isVip: true, isApproved: true, type: 'classic',
    experience: '6 лет', about: 'Международная модель, опыт в Берлине и Москве.',
  },
  {
    id: 11, slug: 'ksenia-titova',
    name: 'Ксения Титова', city: 'Пермь', age: 22,
    height: 171, bust: 88, waist: 66, hips: 94, shoe: 37,
    eyeColor: 'серые', hairColor: 'тёмный',
    languages: ['Русский'],
    photos: [
      'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=600&q=80&sat=-100',
    ],
    isVip: false, isApproved: true, type: 'commercial', experience: '2 года',
  },
  {
    id: 12, slug: 'irina-vasileva',
    name: 'Ирина Васильева', city: 'Нижний Новгород', age: 24,
    height: 176, bust: 83, waist: 61, hips: 89, shoe: 38,
    eyeColor: 'зелёные', hairColor: 'русый',
    languages: ['Русский','Английский'],
    photos: [
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&q=80&hue=30',
    ],
    isVip: false, isApproved: false, type: 'classic', experience: '1 год',
  },
];

const MOCK_SPECIALISTS: Specialist[] = [
  {
    id: 1, slug: 'dmitry-photography',
    name: 'Дмитрий Орлов', city: 'Москва', role: 'photographer',
    portfolio: [
      'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=600&q=80',
      'https://images.unsplash.com/photo-1505739998589-00fc191ce01d?w=600&q=80',
    ],
    instagram: '@dmitry_lens', rating: 4.9, reviewCount: 87,
    about: 'Fashion & editorial photographer. Работал с Vogue Russia, Harper\'s Bazaar.',
  },
  {
    id: 2, slug: 'elena-makeup',
    name: 'Елена Захарова', city: 'Санкт-Петербург', role: 'makeup',
    portfolio: [
      'https://images.unsplash.com/photo-1487412947147-5cebf100d293?w=600&q=80',
      'https://images.unsplash.com/photo-1526413232644-8a40f03cc03b?w=600&q=80',
    ],
    instagram: '@elena_mua', rating: 4.8, reviewCount: 134,
    about: 'Визажист с 8-летним опытом в fashion и beauty индустрии.',
  },
  {
    id: 3, slug: 'alexei-style',
    name: 'Алексей Новиков', city: 'Москва', role: 'stylist',
    portfolio: [
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&q=80',
    ],
    instagram: '@alexei_style', rating: 4.7, reviewCount: 52,
    about: 'Стилист для editorial и lifestyle съёмок.',
  },
  {
    id: 4, slug: 'maria-photo',
    name: 'Мария Лебедева', city: 'Екатеринбург', role: 'photographer',
    portfolio: [
      'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&q=80',
    ],
    instagram: '@maria_photo_ek', rating: 4.6, reviewCount: 41,
    about: 'Специализируется на портрете и детской фотографии.',
  },
];

@Injectable({ providedIn: 'root' })
export class ModelsService {
  private allModels = signal<Model[]>(MOCK_MODELS);
  private allSpecialists = signal<Specialist[]>(MOCK_SPECIALISTS);
  private filterState = signal<ModelFilter>({});

  readonly cities = CITIES;

  readonly models = computed(() => {
    const f = this.filterState();
    return this.allModels().filter(m => {
      if (!m.isApproved) return false;
      if (f.city && m.city !== f.city) return false;
      if (f.type && m.type !== f.type) return false;
      if (f.heightMin && m.height < f.heightMin) return false;
      if (f.heightMax && m.height > f.heightMax) return false;
      if (f.search) {
        const q = f.search.toLowerCase();
        if (!m.name.toLowerCase().includes(q) && !m.city.toLowerCase().includes(q)) return false;
      }
      return true;
    });
  });

  readonly vipModels = computed(() =>
    this.allModels().filter(m => m.isVip && m.isApproved)
  );

  readonly allModelsAdmin = computed(() => this.allModels());
  readonly specialists = computed(() => this.allSpecialists());

  setFilter(filter: ModelFilter) { this.filterState.set(filter); }
  updateFilter(partial: Partial<ModelFilter>) {
    this.filterState.update(f => ({ ...f, ...partial }));
  }
  clearFilter() { this.filterState.set({}); }

  getById(id: number): Model | undefined {
    return this.allModels().find(m => m.id === id);
  }

  getBySlug(slug: string): Model | undefined {
    return this.allModels().find(m => m.slug === slug);
  }

  approveModel(id: number) {
    this.allModels.update(list =>
      list.map(m => m.id === id ? { ...m, isApproved: true } : m)
    );
  }

  toggleVip(id: number) {
    this.allModels.update(list =>
      list.map(m => m.id === id ? { ...m, isVip: !m.isVip } : m)
    );
  }
}
