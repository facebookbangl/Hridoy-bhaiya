import { Account, Review, SiteSettings } from '../types';

import storeLogoImg from '../assets/images/zero_point_logo.png';
import accountOneImg from '../assets/images/ff_evo_account_one_1792782424554.jpg';
import accountTwoImg from '../assets/images/ff_evo_account_two_1792782424253.jpg';
import accountThreeImg from '../assets/images/ff_evo_account_three_1792782424554.jpg';

export const initialSiteSettings: SiteSettings = {
  storeName: "ZERO POINT FF",
  whatsappNumber: "01356149398",
  logoUrl: storeLogoImg,
  bkash: "01312452160",
  bkashType: "Personal",
  bkashMethod: "Send Money",
  nagad: "01823371501",
  nagadType: "Personal",
  nagadMethod: "Send Money",
  paymentCountdownSeconds: 15,
  paymentInstructions: [
    "পছন্দমতো অফিসিয়াল bKash Personal (01312452160) অথবা নগদ পার্সোনাল (01823371501) অপশন বেছে নিয়ে 'Copy Number' বাটনে চাপ দিয়ে নম্বরটি কপি করুন।",
    "আপনার bKash বা নগদ (Nagad) অ্যাপ ওপেন করে অবশ্যই 'Send Money' অপশন ব্যবহার করে নির্ধারিত টাকা পাঠান। ⚠️ Cash Out করবেন না।",
    "পেমেন্ট সম্পন্ন হলে প্রাপ্ত Transaction ID (TrxID) ইনপুট বক্সে সঠিকভাবে লিখে সাবমিট করুন অথবা পেমেন্টের স্ক্রিনশট আমাদের পাঠান।",
    "সাবমিট করার পর কাউন্টডাউন টাইমার শেষ হওয়া পর্যন্ত অপেক্ষা করুন—স্বয়ংক্রিয়ভাবে WhatsApp ওপেন হবে।",
    "WhatsApp-এ অ্যাডমিনের সাথে যোগাযোগ ও যাচাই সম্পন্ন হওয়ার পরই অ্যাকাউন্ট হস্তান্তর করা হবে।"
  ],
  noticeText: "পেমেন্ট করার নিয়ম: bKash Personal (01312452160) ও নগদ পার্সোনাল (01823371501) — শুধুমাত্র Send Money গ্রহণযোগ্য। ⚠️ অবশ্যই Send Money করবেন, Cash Out করবেন না। পেমেন্ট সম্পন্ন হলে Transaction ID অথবা পেমেন্টের স্ক্রিনশট আমাদের পাঠাবেন।",
  welcomePopupEnabled: false,
  welcomePopupBadge: "✨ বিশেষ সম্মানজনক অফার ✨",
  welcomePopupSubtitle: "প্রবাসী এবং মাদ্রাসার সম্মানিত ভাই ও বোনদের জন্য",
  welcomePopupDiscount: "সারা বছর ১৫% ডিসকাউন্ট!",
  welcomePopupNote: "আপনাদের জন্য আমাদের পক্ষ থেকে বিশেষ ছাড় ও ভালোবাসা। ❤️",
  welcomePopupButtonText: "অফারটি গ্রহণ করুন",
  welcomePopupTargetUrl: "",
  youtubePopupEnabled: false,
  youtubeChannelUrl: "https://youtube.com/@freefireidbuyandsellbangladesh?si=kdpGdfjCvR3IWODk",
  youtubeBackupChannelUrl: "https://youtube.com/@zeropoint_backup?si=lC2DNWd6Iy8upP61",
  youtubeDiscountAmount: 100,
  facebookPageUrl: "https://www.facebook.com/hridoyadvice",
  diamondTopUpEnabled: false
};

