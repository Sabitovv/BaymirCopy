// src/data/mockData.ts

export type Category = {
  id: number
  parentId: number | null
  name: string
  slug: string
  imageUrl: string
}

export type Product = {
  id: number
  categoryId: number
  coverImage: string
  name: string
  sku: string
  price: number
  slug: string
  is_stock: boolean
  keyFeatures: { label: string; value: string }[]
  specifications: { attributes: { name: string; value: string }[] }[]
}

// ─── FLAT CATEGORIES ───
export const CATEGORIES: Category[] = [
  { id: 1, parentId: null, name: 'Лазерные станки', slug: 'lasers', imageUrl: 'MOCK_IMAGE_PLACEHOLDER' },
  { id: 111, parentId: 1, name: 'Настольные CO2 лазеры', slug: 'desktop-co2', imageUrl: 'MOCK_IMAGE_PLACEHOLDER' },
  { id: 112, parentId: 1, name: 'Промышленные CO2 лазеры', slug: 'industrial-co2', imageUrl: 'MOCK_IMAGE_PLACEHOLDER' },
  { id: 121, parentId: 1, name: 'Волоконные лазеры', slug: 'fiber-lasers', imageUrl: 'MOCK_IMAGE_PLACEHOLDER' },
  { id: 2, parentId: null, name: 'Фрезерные станки ЧПУ', slug: 'cnc-routers', imageUrl: 'MOCK_IMAGE_PLACEHOLDER' },
  { id: 21, parentId: 2, name: 'По дереву и МДФ', slug: 'cnc-wood', imageUrl: 'MOCK_IMAGE_PLACEHOLDER' },
  { id: 22, parentId: 2, name: 'По металлу', slug: 'cnc-metal', imageUrl: 'MOCK_IMAGE_PLACEHOLDER' },
  { id: 3, parentId: null, name: 'Комплектующие', slug: 'spare-parts', imageUrl: 'MOCK_IMAGE_PLACEHOLDER' },
  { id: 31, parentId: 3, name: 'Лазерные трубки', slug: 'laser-tubes', imageUrl: 'MOCK_IMAGE_PLACEHOLDER' },
  { id: 32, parentId: 3, name: 'Оптика', slug: 'optics', imageUrl: 'MOCK_IMAGE_PLACEHOLDER' },
  { id: 33, parentId: 3, name: 'Чиллеры', slug: 'chillers', imageUrl: 'MOCK_IMAGE_PLACEHOLDER' },
]

// ─── PRODUCT GENERATOR ───
type CatConfig = { names: string[]; powers: number[]; dims: string[]; basePrice: number; priceStep: number; specLabel: string }

