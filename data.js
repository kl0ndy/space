// ==========================================
// KRYONIX — БАЗА ДАННЫХ КОМПЛЕКТУЮЩИХ И FPS
// ==========================================
// ⚠️ ВНИМАНИЕ: Замените ссылки ниже на свои партнёрские (Admitad / Яндекс Дистрибуция).
// Шаблон партнёрской ссылки: https://ya.cc/m/ВАШ_АЙТИ_ПРОДУКТА  или  https://market.yandex.ru/product—ID

const CPU_DATABASE = [
  {
    id: 'r5-3600',
    name: 'AMD Ryzen 5 3600 (6 яд. / 12 пот.)',
    shortName: 'Ryzen 5 3600',
    scores: { cs2: 165, valorant: 215, rust: 75, gta5: 95 },
    refUrl: 'https://market.yandex.ru/search?text=AMD+Ryzen+5+3600' // ЗАМЕНИТЬ на свою партнёрскую ссылку
  },
  {
    id: 'i3-12100f',
    name: 'Intel Core i3-12100F (4 яд. / 8 пот.)',
    shortName: 'Core i3-12100F',
    scores: { cs2: 195, valorant: 255, rust: 88, gta5: 110 },
    refUrl: 'https://market.yandex.ru/search?text=Intel+Core+i3-12100F' // ЗАМЕНИТЬ на свою партнёрскую ссылку
  },
  {
    id: 'i5-12400f',
    name: 'Intel Core i5-12400F (6 яд. / 12 пот.)',
    shortName: 'Core i5-12400F',
    scores: { cs2: 240, valorant: 320, rust: 105, gta5: 130 },
    refUrl: 'https://market.yandex.ru/search?text=Intel+Core+i5-12400F' // ЗАМЕНИТЬ на свою партнёрскую ссылку
  },
  {
    id: 'r5-5600',
    name: 'AMD Ryzen 5 5600 (6 яд. / 12 пот.)',
    shortName: 'Ryzen 5 5600',
    scores: { cs2: 255, valorant: 340, rust: 112, gta5: 135 },
    refUrl: 'https://market.yandex.ru/search?text=AMD+Ryzen+5+5600' // ЗАМЕНИТЬ на свою партнёрскую ссылку
  },
  {
    id: 'i5-13400f',
    name: 'Intel Core i5-13400F (10 яд. / 16 пот.)',
    shortName: 'Core i5-13400F',
    scores: { cs2: 275, valorant: 370, rust: 120, gta5: 150 },
    refUrl: 'https://market.yandex.ru/search?text=Intel+Core+i5-13400F' // ЗАМЕНИТЬ на свою партнёрскую ссылку
  },
  {
    id: 'r5-7500f',
    name: 'AMD Ryzen 5 7500F (AM5, 6 яд. / 12 пот.)',
    shortName: 'Ryzen 5 7500F',
    scores: { cs2: 360, valorant: 480, rust: 155, gta5: 185 },
    refUrl: 'https://market.yandex.ru/search?text=AMD+Ryzen+5+7500F' // ЗАМЕНИТЬ на свою партнёрскую ссылку
  }
];

const GPU_DATABASE = [
  {
    id: 'gtx-1650',
    name: 'NVIDIA GeForce GTX 1650 (4 GB)',
    shortName: 'GTX 1650',
    scores: { cs2: 125, valorant: 190, rust: 58, gta5: 75 },
    refUrl: 'https://market.yandex.ru/search?text=NVIDIA+GeForce+GTX+1650+4+GB' // ЗАМЕНИТЬ на свою партнёрскую ссылку
  },
  {
    id: 'rx-580',
    name: 'AMD Radeon RX 580 (8 GB)',
    shortName: 'RX 580',
    scores: { cs2: 140, valorant: 220, rust: 70, gta5: 85 },
    refUrl: 'https://market.yandex.ru/search?text=AMD+Radeon+RX+580+8+GB' // ЗАМЕНИТЬ на свою партнёрскую ссылку
  },
  {
    id: 'gtx-1660s',
    name: 'NVIDIA GeForce GTX 1660 Super (6 GB)',
    shortName: 'GTX 1660 Super',
    scores: { cs2: 185, valorant: 260, rust: 88, gta5: 110 },
    refUrl: 'https://market.yandex.ru/search?text=NVIDIA+GeForce+GTX+1660+Super+6+GB' // ЗАМЕНИТЬ на свою партнёрскую ссылку
  },
  {
    id: 'rx-6600',
    name: 'AMD Radeon RX 6600 (8 GB)',
    shortName: 'RX 6600',
    scores: { cs2: 230, valorant: 330, rust: 105, gta5: 135 },
    refUrl: 'https://market.yandex.ru/search?text=AMD+Radeon+RX+6600+8+GB' // ЗАМЕНИТЬ на свою партнёрскую ссылку
  },
  {
    id: 'rtx-3060',
    name: 'NVIDIA GeForce RTX 3060 (12 GB)',
    shortName: 'RTX 3060',
    scores: { cs2: 250, valorant: 350, rust: 115, gta5: 145 },
    refUrl: 'https://market.yandex.ru/search?text=NVIDIA+GeForce+RTX+3060+12+GB' // ЗАМЕНИТЬ на свою партнёрскую ссылку
  },
  {
    id: 'rtx-4060',
    name: 'NVIDIA GeForce RTX 4060 (8 GB)',
    shortName: 'RTX 4060',
    scores: { cs2: 310, valorant: 420, rust: 135, gta5: 165 },
    refUrl: 'https://market.yandex.ru/search?text=NVIDIA+GeForce+RTX+4060+8+GB' // ЗАМЕНИТЬ на свою партнёрскую ссылку
  },
  {
    id: 'rtx-4070',
    name: 'NVIDIA GeForce RTX 4070 (12 GB)',
    shortName: 'RTX 4070',
    scores: { cs2: 410, valorant: 520, rust: 175, gta5: 210 },
    refUrl: 'https://market.yandex.ru/search?text=NVIDIA+GeForce+RTX+4070+12+GB' // ЗАМЕНИТЬ на свою партнёрскую ссылку
  }
];

const GAME_BENCH_CONFIG = {
  cs2: { cpuWeight: 0.55, gpuWeight: 0.45, boost: 0.18, title: 'CS2' },
  valorant: { cpuWeight: 0.65, gpuWeight: 0.35, boost: 0.15, title: 'Valorant' },
  rust: { cpuWeight: 0.60, gpuWeight: 0.40, boost: 0.24, title: 'Rust' },
  gta5: { cpuWeight: 0.50, gpuWeight: 0.50, boost: 0.19, title: 'GTA 5 / RP' }
};