export const initialAccounts: Account[] = [
  {
    id: "ff_direct_25",
    code: "FF-125",
    title: "🔥 বানি MP40 FREE FIRE ID | Lv.70 • 11,605 Likes • 369 Weapons • 60 Emotes • মাত্র ১,৫০০ টাকা! | ZERO POINT FF",
    level: 70,
    evo: 7,
    emotes: 60,
    price: 1500,
    image: "/assets/aistudio/file_000000005ef8920bbc53260df3047aa7_68ccfabf.png",
    images: [
      "/assets/aistudio/file_000000005ef8920bbc53260df3047aa7_68ccfabf.png"
    ],
    videoUrl: "/assets/aistudio/VID-20261230-WA0029_ded13388.mp4",
    videoType: "direct",
    sold: false,
    status: "available",
    booked: false,
    pinnedTop: true,
    server: "Bangladesh",
    featured: true,
    description: `🔥 বানি MP40 অস্থির কালেকশন Free Fire ID মাত্র ১,৫০০ টাকায়! 🔥

🏆 Account Highlights:
✅ Account Code: FF-125
✅ Account Level: 70
✅ Likes: 11,605+
✅ Server: Bangladesh
✅ Name Change Card: ১টি আছে
✅ Trusted Deal

🔫 ওয়েপন গ্যালারি (মোট ৩৬৯টি স্কিন):
🔥 ৭টি Artifact (Evo) স্কিন | ৬২টি Mythic | ৯২টি Epic | ১৯৮টি Rare | ১০টি Uncommon
✔️ MP40 - Crazy Bunny (বানি MP40)
✔️ MP5 - Candy Bunny
✔️ UMP - Booyah Day 2021 (Lv.5)
✔️ M1887 (Custom) (Lv.4)
✔️ M1014 - Apocalyptic Red (Lv.2)
✔️ M4A1 - Scorching Sands | M14 - Haunt's Outrage
✔️ Fist - Cobra (মোট ২টি ফিস্ট)
✔️ Gloo Wall - Top Criminal সহ ২১টি গ্লু ওয়াল স্কিন

👕 ভল্ট ও ফ্যাশন কালেকশন:
✔️ ৮৭টি Full Bundles | ১৪৩টি Head/Hair | ৯৮টি Masks | ৩৮টি Facepaint
✔️ ২৫৬টি Tops | ১৭৭টি Pants | ১৬৫টি Shoes | ৩টি Overalls
✔️ রেয়ার কালেকশন: Bunny Warrior Bundle, Candy Bunny Overall, Classic Jazz Pants, Fluorescent Angelic Pants, Dragon Bandana, Cloaked Terror, Bandit Bundle, Wizard of Blizzards, Steel Cowboy সহ আরও অনেক!

🎭 ইমোট ও অ্যানিমেশন:
✔️ ৬০টি Emotes (Golden Heist, Blade Skating, Ten Shadows Technic, Flowers of Love, LOL, Top Scorer, Power of Money, Dab ইত্যাদি)
✔️ ৪টি Animation / Entrance | Skydive - Unseen Claw
✔️ ১৮টি গাড়ির স্কিন (Sports Car - Golden L BTS সহ)
✔️ ৬১টি Backpacks | ৭৮টি Loot Boxes | ৫৯টি Parachutes | ২৯টি Skyboards | ২১টি Pins | ২৫১টি Banners | ২৯১টি Avatars

💰 Price: মাত্র ১,৫০০ টাকা!
📩 আগ্রহীরা দ্রুত অর্ডার করুন অথবা WhatsApp-এ যোগাযোগ করুন: 01356149398

❤️ ZERO POINT FF
বিশ্বাসই আমাদের শক্তি।`
  },
  {
    id: "ff_direct_24",
    code: "FF-124",
    title: "🔥 PREMIUM FREE FIRE ID | Lv.75 • 14 Evo • 20,944+ Likes • 123 Emotes • 377 Hair • মাত্র ৩০,০০০ টাকা! | ZERO POINT FF",
    level: 75,
    evo: 14,
    emotes: 123,
    price: 30000,
    image: "/assets/aistudio/WhatsApp_Image_2026-12-23_at_2.24.49_PM_8d31df1c.jpeg",
    images: [
      "/assets/aistudio/WhatsApp_Image_2026-12-23_at_2.24.49_PM_8d31df1c.jpeg"
    ],
    videoUrl: "/assets/aistudio/WhatsApp_Video_2026-12-23_at_2.22.06_PM__1__08a0593c.mp4",
    videoType: "direct",
    sold: false,
    status: "available",
    server: "Bangladesh",
    featured: true,
    description: `🔥 PREMIUM FREE FIRE ID FOR SALE 🔥

👑 একটি প্রিমিয়াম কোয়ালিটির Free Fire অ্যাকাউন্ট!

🏆 Account Highlights:
✅ Account Code: FF-124
✅ Account Level: 75
✅ Likes: 20,944+
✅ Hair Collection: 377
✅ Collection: 638
✅ Trusted Deal

🔫 ওয়েপন গ্যালারি (মোট ৬৭৫টি স্কিন):
🔥 ১৪টি Artifact / Evo গান (ভিডিওতে একাধিক Lv.7 MAX সহ)
⚡ ১১৯টি Mythic স্কিন
⚡ ২০০টি Epic স্কিন
⚡ ৩৩২টি Rare স্কিন
⚡ ১০টি Uncommon স্কিন
✔️ AWM - Furinkazan সহ দারুণ কালেকশন

👕 ভল্ট ও প্রিমিয়াম ফ্যাশন কালেকশন:
✔️ ৩২৪টি Outfits | ৩৭৭টি Hair | ২৯০টি Masks (Arctic Blue Mask, Zombified Samurai ইত্যাদি)
✔️ ৮৫টি Facepaint | ৪৮০টি Pants (Classic Jazz Pants ইত্যাদি) | ৪৪১টি Shoes | ২২টি Others
✔️ Money Heist (La Casa de Papel), Cobra সহ রেয়ার ও এক্সক্লুসিভ বান্ডেল কালেকশন

🎭 ইমোট ও অ্যানিমেশন:
✔️ ১২৩টি Rare Emotes (Juggle, Draco's Summon, Nailong Time, Drachen Tear, Kitten Accordion, Cobra Flag ইত্যাদি)
✔️ ১৯টি Arrival Animations (Lamborghini Drift, Cloud Rider, Scourge Skeleton ইত্যাদি)
✔️ Special Med Kit Posture সহ আরও এক্সক্লুসিভ আইটেম

💰 Price: মাত্র ৩০,০০০ টাকা!
📩 আগ্রহীরা দ্রুত অর্ডার করুন অথবা WhatsApp-এ যোগাযোগ করুন: 01356149398

❤️ ZERO POINT FF
বিশ্বাসই আমাদের শক্তি।`
  },
  {
    id: "ff_direct_23",
    code: "FF-123",
    title: "👑 ULTRA PREMIUM FREE FIRE ID | PRIME 8 • PRO GINO MAX • Lv.83 • 17 Evo • 7+6 Years Old | মাত্র ৩৫,৫০০ টাকা! | ZERO POINT FF",
    level: 83,
    evo: 17,
    emotes: 132,
    primeLevel: 8,
    price: 35500,
    image: "/assets/aistudio/WhatsApp_Image_2026-12-23_at_2.30.22_PM_fe5f134b.jpeg",
    images: [
      "/assets/aistudio/WhatsApp_Image_2026-12-23_at_2.30.22_PM_fe5f134b.jpeg"
    ],
    videoUrl: "/assets/aistudio/WhatsApp_Video_2026-12-23_at_2.22.06_PM_56b96a68.mp4",
    videoType: "direct",
    sold: false,
    status: "available",
    server: "Bangladesh",
    featured: true,
    description: `👑 ULTRA PREMIUM FREE FIRE ID FOR SALE 🔥

একটি অসাধারণ কালেকশনের প্রিমিয়াম Free Fire অ্যাকাউন্ট!

🏆 Account Highlights:
✅ Account Code: FF-123
✅ PRIME 8
✅ PRO GINO MAX
✅ Account Level: 83
✅ 125K+ Likes
✅ Account Age: 7 Years + 6 Years (7 YEARS OLD + 6 YEARS OLD ব্যাজ যুক্ত)
✅ Rare Badges & Exclusive Items

🔫 ওয়েপন গ্যালারি (মোট ৭৪৬টি স্কিন):
🔥 ১৭টি Artifact / Evo গান (ভিডিওতে একাধিক Lv.7 MAX সহ)
⚡ ১৩৫টি Mythic স্কিন
⚡ ২২৫টি Epic স্কিন
⚡ ৩৫৭টি Rare স্কিন
⚡ ১২টি Uncommon স্কিন

👕 ভল্ট ও প্রিমিয়াম ফ্যাশন কালেকশন:
✔️ 399 Fashion / Outfits
✔️ 397 Hair | 316 Masks (Tribal Scarf ইত্যাদি)
✔️ 758 Tops (White Shadow, Linear Theory ইত্যাদি)
✔️ 538 Pants (Angelic Pants, Fluorescent Angelic Pants ইত্যাদি)
✔️ 493 Shoes
✔️ One Punch Man Suit ও আরও প্রিমিয়াম বান্ডেল কালেকশন

🎭 ইমোট ও অ্যানিমেশন:
✔️ 132 Emotes (FFWC Throne, Blade from Heart, Eat My Dust ইত্যাদি)
✔️ 16 Arrival Animations (Cosmic Ruler, Golden Trail, Grand Debut, McLaren Speed & Style ইত্যাদি)
✔️ Special Med Kit Posture সহ এক্সক্লুসিভ আইটেম

💰 দাম মাত্র: ৩৫,৫০০ টাকা!
📩 আগ্রহীরা দ্রুত অর্ডার করুন অথবা WhatsApp-এ যোগাযোগ করুন: 01356149398

❤️ ZERO POINT FF
বিশ্বাসই আমাদের শক্তি।`
  },
  {
    id: "ff_direct_22",
    code: "FF-122",
    title: "🔥 ৭ বছরের পুরাতন (7 YEARS OLD) প্রিমিয়াম অ্যাকাউন্ট! | Lv.75 • 6 Evo • Prime 5 • মাত্র ৪,৫০০ টাকা! | ZERO POINT FF",
    level: 75,
    evo: 6,
    emotes: 76,
    primeLevel: 5,
    price: 4500,
    image: "/assets/aistudio/WhatsApp_Image_2026-12-23_at_1.36.02_PM_e181885b.jpeg",
    images: [
      "/assets/aistudio/WhatsApp_Image_2026-12-23_at_1.36.02_PM_e181885b.jpeg",
      "/assets/aistudio/WhatsApp_Image_2026-12-23_at_1.36.30_PM_684a3cd4.jpeg",
      "/assets/aistudio/WhatsApp_Image_2026-12-23_at_1.36.16_PM_61eb7f2d.jpeg",
      "/assets/aistudio/WhatsApp_Image_2026-12-23_at_1.36.31_PM_e807b033.jpeg",
      "/assets/aistudio/WhatsApp_Image_2026-12-23_at_1.36.32_PM_39608d71.jpeg",
      "/assets/aistudio/WhatsApp_Image_2026-12-23_at_1.36.11_PM_bb3bd3e1.jpeg",
      "/assets/aistudio/WhatsApp_Image_2026-12-23_at_1.36.13_PM_5d74643a.jpeg",
      "/assets/aistudio/WhatsApp_Image_2026-12-23_at_1.36.33_PM_850e56a7.jpeg",
      "/assets/aistudio/WhatsApp_Image_2026-12-23_at_1.36.34_PM_18b41e76.jpeg",
      "/assets/aistudio/WhatsApp_Image_2026-12-23_at_1.36.35_PM_04ac6780.jpeg",
      "/assets/aistudio/WhatsApp_Image_2026-12-23_at_1.36.36_PM_36b26d70.jpeg",
      "/assets/aistudio/WhatsApp_Image_2026-12-23_at_1.36.37_PM_a9ac275f.jpeg",
      "/assets/aistudio/WhatsApp_Image_2026-12-23_at_1.36.39_PM_63d29e38.jpeg",
      "/assets/aistudio/WhatsApp_Image_2026-12-23_at_1.36.39_PM__1__909e6674.jpeg",
      "/assets/aistudio/WhatsApp_Image_2026-12-23_at_1.36.41_PM_7f60207f.jpeg",
      "/assets/aistudio/WhatsApp_Image_2026-12-23_at_1.36.42_PM_28fe7fb3.jpeg",
      "/assets/aistudio/WhatsApp_Image_2026-12-23_at_1.36.44_PM_8a586d70.jpeg",
      "/assets/aistudio/WhatsApp_Image_2026-12-23_at_1.36.24_PM_2b103f62.jpeg",
      "/assets/aistudio/WhatsApp_Image_2026-12-23_at_1.36.49_PM_cfba7b28.jpeg",
      "/assets/aistudio/WhatsApp_Image_2026-12-23_at_1.36.03_PM_b4a439eb.jpeg",
      "/assets/aistudio/WhatsApp_Image_2026-12-23_at_1.36.07_PM_56b0c287.jpeg",
      "/assets/aistudio/WhatsApp_Image_2026-12-23_at_1.36.10_PM_d0990b9d.jpeg",
      "/assets/aistudio/WhatsApp_Image_2026-12-23_at_1.36.48_PM_bb629d0c.jpeg"
    ],
    sold: false,
    status: "available",
    server: "Bangladesh",
    featured: true,
    description: `🔥 আসসালামু আলাইকুম ❤️
যারা আসল পুরাতন (OLD ACCOUNT) Free Fire আইডি খুঁজছেন, তাদের জন্য দারুণ সুযোগ! মাত্র ৪,৫০০ টাকায় পাচ্ছেন ৭ বছরের পুরাতন (7 YEARS OLD) প্রিমিয়াম অ্যাকাউন্ট!

🏆 প্রধান হাইলাইট: ৭ বছরের পুরাতন (7 YEARS OLD) অ্যাকাউন্ট!
✅ প্রোফাইলে 7 YEARS OLD ব্যাজ যুক্ত (অনেক রেয়ার পুরাতন আইডি)
✅ Account Code: FF-122
✅ UID: 1162611280
✅ In-Game Name: ♛TGR×Hosen♛
✅ Level: 75 | Likes: 15,676+
✅ Diamonds: 646+ | Gold: 89,093
✅ CS Rank: S40 (3★) | 25 Heroic Emblem | Rusher 2

👑 Prime & Membership:
💎 Prime Level: 5 (58,070/60,000 — Prime 6 থেকে মাত্র ১,৯৩০ ডায়মন্ড দূরে; মেম্বারশিপ স্ক্রিনশটে 58,170/60,000)
📅 Monthly Membership: অ্যাক্টিভ আছে (স্ক্রিনশট অনুযায়ী ৩৮ দিন ৬ ঘণ্টা বাকি)

🔫 ওয়েপন গ্যালারি (মোট ৫০৯টি স্কিন):
🔥 ৬টি Artifact / Evo গান (১টি Lv.4 + ৫টি Lv.3)
⚡ ৮৯টি Mythic স্কিন
⚡ ১৪২টি Epic স্কিন
⚡ ২৬০টি Rare স্কিন
⚡ ১২টি Uncommon স্কিন

👕 ভল্ট ও ওল্ড রেয়ার কালেকশন:
✔️ ১৯১টি Outfits | ২১৩টি Hair | ১৬৪টি Masks | ৪৫টি Facepaint
✔️ ৩৯৫টি Tops | ২৯২টি Bottoms | ২৫৪টি Shoes | ৪টি Others
✔️ ওল্ড রেয়ার আইটেম: Old Man's Mask (সাদা দাড়ি), Season 10 Gold Shirt, 1st Edition, Bunny, Modern Jazz Shoes
✔️ জনপ্রিয় কোলাবরেশন: Blue Lock, Jujutsu Kaisen, Naruto Shippuden, Demon Slayer

🎭 ইমোট, অ্যানিমেশন ও ফিনিশার:
✔️ ৭৬টি ইমোট (Drum Jam, Cobra Bike, Flag, CR7, Booyah ইত্যাদি)
✔️ ৭টি Arrival Animation (Cosmic Ruler, Jujutsu Kaisen, Naruto Nine-Tails, Lamborghini ইত্যাদি)
✔️ ২টি Finishing Move / Posture (Pride Judgment equipped)
✔️ ১টি Skill Skin
✔️ আকর্ষণীয় গ্লুওয়াল কালেকশন (Demon Slayer, 7th Anniversary ও আরও অনেক)

📸 মোট ২৩টি আসল স্ক্রিনশট সংযুক্ত আছে — প্রতিটি ডিটেইল দেখে নিতে পারবেন।

💰 দাম মাত্র: ৪,৫০০ টাকা!
📩 আগ্রহীরা এখনই অর্ডার করুন অথবা WhatsApp-এ যোগাযোগ করুন: 01356149398

❤️ ZERO POINT FF
বিশ্বাসই আমাদের শক্তি।`
  },
  {
    id: "ff_direct_21",
    code: "FF-121",
    title: "🔥 ৫টি EVO MAX + ১৮টি EVO | ৭২০ দিন+ মেম্বারশিপ | মাত্র ১০,৫০০ টাকায় সুপার অ্যাকাউন্ট! 😍 | ZERO POINT FF",
    level: 73,
    evo: 18,
    emotes: 83,
    primeLevel: 6,
    price: 10500,
    image: "/assets/aistudio/file_0000000003488211908579c49215284e_171e36a8.png",
    images: ["/assets/aistudio/file_0000000003488211908579c49215284e_171e36a8.png"],
    videoUrl: "/assets/aistudio/VID-20261208-WA0037_910a07f5.mp4",
    videoType: "direct",
    sold: false,
    server: "Bangladesh",
    description: `🔥 আসসালামু আলাইকুম ❤️
মাত্র ১০,৫০০ টাকায় পেয়ে যাচ্ছেন দুর্দান্ত একটি Free Fire অ্যাকাউন্ট! 😍

👑 অ্যাকাউন্টের বিশেষত্ব:
🔥 ৫টি Evo Max
⚡ ১৮টি Evo রয়েছে
📅 ৭২০ দিন+
💎 মাসিক ও সাপ্তাহিক মেম্বারশিপ
🎮 লেভেল ৭৩
👍 ১৩,২৭০ লাইক

💰 দাম মাত্র ১০,৫০০ টাকা!
📩 আগ্রহীরা ইনবক্স করুন অথবা WhatsApp-এ যোগাযোগ করুন।

❤️ ZERO POINT FF
বিশ্বাসই আমাদের শক্তি।`,
    featured: true
  },
  {
    id: "ff_direct_20",
    code: "FF-120",
    title: "🔥 একদম পারফেক্ট FF আইডি | MP40 MAX + M4A1 Lv.6 | Prime 6 | মাত্র ২,৯৯৯৳",
    level: 63,
    evo: 6,
    emotes: 49,
    price: 2999,
    image: "/assets/aistudio/file_00000000a7648211950924d997d9cc78_c8fa70b8.png",
    images: ["/assets/aistudio/file_00000000a7648211950924d997d9cc78_c8fa70b8.png"],
    videoUrl: "/assets/aistudio/VID-20261112-WA0018_dcb3e06d.mp4",
    videoType: "direct",
    sold: false,
    loginMethod: "Gmail",
    server: "Bangladesh",
    description: `🔥 একদম পারফেক্ট FREE FIRE একাউন্ট ফর সেল 🔥

✅ Account Code: FF-120
✅ Account Level: 63
👑 Prime Level: 6 (Points: 87,274)
👍 Likes: 12,557+
🏆 BR-Rank: Heroic Emblem | CS-Rank: Master
🆔 UID: 2250195823

🔫 ইভো গান কালেকশন (মোট ৬টি):
✔️ MP40 Predatory Cobra — MAX (Level 7) 🔥
✔️ M4A1 Infernal Draco — Level 6 ⚡
✔️ Thompson Cindered Colossus — Level 5
✔️ UMP Booyah Day — Level 4
✔️ SCAR Megalodon Alpha — Level 2
✔️ FAMAS Black Lava — Level 2

✨ অন্যান্য বিশেষ স্কিন ও কালেকশন:
✔️ AWM Bamboo Warrior
✔️ M1887 Solaris Burst
✔️ ৩টি ফিস্ট স্কিন (Ninjutsu Theme ইত্যাদি)
✔️ ১৯টি গ্লুওয়াল স্কিন (Electro Burn, Astral Twinstars ইত্যাদি)

👕 ভল্ট ও ফ্যাশন কালেকশন:
✔️ Hare of Despair (রেয়ার বান্নি হেড/মাস্ক)
✔️ আর্জেন্টিনা ফুটবল জার্সি #10
✔️ Grim Hayman
✔️ Megumi Fushiguro B
✔️ Jagged Grin & Galactic Spaceboongy
✔️ ৪৯+ পপুলার ইমোট (LOL, Sholay, Cobra, Money Heist ইত্যাদি)

💰 Price: মাত্র ২,৯৯৯ টাকা (2,999 ৳)
🛡️ ১০০% নিরাপদ ও সম্পূর্ণ ভেরিফায়েড আইডি
⚡ ইনস্ট্যান্ট ডেলিভারি

📩 আইডিটি নিতে সরাসরি Order করুন অথবা ZERO POINT FF-এর WhatsApp-এ যোগাযোগ করুন।`,
    featured: true
  },
  {
    id: "ff_direct_19",
    code: "FF-119",
    title: "🔥 Premium Free Fire ID | Level 72 | Prime 7 | Max 3 | মাত্র ৯,০০০ টাকা!",
    level: 72,
    evo: 3,
    emotes: 57,
    price: 9000,
    image: "/assets/aistudio/file_00000000be8081f5843c772cf28dbf37_9b4cfd54.png",
    images: ["/assets/aistudio/file_00000000be8081f5843c772cf28dbf37_9b4cfd54.png"],
    videoUrl: "/assets/aistudio/VID-20261109-WA0019_1fafba86.mp4",
    videoType: "direct",
    sold: false,
    loginMethod: "Gmail",
    server: "Bangladesh",
    description: `🔥 PREMIUM FREE FIRE ACCOUNT FOR SALE 🔥

✅ Account Level: 72
👑 Prime Level: 7
🔫 Evo Max: 3
🎨 Coloration: Available
❤️ Love Mode: Available
💎 Profile Mode: Available
📊 Level Screen: Available
👑 Prime Level Screen: Available

✨ অ্যাকাউন্টের বিশেষ আকর্ষণ:
✔️ সুন্দর ও আকর্ষণীয় প্রোফাইল
✔️ Love Mode
✔️ Profile Mode
✔️ Level Screen
✔️ Prime Level Screen

💰 Price: 9,000 BDT

📩 অ্যাকাউন্টটি নিতে যোগাযোগ করুন ZERO POINT FF-এর WhatsApp-এ।

🔥 ZERO POINT FF – Trusted Free Fire Marketplace`,
    featured: true
  },
  {
    id: "ff_direct_18",
    code: "FF-118",
    title: "🔥 Premium Free Fire ID | 5 Max Evo | Prime 7 | মাত্র ১৪,০০০৳",
    level: 75,
    evo: 5,
    emotes: 80,
    price: 14000,
    image: "/assets/aistudio/file_000000001ad0820abf711107dad18337_25b093ea.png",
    images: ["/assets/aistudio/file_000000001ad0820abf711107dad18337_25b093ea.png"],
    videoUrl: "/assets/aistudio/VID-20261109-WA0001_9be6bdaa.mp4",
    videoType: "direct",
    sold: false,
    loginMethod: "Gmail",
    server: "Bangladesh",
    description: `🔥 PREMIUM FREE FIRE ACCOUNT FOR SALE 🔥

👑 Max Evo: ৫টি
💎 Prime Level: ৭
🌍 Server: Bangladesh

✨ আকর্ষণীয় কালেকশনসহ একটি প্রিমিয়াম Free Fire ID।

💰 Selling Price: ১৪,০০০ টাকা

✅ 100% Trusted
✅ Honest Business
✅ বিস্তারিত জানতে যোগাযোগ করুন।

🔥 ZERO POINT FF – Trusted Free Fire ID Marketplace ❤️`,
    featured: true
  },
  {
    id: "ff_direct_17",
    code: "FF-117",
    title: "🔥 FREE FIRE PREMIUM ACCOUNT | 2 MAX EVO GUN | 97K+ DIAMOND SPENT | ৳7,000 🔥",
    level: 77,
    evo: 2,
    emotes: 68,
    price: 7000,
    image: "/assets/aistudio/file_00000000db6c8211abec058c6fe92652_635b10b2.png",
    images: ["/assets/aistudio/file_00000000db6c8211abec058c6fe92652_635b10b2.png"],
    videoUrl: "/assets/aistudio/VID-20261109-WA0000_ecdd8636.mp4",
    videoType: "direct",
    sold: false,
    loginMethod: "Gmail",
    server: "BD / South Asia",
    description: `👑 PREMIUM FREE FIRE ACCOUNT FOR SALE

🔥 Account Information:

- Account Level: 77
- Prime Level: স্ক্রিনশটে Prime 4 দেখা যাচ্ছে
- Evo Gun Max: 2টি
- Diamond Spent: 97,000+
- Server: Screenshot অনুযায়ী
- Price: 7,000 BDT

💎 Special Highlights:

- 2 Max Evo Guns
- 97K+ Diamond Spending
- Premium Account Collection
- Attractive Profile & Rare Items

💰 Selling Price: ৳7,000

📩 আগ্রহী হলে বিস্তারিত জানতে যোগাযোগ করুন।

❤️ ZERO POINT FF — Trusted Free Fire ID Buy & Sell.`,
    featured: true
  },
  {
    id: "ff_direct_16",
    code: "FF-116",
    title: "🔥 মাত্র ২৫০০ টাকায় Free Fire Account Sale! 😍 | প্রিমিয়াম কালেকশন | ZERO POINT FF",
    level: 72,
    evo: 3,
    emotes: 35,
    price: 2500,
    image: "/assets/aistudio/file_00000000117c8211aa8061a2dd17ae81_6ab82ae1.png",
    images: ["/assets/aistudio/file_00000000117c8211aa8061a2dd17ae81_6ab82ae1.png"],
    videoUrl: "/assets/aistudio/VID-20261108-WA0030_76687de2.mp4",
    videoType: "direct",
    sold: false,
    loginMethod: "Gmail",
    server: "BD / South Asia",
    description: `🔥 Free Fire Account মাত্র ২৫০০ টাকা!

বর্তমান মূল্য মাত্র ২,৫০০ টাকা! ✅

যারা কম বাজেটে ভালো একটি Free Fire Account নিতে চাচ্ছেন, তাদের জন্য দারুণ সুযোগ। ❤️

📌 অ্যাকাউন্টের বিস্তারিত দেখতে ভিডিওটি সম্পূর্ণ দেখুন।

🔥 Current Price: 2500৳

📲 যোগাযোগ ও অর্ডার:
WhatsApp: 01356149398`,
    featured: true
  },
  {
    id: "ff_yt_15",
    code: "FF-115",
    title: "এত কম দামে এমন FF আইডি ১৭০০০! 😱 Prime 8 + 655+ Dress + 170+ Emote 🔥 Free Fire ID Sale!",
    level: 76,
    evo: 8,
    emotes: 170,
    price: 17000,
    image: "https://i.ytimg.com/vi/MVVPBXac3mE/maxresdefault.jpg",
    images: ["https://i.ytimg.com/vi/MVVPBXac3mE/maxresdefault.jpg", accountOneImg, accountTwoImg, accountThreeImg],
    videoUrl: "https://youtu.be/MVVPBXac3mE?si=Y1AGkhvG6ESN39gw",
    videoType: "youtube",
    sold: false,
    loginMethod: "Gmail",
    server: "BD / South Asia",
    description: "এত কম দামে এমন ভিআইপি FF আইডি মাত্র ১৭,০০০ টাকায়! প্রাইম ৮, ৬৫৫+ ড্রেস কালেকশন এবং ১৭০+ ইমোট। ফুল ইনভেন্টরি ও গেমপ্লে ভিডিও দেখতে প্লে বাটনে ক্লিক করুন। ১০০% ফ্রেশ জিমেইল লগইন এবং নিরাপদ ইনস্ট্যান্ট ডেলিভারি।",
    featured: true
  },
  {
    id: "ff_yt_14",
    code: "FF-114",
    title: "😱 ৭৫০০ টাকার Free Fire ID-তে কী কী আছে? 🔥 Full Inventory Tour | Rare Outfit & Gun Skin Collection",
    level: 73,
    evo: 4,
    emotes: 60,
    price: 7500,
    image: "https://i.ytimg.com/vi/_B6wziw5Sss/maxresdefault.jpg",
    images: ["https://i.ytimg.com/vi/_B6wziw5Sss/maxresdefault.jpg", accountOneImg, accountTwoImg, accountThreeImg],
    videoUrl: "https://youtu.be/_B6wziw5Sss?si=uHQamCiUFPbPyHy9",
    videoType: "youtube",
    sold: false,
    loginMethod: "Gmail",
    server: "BD / South Asia",
    description: "৭৫০০ টাকার ফুল ভিআইপি আইডি ইনভেন্টরি ট্যুর! ৪টি প্রিমিয়াম ইভো গান, রেয়ার আউটফিট, পুরোনো সিজনের বান্ডেল ও গান স্কিন কালেকশন। সম্পূর্ণ রিভিউ ও গেমপ্লে ভিডিও দেখতে প্লে বাটনে ক্লিক করুন। ১০০% ফ্রেশ জিমেইল লগইন এবং নিরাপদ ডেলিভারি।",
    featured: true
  },
  {
    id: "ff_yt_13",
    code: "FF-113",
    title: "🔥 Level 74 Free Fire ID Review 😱 | 14K+ Likes | Evo Gun, Rare Outfit & Emote Collection! 10500Tk",
    level: 74,
    evo: 4,
    emotes: 65,
    price: 10500,
    image: "https://i.ytimg.com/vi/CzMA3IsE10g/maxresdefault.jpg",
    images: ["https://i.ytimg.com/vi/CzMA3IsE10g/maxresdefault.jpg", accountOneImg, accountTwoImg, accountThreeImg],
    videoUrl: "https://youtu.be/CzMA3IsE10g?si=_Yxw4HdFVCS63DMp",
    videoType: "youtube",
    sold: false,
    loginMethod: "Gmail",
    server: "BD / South Asia",
    description: "লেভেল ৭৪ ফুল ভিআইপি আইডি কালেকশন! ১৪K+ লাইক, প্রিমিয়াম ইভো গান, রেয়ার আউটফিট ও ইমোট কালেকশন মাত্র ১০,৫০০ টাকায়। সম্পূর্ণ গেমপ্লে ও রিভিউ ভিডিও দেখতে প্লে বাটনে ক্লিক করুন। ১০০% ফ্রেশ জিমেইল লগইন এবং নিরাপদ ডেলিভারি।",
    featured: true
  },
  {
    id: "ff_yt_12",
    code: "FF-112",
    title: "মাত্র ৭,৫০০ টাকায় Almost 3 MAX FF আইডি! 🔥 এত সুন্দর কালেকশন মিস করবেন না 😱",
    level: 72,
    evo: 3,
    emotes: 58,
    price: 7500,
    image: "https://i.ytimg.com/vi/caKwS-zFiLk/maxresdefault.jpg",
    images: ["https://i.ytimg.com/vi/caKwS-zFiLk/maxresdefault.jpg", accountOneImg, accountTwoImg, accountThreeImg],
    videoUrl: "https://youtu.be/caKwS-zFiLk?si=7-KQdZRTNiiFxLuP",
    videoType: "youtube",
    sold: false,
    loginMethod: "Gmail",
    server: "BD / South Asia",
    description: "মাত্র ৭,৫০০ টাকায় Almost 3 MAX FF আইডি! 🔥 জিরো পয়েন্ট ব্যাকআপ চ্যানেলের স্পেশাল আইডি। অসাধারণ বান্ডেল ও গান কালেকশন। সম্পূর্ণ গেমপ্লে ও কালেকশন ভিডিও দেখতে প্লে বাটনে ক্লিক করুন। ১০০% ফ্রেশ জিমেইল লগইন এবং নিরাপদ ডেলিভারি।",
    featured: true
  },
  {
    id: "ff_yt_11",
    code: "FF-111",
    title: "মাত্র ৬০০০ টাকায় ১টি EVO MAX + ১টি EVO Lv.6! 😱🔥 এমন FF ID মিস করবেন না!",
    level: 71,
    evo: 2,
    emotes: 54,
    price: 6000,
    image: "https://i.ytimg.com/vi/dTYGE4BObXA/maxresdefault.jpg",
    images: ["https://i.ytimg.com/vi/dTYGE4BObXA/maxresdefault.jpg", accountOneImg, accountTwoImg, accountThreeImg],
    videoUrl: "https://youtu.be/dTYGE4BObXA?si=213cUtEwTYa20PVu",
    videoType: "youtube",
    sold: false,
    loginMethod: "Gmail",
    server: "BD / South Asia",
    description: "মাত্র ৬০০০ টাকায় ১টি ইভো গান MAX + ১টি ইভো গান লেভেল ৬! ফুল কালেকশন ও গেমপ্লে ভিডিও দেখতে প্লে বাটনে ক্লিক করুন। ১০০% ফ্রেশ জিমেইল লগইন এবং দ্রুত নিরাপদ ডেলিভারি।",
    featured: true
  },
  {
    id: "ff_yt_10",
    code: "FF-110",
    title: "এত সুন্দর কালেকশন মাত্র ১,৫০০ টাকায়! 🔥",
    level: 68,
    evo: 3,
    emotes: 45,
    price: 1500,
    image: "https://i.ytimg.com/vi/s2rGOlTlbKw/maxresdefault.jpg",
    images: ["https://i.ytimg.com/vi/s2rGOlTlbKw/maxresdefault.jpg", accountOneImg, accountTwoImg, accountThreeImg],
    videoUrl: "https://youtu.be/s2rGOlTlbKw?si=UdCUce01YjfQN2aT",
    videoType: "youtube",
    sold: false,
    loginMethod: "Gmail",
    server: "BD / South Asia",
    description: "এত সুন্দর কালেকশন মাত্র ১,৫০০ টাকায়! 🔥 জিরো পয়েন্ট ব্যাকআপ চ্যানেলের স্পেশাল আইডি। সম্পূর্ণ কালেকশন ও গেমপ্লে ভিডিও দেখতে প্লে বাটনে ক্লিক করুন। ১০০% ফ্রেশ জিমেইল লগইন এবং দ্রুত নিরাপদ ডেলিভারি।",
    featured: true
  },
  {
    id: "ff_yt_1",
    code: "FF-101",
    title: "৩টা Evo Gun MAX + Golden Profile 🔥 মাত্র ৮০০০ টাকা!",
    level: 73,
    evo: 3,
    emotes: 52,
    price: 8000,
    image: "https://i.ytimg.com/vi/a3HYuOd9p7c/maxresdefault.jpg",
    images: ["https://i.ytimg.com/vi/a3HYuOd9p7c/maxresdefault.jpg", accountOneImg, accountTwoImg],
    videoUrl: "https://youtu.be/a3HYuOd9p7c",
    videoType: "youtube",
    sold: false,
    loginMethod: "Gmail",
    server: "BD / South Asia",
    description: "৩টি Evo Gun MAX সহ গোল্ডেন প্রোফাইল আইডি। ফুল কালেকশন ও গেমপ্লে ভিডিও দেখতে প্লে বাটনে ক্লিক করুন। ১০০% ফ্রেশ জিমেইল লগইন এবং দ্রুত নিরাপদ ডেলিভারি।",
    featured: true
  },
  {
    id: "ff_yt_2",
    code: "FF-102",
    title: "🚀 ৪টি ইভো গান ম্যাক্স 😳 মাত্র ৫৫০০ টাকায় ফুল প্রিমিয়াম FF ID!",
    level: 72,
    evo: 4,
    emotes: 56,
    price: 5500,
    image: "https://i.ytimg.com/vi/lS4VSxHX7Fc/maxresdefault.jpg",
    images: ["https://i.ytimg.com/vi/lS4VSxHX7Fc/maxresdefault.jpg", accountTwoImg, accountThreeImg],
    videoUrl: "https://youtu.be/lS4VSxHX7Fc",
    videoType: "youtube",
    sold: true,
    loginMethod: "Facebook",
    server: "BD / South Asia",
    description: "৪টি ইভো গান ম্যাক্স লেভেল। পুরোনো সিজনের রেয়ার বান্ডেল ও লোল ইমোট সহ ফুল প্রিমিয়াম ফ্রি ফায়ার একাউন্ট। ১০০% নিরাপদ ও ভেরিফায়েড।",
    featured: true
  },
  {
    id: "ff_yt_3",
    code: "FF-103",
    title: "👑 Female Rare ID Sale 🔥 ৪টি ইভো গান MAX + ৬৪০+ ড্রেস 😱",
    level: 78,
    evo: 4,
    emotes: 62,
    price: 15500,
    image: "https://i.ytimg.com/vi/1F1Wtz6bKBw/maxresdefault.jpg",
    images: ["https://i.ytimg.com/vi/1F1Wtz6bKBw/maxresdefault.jpg", accountThreeImg, accountOneImg],
    videoUrl: "https://youtu.be/1F1Wtz6bKBw",
    videoType: "youtube",
    sold: false,
    loginMethod: "Gmail (2-Step Off)",
    server: "BD / South Asia",
    description: "ফিমেল রেয়ার আইডি কালেকশন! ৪টি ইভো গান ম্যাক্স, ৭৮ লেভেল এবং ৬৪০টির বেশি আনলকড বান্ডেল/ড্রেস। মাত্র ১৫৫০০ টাকায় প্রিমিয়াম ভিআইপি কালেকশন আইডি।",
    featured: true
  },
  {
    id: "ff_yt_4",
    code: "FF-104",
    title: "😱 ১৪ EVO GUN MAX + ৮০ LEVEL আইডি 🔥 মাত্র ৪৫৫০০ টাকায়!",
    level: 80,
    evo: 14,
    emotes: 85,
    price: 45500,
    image: "https://i.ytimg.com/vi/D8oXFfYoOqs/maxresdefault.jpg",
    images: ["https://i.ytimg.com/vi/D8oXFfYoOqs/maxresdefault.jpg", accountOneImg, accountThreeImg],
    videoUrl: "https://youtu.be/D8oXFfYoOqs",
    videoType: "youtube",
    sold: false,
    loginMethod: "Gmail",
    server: "BD / South Asia",
    description: "১৪টি ইভো গান ম্যাক্স এবং লেভেল ৮০ সুপার ভিআইপি একাউন্ট। মাস্টার টায়ার ও ফুল প্রোফাইল ভেরিফায়েড। সর্বোচ্চ লেভেলের আইডি।",
    featured: true
  },
  {
    id: "ff_yt_5",
    code: "FF-105",
    title: "🔥 কোবরা ম্যাক্স ৬৯ লেভেল আইডি মাত্র ৩৩০০ টাকায়! 😱 Premium Evo Account",
    level: 69,
    evo: 3,
    emotes: 48,
    price: 3300,
    image: "https://i.ytimg.com/vi/mZueY914_yw/maxresdefault.jpg",
    images: ["https://i.ytimg.com/vi/mZueY914_yw/maxresdefault.jpg", accountTwoImg, accountOneImg],
    videoUrl: "https://youtu.be/mZueY914_yw",
    videoType: "youtube",
    sold: false,
    loginMethod: "Gmail",
    server: "BD / South Asia",
    description: "কোবরা MP40 ম্যাক্স, ৬৯ লেভেল, বাজেটের মধ্যে অসাধারণ একটি ইভো গান কালেকশন একাউন্ট। ১০০% ফ্রেশ আইডি।",
    featured: true
  },
  {
    id: "ff_yt_6",
    code: "FF-106",
    title: "Free Fire ID Sell BD 3000 Tk taka || Free fire id sell Low  Price in Bangladesh 2026",
    level: 68,
    evo: 3,
    emotes: 42,
    price: 3000,
    image: "https://i.ytimg.com/vi/DHoWHYBFO-Q/maxresdefault.jpg",
    images: ["https://i.ytimg.com/vi/DHoWHYBFO-Q/maxresdefault.jpg", accountOneImg, accountTwoImg],
    videoUrl: "https://youtu.be/DHoWHYBFO-Q",
    videoType: "youtube",
    sold: true,
    loginMethod: "Gmail",
    server: "BD / South Asia",
    description: "Free Fire ID Sell BD 3000 Tk taka || Free fire id sell Low  Price in Bangladesh 2026। সম্পূর্ণ গেমপ্লে ও কালেকশন ভিডিও দেখতে প্লে বাটনে ক্লিক করুন। ১০০% ফ্রেশ জিমেইল লগইন এবং নিরাপদ ডেলিভারি।",
    featured: true
  },
  {
    id: "ff_yt_7",
    code: "FF-107",
    title: "ff id sell bd 2700 tk today | ff id seller bd | free fire id sell bd | ff id sale bd low price",
    level: 66,
    evo: 2,
    emotes: 38,
    price: 2700,
    image: "https://i.ytimg.com/vi/RcqwUjVZ028/maxresdefault.jpg",
    images: ["https://i.ytimg.com/vi/RcqwUjVZ028/maxresdefault.jpg", accountTwoImg, accountThreeImg],
    videoUrl: "https://youtu.be/RcqwUjVZ028",
    videoType: "youtube",
    sold: true,
    loginMethod: "Facebook / Gmail",
    server: "BD / South Asia",
    description: "ff id sell bd 2700 tk today | ff id seller bd | free fire id sell bd | ff id sale bd low price। ফুল কালেকশন রিভিউ দেখতে প্লে বাটনে চাপুন। ১০০% ভেরিফায়েড ফ্রি ফায়ার একাউন্ট।",
    featured: true
  },
  {
    id: "ff_yt_8",
    code: "FF-108",
    title: "free fire id sell bd 4500 tk today || 4500 taka ff id sell bd || ff id seller || ff id sale bd 2026",
    level: 71,
    evo: 4,
    emotes: 50,
    price: 4500,
    image: "https://i.ytimg.com/vi/HjUt1UmSCCw/hqdefault.jpg",
    images: ["https://i.ytimg.com/vi/HjUt1UmSCCw/hqdefault.jpg", accountThreeImg, accountOneImg],
    videoUrl: "https://youtu.be/HjUt1UmSCCw",
    videoType: "youtube",
    sold: true,
    loginMethod: "Gmail",
    server: "BD / South Asia",
    description: "free fire id sell bd 4500 tk today || 4500 taka ff id sell bd || ff id seller || ff id sale bd 2026। আকর্ষণীয় ইভো ও বান্ডেল কালেকশন। ১০০% ভেরিফায়েড ও নিরাপদ ডিল।",
    featured: true
  },
  {
    id: "ff_yt_9",
    code: "FF-109",
    title: "Free Fire ID Sell BD 1000 Tk taka || free fire id sell Low  Price in Bangladesh 2026",
    level: 60,
    evo: 1,
    emotes: 25,
    price: 1000,
    image: "https://i.ytimg.com/vi/C3Ypmfotwu4/maxresdefault.jpg",
    images: ["https://i.ytimg.com/vi/C3Ypmfotwu4/maxresdefault.jpg", accountOneImg, accountTwoImg],
    videoUrl: "https://youtu.be/C3Ypmfotwu4",
    videoType: "youtube",
    sold: true,
    loginMethod: "Gmail",
    server: "BD / South Asia",
    description: "Free Fire ID Sell BD 1000 Tk taka || free fire id sell Low  Price in Bangladesh 2026। মাত্র ১০০০ টাকায় বাজেট ফ্রেন্ডলি ফ্রেশ ফ্রি ফায়ার একাউন্ট। ফুল রিভিউ দেখুন।",
    featured: true
  }
];

