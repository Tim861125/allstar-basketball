import { sql } from 'drizzle-orm'
import { client, db } from './index'
import {
  events,
  faqs,
  gallery,
  monthlyStats,
  registrations,
  venues,
} from './schema'

// 以 picsum 種子圖當作示意圖片（穩定、免金鑰）
const img = (seed: string, w = 800, h = 600) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`

const mapEmbed = (query: string) =>
  `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`

async function seed() {
  console.log('🧹 清除舊資料…')
  // RESTART IDENTITY 讓自增 ID 從 1 重新開始（URL 可預期）；CASCADE 處理外鍵
  await db.execute(
    sql`TRUNCATE TABLE registrations, events, venues, gallery, faqs, monthly_stats RESTART IDENTITY CASCADE`,
  )

  console.log('🏟️  建立場地…')
  const venueRows = await db
    .insert(venues)
    .values([
      {
        name: '中山運動中心 室內籃球場',
        address: '台北市中山區中山北路二段44巷2號',
        district: '台北市・中山區',
        transport: '捷運中山站 2 號出口步行 5 分鐘',
        mapEmbed: mapEmbed('台北市中山運動中心'),
        facilities: '冷氣,木地板,淋浴間,飲水機,免費停車',
        photo: img('venue-zhongshan'),
      },
      {
        name: '青年公園 戶外籃球場',
        address: '台北市萬華區水源路199號',
        district: '台北市・萬華區',
        transport: '公車青年公園站下車步行 3 分鐘',
        mapEmbed: mapEmbed('台北市青年公園籃球場'),
        facilities: 'PU 球場,夜間照明,飲水機,廁所',
        photo: img('venue-qingnian'),
      },
      {
        name: '信義國中 活動中心',
        address: '台北市信義區松仁路158號',
        district: '台北市・信義區',
        transport: '捷運市政府站 3 號出口步行 8 分鐘',
        mapEmbed: mapEmbed('台北市信義國中'),
        facilities: '冷氣,木地板,觀眾席,飲水機',
        photo: img('venue-xinyi'),
      },
    ])
    .returning()

  const [vZhongshan, vQingnian, vXinyi] = venueRows

  console.log('🗓️  建立場次…')
  const eventRows = await db
    .insert(events)
    .values([
      // 即將開始（open）
      {
        title: '週六晨間友誼賽',
        date: '2026-06-06',
        startTime: '09:00',
        endTime: '12:00',
        venueId: vZhongshan.id,
        capacity: 16,
        level: '一般',
        fee: 150,
        status: 'open',
        notes: '半場 3v3 輪打，歡迎個人報名，現場分隊。',
      },
      {
        title: '週日新手友善場',
        date: '2026-06-07',
        startTime: '14:00',
        endTime: '17:00',
        venueId: vQingnian.id,
        capacity: 20,
        level: '新手友善',
        fee: 100,
        status: 'open',
        notes: '教練帶基礎運球與上籃，第一次打球也能輕鬆參加。',
      },
      {
        title: '週六進階對抗賽',
        date: '2026-06-13',
        startTime: '19:00',
        endTime: '22:00',
        venueId: vXinyi.id,
        capacity: 15,
        level: '進階',
        fee: 180,
        status: 'open',
        notes: '全場 5v5，適合有系統打球經驗者，請自備深淺兩色球衣。',
      },
      {
        title: '週日歡樂鬥牛日',
        date: '2026-06-14',
        startTime: '14:00',
        endTime: '17:00',
        venueId: vZhongshan.id,
        capacity: 18,
        level: '一般',
        fee: 150,
        status: 'open',
        notes: '半場鬥牛＋投籃挑戰，氣氛輕鬆好交朋友。',
      },
      {
        title: '週六夜間全場賽',
        date: '2026-06-20',
        startTime: '19:00',
        endTime: '22:00',
        venueId: vQingnian.id,
        capacity: 20,
        level: '一般',
        fee: 120,
        status: 'open',
        notes: '戶外夜場，涼爽好打，雨天順延至隔週。',
      },
      // 已結束（closed）
      {
        title: '五月底月終總動員',
        date: '2026-05-31',
        startTime: '14:00',
        endTime: '17:00',
        venueId: vXinyi.id,
        capacity: 18,
        level: '一般',
        fee: 150,
        status: 'closed',
        notes: '本月最後一場，大合照留念。',
      },
      {
        title: '週六晨間友誼賽',
        date: '2026-05-24',
        startTime: '09:00',
        endTime: '12:00',
        venueId: vZhongshan.id,
        capacity: 16,
        level: '一般',
        fee: 150,
        status: 'closed',
        notes: '',
      },
      {
        title: '週日新手友善場',
        date: '2026-05-17',
        startTime: '14:00',
        endTime: '17:00',
        venueId: vQingnian.id,
        capacity: 20,
        level: '新手友善',
        fee: 100,
        status: 'closed',
        notes: '',
      },
    ])
    .returning()

  console.log('📝 建立報名範例…')
  await db.insert(registrations).values([
    {
      eventId: eventRows[0].id,
      name: '陳大文',
      phone: '0912345678',
      email: 'dawen@example.com',
      partySize: 2,
      level: '一般',
      note: '帶朋友一起',
    },
    {
      eventId: eventRows[0].id,
      name: '林小美',
      phone: '0922333444',
      email: '',
      partySize: 1,
      level: '一般',
      note: '',
    },
    {
      eventId: eventRows[0].id,
      name: '王建國',
      phone: '0933555666',
      email: 'jianguo@example.com',
      partySize: 3,
      level: '一般',
      note: '三人同行',
    },
    {
      eventId: eventRows[1].id,
      name: '張新手',
      phone: '0955777888',
      email: '',
      partySize: 1,
      level: '新手友善',
      note: '第一次打，請多指教',
    },
    {
      eventId: eventRows[2].id,
      name: '李阿哲',
      phone: '0966111222',
      email: 'aje@example.com',
      partySize: 2,
      level: '進階',
      note: '',
    },
  ])

  console.log('📷 建立相片花絮…')
  await db.insert(gallery).values([
    {
      url: img('hoops-1'),
      caption: '週六晨間友誼賽大合照',
      takenAt: '2026-05-24',
    },
    {
      url: img('hoops-2'),
      caption: '新手場的第一次上籃',
      takenAt: '2026-05-17',
    },
    {
      url: img('hoops-3'),
      caption: '進階對抗賽精彩瞬間',
      takenAt: '2026-05-10',
    },
    {
      url: img('hoops-4'),
      caption: '夜間全場賽燈光下開打',
      takenAt: '2026-05-03',
    },
    { url: img('hoops-5'), caption: '中場休息聊天時光', takenAt: '2026-04-26' },
    { url: img('hoops-6'), caption: '投籃挑戰賽冠軍', takenAt: '2026-04-19' },
    { url: img('hoops-7'), caption: '球友們的賽後聚餐', takenAt: '2026-04-12' },
    {
      url: img('hoops-8'),
      caption: '雨天改室內依然熱血',
      takenAt: '2026-04-05',
    },
    { url: img('hoops-9'), caption: '月終總動員團體照', takenAt: '2026-03-29' },
  ])

  console.log('❓ 建立常見問答…')
  await db.insert(faqs).values([
    {
      question: '我是初學者也可以參加嗎？',
      answer:
        '當然可以！我們每週都有「新手友善場」，由教練帶基礎動作，氣氛輕鬆，第一次打球也不怕。',
      sortOrder: 1,
    },
    {
      question: '一定要先線上報名嗎？',
      answer:
        '建議先在網站上報名，方便我們控管人數與分隊。額滿就無法現場加入囉。',
      sortOrder: 2,
    },
    {
      question: '費用怎麼計算？',
      answer:
        '每場依場地不同收取 100～180 元的場地費，現場以現金或行動支付付款，無額外會費。',
      sortOrder: 3,
    },
    {
      question: '需要自備裝備嗎？',
      answer:
        '請自備球鞋與水壺。籃球由社團提供，進階全場賽建議自備深淺兩色球衣方便分隊。',
      sortOrder: 4,
    },
    {
      question: '可以帶朋友一起來嗎？',
      answer: '非常歡迎！報名時填寫人數即可，名額足夠就能一起上場。',
      sortOrder: 5,
    },
    {
      question: '遇到下雨怎麼辦？',
      answer:
        '室內場照常進行；戶外場若遇雨會在活動頁與社群公告改期，已報名者會收到通知。',
      sortOrder: 6,
    },
    {
      question: '女生會不會很少？',
      answer:
        '我們有不少固定參加的女球友，新手友善場男女比例相當平均，放心參加。',
      sortOrder: 7,
    },
    {
      question: '如果報名後不能來？',
      answer: '請盡早於活動頁或社群告知取消，把名額留給其他球友，互相體諒。',
      sortOrder: 8,
    },
  ])

  console.log('📊 建立每月出席統計…')
  await db.insert(monthlyStats).values([
    { month: '2025-12', attendance: 168 },
    { month: '2026-01', attendance: 142 },
    { month: '2026-02', attendance: 156 },
    { month: '2026-03', attendance: 198 },
    { month: '2026-04', attendance: 224 },
    { month: '2026-05', attendance: 251 },
  ])

  console.log('✅ Seed 完成！')
}

seed()
  .then(() => client.end())
  .catch(async (err) => {
    console.error('❌ Seed 失敗：', err)
    await client.end()
    process.exit(1)
  })