const CFG: Record<number, CatConfig> = {
  111: {
    names: [
      'Wattsan Micro 0203', 'LTT 3020', 'RuiDa Mini 3040', 'KingStar 4030', 'Wattsan 0503', 'LTT 4040 Pro', 'Hobby Laser 3050',
      'Wattsan Mini 0604', 'RuiDa Desktop 4060', 'KingStar 5030', 'LTT 2030 Eco', 'Hobby Laser 5040', 'Wattsan 0406 Desktop',
      'RuiDa Art 3020', 'KingStar Lite 4040', 'LTT 3040 Start', 'Wattsan Craft 3050', 'Hobby Laser Compact 2030',
      'RuiDa Engrave 4030', 'KingStar 6040',
    ],
    powers: [40, 50, 50, 60, 40, 60, 50, 60, 50, 40, 40, 50, 60, 40, 50, 50, 60, 40, 50, 60],
    dims: ['300×200', '300×200', '300×400', '400×300', '500×300', '400×400', '300×500', '600×400', '400×600', '500×300',
      '200×300', '500×400', '400×600', '300×200', '400×400', '300×400', '300×500', '200×300', '400×300', '600×400'],
    basePrice: 85000, priceStep: 12000, specLabel: 'Мощность лазера (W)',
  },
  112: {
    names: [
      'Wattsan 1610 Pro', 'Bodor BCL 1309', 'Rabbit HX-1390', 'LTT 1390 Industrial', 'Wattsan 6090', 'Bodor BCL 1610',
      'Rabbit RL-1060', 'LTT 1060 Max', 'Wattsan 1290', 'Bodor BCL 6090', 'Rabbit HX-1610', 'LTT 1610 Ultra',
      'Wattsan 1060 Pro', 'Bodor BCL 1290', 'Rabbit RL-1390', 'LTT 6090 Start', 'Wattsan 1390 Max',
      'Bodor BCL 1060', 'Rabbit HX-1290', 'LTT 1290 Pro',
    ],
    powers: [80, 100, 130, 150, 80, 100, 130, 150, 180, 80, 100, 130, 150, 180, 100, 80, 130, 100, 150, 180],
    dims: ['1600×1000', '1300×900', '1300×900', '1300×900', '600×900', '1600×1000', '1000×600', '1000×600', '1200×900',
      '600×900', '1600×1000', '1600×1000', '1000×600', '1200×900', '1300×900', '600×900', '1300×900', '1000×600', '1200×900', '1200×900'],
    basePrice: 260000, priceStep: 45000, specLabel: 'Мощность лазера (W)',
  },
  121: {
    names: [
      'Wattsan 1530 Fiber', 'Gweike LF3015GA', 'Bodor F3015', 'Oree OR-F1530', 'Senfeng SF3015H', 'Wattsan 2040 Fiber',
      'Gweike LF3015PE', 'Bodor i5 1530', 'Oree OR-FH 2040', 'Senfeng SF3015A', 'Wattsan 1530 E-Series', 'Gweike LF6020GA',
      'Bodor P3015', 'Oree OR-S 1530', 'Senfeng SF6020H', 'Wattsan 6020 Fiber', 'Gweike LF2040PE',
      'Bodor i7 2040', 'Oree OR-FH 6020', 'Senfeng SF2040A',
    ],
    powers: [1000, 1500, 2000, 1000, 1500, 2000, 3000, 3000, 1500, 1000, 2000, 6000, 3000, 1500, 6000, 3000, 2000, 6000, 3000, 1000],
    dims: ['1500×3000', '1500×3000', '1500×3000', '1500×3000', '1500×3000', '2000×4000', '1500×3000', '1500×3000',
      '2000×4000', '1500×3000', '1500×3000', '6000×2000', '1500×3000', '1500×3000', '6000×2000', '6000×2000',
      '2000×4000', '2000×4000', '6000×2000', '1500×3000'],
    basePrice: 1300000, priceStep: 380000, specLabel: 'Мощность лазера (W)',
  },
  21: {
    names: [
      'Wattsan A1 0609', 'WoodTec MH-6090', 'Beaver 0609S', 'Filato FL-6090', 'Wattsan M1 1212', 'WoodTec MH-1212',
      'Beaver 1212A', 'Filato FL-1325', 'Wattsan A1 1325', 'WoodTec MH-1325', 'Beaver 1325S', 'Filato FL-2030',
      'Wattsan M1 2030', 'WoodTec MH-2030', 'Beaver 2030A', 'Filato FL-2040', 'Wattsan A1 2040',
      'WoodTec MH-2040', 'Beaver 2040S', 'Filato FL-0609 Lite',
    ],
    powers: [1500, 2200, 1500, 2200, 3200, 3200, 2200, 4500, 3200, 4500, 3200, 4500, 4500, 3200, 4500, 4500, 3200, 4500, 4500, 1500],
    dims: ['600×900', '600×900', '600×900', '600×900', '1200×1200', '1200×1200', '1200×1200', '1300×2500', '1300×2500',
      '1300×2500', '1300×2500', '2000×3000', '2000×3000', '2000×3000', '2000×3000', '2000×4000', '2000×4000',
      '2000×4000', '2000×4000', '600×900'],
    basePrice: 320000, priceStep: 95000, specLabel: 'Мощность шпинделя (W)',
  },
  22: {
    names: [
      'Wattsan MetalPro M400', 'Haas VF-1', 'DMG MORI CMX 600V', 'Kede VMC-850', 'Wattsan MetalPro M600',
      'Haas VF-2', 'DMG MORI CMX 800V', 'Kede VMC-1060', 'Wattsan MetalPro M800', 'Haas VF-3',
      'DMG MORI CMX 1100V', 'Kede VMC-1270', 'Wattsan MetalMaster 400', 'Haas VF-4',
      'DMG MORI NVX 5080', 'Kede VMC-650', 'Wattsan MetalMaster 600', 'Haas VF-5',
      'DMG MORI NVX 7000', 'Kede VMC-850L',
    ],
    powers: [2200, 5500, 7500, 5500, 7500, 7500, 11000, 7500, 11000, 11000, 11000, 7500, 2200, 11000, 7500, 2200, 5500, 11000, 11000, 5500],
    dims: ['400×300', '508×406', '600×560', '850×500', '600×400', '914×406', '800×700', '1060×600', '800×500', '1016×508',
      '1100×800', '1270×600', '400×300', '1270×635', '800×530', '650×400', '600×400', '1524×660', '1400×700', '850×600'],
    basePrice: 1600000, priceStep: 520000, specLabel: 'Мощность шпинделя (W)',
  },
  31: {
    names: [
      'RECI W1', 'RECI W2', 'RECI W4', 'RECI W6', 'RECI W8', 'Yongli A1', 'Yongli A2', 'Yongli A4',
      'Yongli H6', 'Yongli H8', 'Tongli TL-40', 'Tongli TL-60', 'Tongli TL-80', 'Tongli TL-100',
      'Lasea LS-50', 'Lasea LS-80', 'Lasea LS-130', 'Lasea LS-150',
      'EFR F2', 'EFR F4',
    ],
    powers: [40, 50, 80, 100, 130, 40, 50, 80, 100, 150, 40, 60, 80, 100, 50, 80, 130, 150, 80, 100],
    dims: ['700mm', '850mm', '1200mm', '1400mm', '1600mm', '700mm', '850mm', '1200mm', '1400mm', '1650mm',
      '700mm', '900mm', '1200mm', '1400mm', '850mm', '1200mm', '1500mm', '1650mm', '1200mm', '1400mm'],
    basePrice: 13000, priceStep: 9000, specLabel: 'Мощность (W)',
  },
  32: {
    names: [
      'ZnSe USA D18 FL50.8', 'ZnSe USA D20 FL50.8', 'ZnSe USA D20 FL63.5', 'ZnSe USA D25 FL63.5',
      'ZnSe USA D25 FL101.6', 'ZnSe China D18 FL50.8', 'ZnSe China D20 FL50.8', 'ZnSe China D20 FL63.5',
      'ZnSe China D25 FL63.5', 'ZnSe China D25 FL101.6', 'Mo Mirror D20', 'Mo Mirror D25', 'Mo Mirror D30',
      'Mo Mirror D38.1', 'Si Mirror D25', 'Si Mirror D30', 'K9 Lens D18 FL50.8', 'K9 Lens D20 FL50.8',
      'GaAs Lens D20 FL50.8', 'GaAs Lens D25 FL63.5',
    ],
    powers: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    dims: ['18mm', '20mm', '20mm', '25mm', '25mm', '18mm', '20mm', '20mm', '25mm', '25mm',
      '20mm', '25mm', '30mm', '38.1mm', '25mm', '30mm', '18mm', '20mm', '20mm', '25mm'],
    basePrice: 2500, priceStep: 1500, specLabel: 'Диаметр (мм)',
  },
  33: {
    names: [
      'S&A CW-3000', 'S&A CW-5000', 'S&A CW-5200', 'S&A CW-6000', 'Teyu CW-3000', 'Teyu CW-5000',
      'Teyu CW-5200', 'Teyu CW-6000', 'Teyu CW-6200', 'Wattsan Chiller 3000', 'Wattsan Chiller 5000',
      'Wattsan Chiller 5200', 'Wattsan Chiller 6000', 'Hanli HL-1000', 'Hanli HL-2000', 'Hanli HL-4000',
      'Tongfei TF-1000', 'Tongfei TF-2000', 'Tongfei TF-3000', 'Tongfei TF-5000',
    ],
    powers: [40, 80, 100, 150, 40, 80, 100, 150, 200, 40, 80, 100, 150, 50, 100, 200, 50, 100, 150, 250],
    dims: ['Compact', 'Medium', 'Medium', 'Large', 'Compact', 'Medium', 'Medium', 'Large', 'XL',
      'Compact', 'Medium', 'Medium', 'Large', 'Small', 'Medium', 'Large', 'Small', 'Medium', 'Large', 'XL'],
    basePrice: 16000, priceStep: 19000, specLabel: 'Охлаждаемая мощность (W)',
  },
}