export const initialReviews: Review[] = [
  { id: "rev_1", name: "তানভীর হাসান", text: "পেমেন্ট করার মাত্র ৫ মিনিটের মধ্যে আইডি পেয়ে গেছি। ১০০% ট্রাস্টেড ভাই!", rating: 5, approved: true, date: "আজকে" },
  { id: "rev_2", name: "রাকিবুল ইসলাম", text: "অসাধারণ সার্ভিস। কোনো ঝামেলা ছাড়াই আইডি লগইন করতে পেরেছি।", rating: 5, approved: true, date: "গতকাল" },
  { id: "rev_3", name: "সাকিব আহমেদ", text: "জিরো পয়েন্ট এফএফ এর সার্ভিস সত্যি অনেক ফাস্ট। ধন্যবাদ ভাই!", rating: 5, approved: true, date: "২ দিন আগে" },
  { id: "rev_4", name: "মেহেদী হাসান", text: "প্রথমে একটু ভয় পাচ্ছিলাম, তবে আইডি পাওয়ার পর বিশ্বাস হয়ে গেলো।", rating: 5, approved: true, date: "৩ দিন আগে" },
  { id: "rev_5", name: "আরিফ হোসেন", text: "লেভেল ৭২ আইডি কিনলাম, যেমন দেখিয়েছে ঠিক তেমনই।", rating: 5, approved: true, date: "৪ দিন আগে" },
  { id: "rev_6", name: "ফাহিম মাহমুদ", text: "Send Money করার পরই হোয়াটসঅ্যাপে সাথে সাথে রেসপন্স পেয়েছি।", rating: 5, approved: true, date: "৫ দিন আগে" },
  { id: "rev_7", name: "রিফাত ইসলাম", text: "অনেক কম দামে ইভো গান ওয়ালা আইডি পাইলাম। সেরা শপ!", rating: 5, approved: true, date: "৬ দিন আগে" },
  { id: "rev_8", name: "নাঈম খান", text: "Trusted seller. Anyone can deal without any doubt.", rating: 5, approved: true, date: "১ সপ্তাহ আগে" },
  { id: "rev_9", name: "শামীম রেজা", text: "আমার দেখা সেরা ফ্রি ফায়ার আইডি সেলার। খুব ভালো ব্যবহার।", rating: 5, approved: true, date: "১ সপ্তাহ আগে" },
  { id: "rev_10", name: "হাসান আলী", text: "কোড দেওয়ার পর সাথে সাথে ফুল অ্যাক্সেস পেয়েছি।", rating: 5, approved: true, date: "১ সপ্তাহ আগে" },
  { id: "rev_11", name: "জুবায়ের আহমেদ", text: "কাস্টমার সাপোর্ট খুব হেল্পফুল, দ্রুত ডেলিভারি পেয়েছি।", rating: 5, approved: true, date: "১ সপ্তাহ আগে" },
  { id: "rev_12", name: "ইমরান খান", text: "নগদে পেমেন্ট করছিলাম, সাথে সাথে কনফার্মেশন পেয়ে গেলাম।", rating: 5, approved: true, date: "২ সপ্তাহ আগে" },
  { id: "rev_13", name: "সুমন সরকার", text: "আইডি ফুল ফ্রেশ। কোন টু-স্টেপ ইস্যু ছিল না।", rating: 5, approved: true, date: "২ সপ্তাহ আগে" },
  { id: "rev_14", name: "আল আমিন", text: "ভাইয়ের ব্যবহার এক কথায় অসাধারণ। নির্ভয়ে নিতে পারেন।", rating: 5, approved: true, date: "২ সপ্তাহ আগে" },
  { id: "rev_15", name: "শাহাদাত হোসেন", text: "ধন্যবাদ জিরো পয়েন্ট ভাই। ড্রাকো একে ম্যাক্স পাইলাম!", rating: 5, approved: true, date: "২ সপ্তাহ আগে" },
  { id: "rev_16", name: "কামরুল ইসলাম", text: "অর্ডার করার ১০ মিনিটের মাথায় হোয়াটসঅ্যাপে ডিটেইলস পাইছি।", rating: 5, approved: true, date: "২ সপ্তাহ আগে" },
  { id: "rev_17", name: "মাহমুদুল হক", text: "অনেক বিশ্বস্ত, বন্ধুদেরও এখান থেকে আইডি নিতে বলব।", rating: 5, approved: true, date: "৩ সপ্তাহ আগে" },
  { id: "rev_18", name: "সাদ্দাম হোসেন", text: "বিকাশ পেমেন্ট কনফার্ম হওয়া মাত্রই আইডি বুঝিয়ে দিয়েছে।", rating: 5, approved: true, date: "৩ সপ্তাহ আগে" },
  { id: "rev_19", name: "তৌহিদুর রহমান", text: "আইডি অনেক পছন্দ হইছে, প্রাইস অনুযায়ী একদম পারফেক্ট।", rating: 5, approved: true, date: "৩ সপ্তাহ আগে" },
  { id: "rev_20", name: "সোহেল রানা", text: "সরাসরি এডমিন ভাই ডিল হ্যান্ডেল করেছেন, কোনো রিস্ক নেই।", rating: 5, approved: true, date: "৩ সপ্তাহ আগে" },
  { id: "rev_21", name: "অপু চক্রবর্তী", text: "অনলাইনে এতো নিরাপদ সার্ভিস আশা করিনি। গ্রেট জব ভাই!", rating: 5, approved: true, date: "৩ সপ্তাহ আগে" },
  { id: "rev_22", name: "সায়মন আহমেদ", text: "সব ইমোট আর গান স্কিন ঠিকঠাক ছিল। ধন্যবাদ।", rating: 5, approved: true, date: "১ মাস আগে" },
  { id: "rev_23", name: "নাজমুল হোসেন", text: "প্রথমবার ডিল করলাম, সম্পূর্ণ সন্তুষ্ট।", rating: 5, approved: true, date: "১ মাস আগে" },
  { id: "rev_24", name: "আকাশ মাহমুদ", text: "সরাসরি ফোন করে পুরো গাইডলাইন বুঝিয়ে দিয়েছেন এডমিন।", rating: 5, approved: true, date: "১ মাস আগে" },
  { id: "rev_25", name: "হাবিবুর রহমান", text: "টাকা মার যাওয়ার কোনো ভয় নেই, ১০০% ভরসা রাখতে পারেন।", rating: 5, approved: true, date: "১ মাস আগে" },
  { id: "rev_26", name: "সাইফুল ইসলাম", text: "ফ্রি ফায়ারের বেস্ট আইডি শপ ইন বাংলাদেশ!", rating: 5, approved: true, date: "১ মাস আগে" },
  { id: "rev_27", name: "মোস্তফা কামাল", text: "ফাস্ট ডেলিভারি আর জেনুইন একাউন্ট। শুভকামনা রইল।", rating: 5, approved: true, date: "১ মাস আগে" },
  { id: "rev_28", name: "রবিউল আওয়াল", text: "আইডির পাসওয়ার্ড ও জিমেইল সফলভাবে পরিবর্তন করে নিয়েছি।", rating: 5, approved: true, date: "১ মাস আগে" },
  { id: "rev_29", name: "রেজাউল করিম", text: "রকেট পেমেন্ট করেছিলাম, ৩ মিনিটে ডিল ডান!", rating: 5, approved: true, date: "১ মাস আগে" },
  { id: "rev_30", name: "মিজানুর রহমান", text: "জিরো পয়েন্ট এফএফ থেকে একাউন্ট নিয়ে কখনোই ঠকবেন না।", rating: 5, approved: true, date: "১ মাস আগে" }
];