const buildProducts = (): Product[] => {
  const products: Product[] = []
  let gid = 1

  for (const [catIdStr, c] of Object.entries(CFG)) {
    const catId = Number(catIdStr)
    for (let i = 0; i < 20; i++) {
      const power = c.powers[i]
      const price = c.basePrice + i * c.priceStep + power * 10
      const dimVal = c.dims[i]
      products.push({
        id: gid,
        categoryId: catId,
        coverImage: 'MOCK_IMAGE_PLACEHOLDER',
        name: c.names[i],
        sku: `SKU-${catId}-${String(gid).padStart(3, '0')}`,
        price,
        slug: `prod-${catId}-${gid}`,
        is_stock: gid % 5 !== 0,  // ~80% in stock
        keyFeatures: [
          { label: 'Бренд', value: c.names[i].split(' ')[0] },
          { label: 'Размер', value: dimVal },
          ...(power > 0 ? [{ label: 'Мощность', value: `${power} Вт` }] : []),
        ],
        specifications: [{
          attributes: [
            { name: c.specLabel, value: String(power) },
            { name: 'Рабочее поле / размер', value: dimVal },
            { name: 'Гарантия', value: `${(gid % 3) + 1} год(а)` },
          ],
        }],
      })
      gid++
    }
  }
  return products
}

export const PRODUCTS: Product[] = buildProducts()