const SCHEDULE_CSV_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRk_N3ZRVHdJrXdBMhVJPR812dU0KhY15puw76qjgWlIfc1tjETJzCmARlhPNvry9BW19Cn9GJeIW1G/pub?gid=0&single=true&output=csv';
const STAMP_API_URL = 'https://script.google.com/macros/s/AKfycbwbBlzHi4hpE3kGbm93n5A7hK4_dTkvaZPt9a2tm42ALtQQteREles-deaBpSxKYSBg/exec';
const STAMP_ICON_URL = 'https://file.garden/Zi882vZK7yH8-ClP/CommissionFiles/FluryKitLogo.png';

// Centralized Site Navigation (add more pages here anytime)
const SITE_NAV_GROUPS = [
  {
    labelKey: 'grp_main',
    links: [
      { href: 'home', key: 'nav_home', fallback: 'Home' },
      { href: 'about', key: 'nav_about', fallback: 'About' },
      { href: 'gallery', key: 'nav_gallery', fallback: 'Gallery' },
      { href: 'shop', key: 'nav_shop', fallback: 'Shop' },
      { href: 'commissions', key: 'nav_commissions', fallback: 'Commissions' },
      { href: 'contact', key: 'nav_contact', fallback: 'Contact' }
    ]
  },
  {
    labelKey: 'grp_models',
    links: [
      { href: 'pngtubers.html', key: 'nav_pngtubers', fallback: 'PNGTubeRemix' }
    ]
  }
];

// ID / EN Translations
const TRANSLATIONS = {
  en: {
    temp_tag: '~ hellow there!',
    grp_main: 'Pages',
    grp_models: 'Model Family',
    nav_home: 'Home',
    nav_about: 'About',
    nav_commissions: 'Commissions',
    nav_shop: 'Shop',
    nav_contact: 'Contact',
    nav_pngtubers: 'PNGTubeRemix',
    nav_gallery: 'Gallery',
    hero_tag: 'A little corner for my art',
    hero_title: 'Welcome',
    hero_body: 'Hellow! Im glad you stopped by. This is a little space where I share my artwork and other creative bits and pieces. Feel free to wander around and see what you find! :D',
    btn_about: 'About me',
    btn_commissions: 'Commissions',
    btn_gallery: 'Gallery',
    home_explore: 'Find your way around',
    home_gallery_title: 'Browse the gallery',
    home_gallery_body: 'A collection of finished illustrations and favorite pieces.',
    home_commissions_title: 'Commission info',
    home_commissions_body: 'See examples, options, and details about commissioning me.',
    home_about_title: 'About me',
    home_about_body: "I'm FluryKit, and this little corner is where I share my art, characters, and creative bits. I'm so glad you're here!",
    support_tag: 'Coffee for the artist?',
    support_title: 'Buy me a coffee!',
    support_body: 'Every bit of support means the world to me. Thank you for keeping me going! xp',
    support_button: 'Buy me a coffee on Ko-fi',
    discord_tag: "You're invited",
    discord_name: '🌿 Coffee Corner ☕',
    discord_title: 'My Discord community',
    discord_body: 'Chat, share your art, meet fellow artists, hang out with others, and keep up with my updates! Come say hellow :D',
    discord_join: 'Join the server',
    discord_read: "What's inside?",
    discord_modal_tag: 'Welcome to Coffee Corner',
    discord_modal_body: 'A community mainly for furry artists, but artists of all kinds are welcome! Share your work, meet other artists, chat, or simply hang out with us!<br/><br/><strong>✦ Art & Sharing</strong><br>Share your artwork, WIPs, characters, and creative interests. Even your pet photos!<br/><br/><strong>✦ Community & Updates</strong><br>Chat with others and keep up with my latest news and projects <3<br><br><strong>✦ Games & Events</strong><br>The server opened on April 2, 2026, so we\'re still getting started! More games and events are planned as the community grows!',
    timeline_tag: 'Creative Timeline',
    timeline_title: 'My journey so far',
    timeline_childhood_title: 'Childhood Days',
    timeline_childhood_body: 'I\'ve always loved drawing, filling notebooks with little creatures, ponies, and all sorts of character ideas :D',
    timeline_2018_title: 'Digital Art Journey',
    timeline_2018_body: "Got my very first drawing tablet and fell in love with digital art. I've been drawing digitally ever since!",
    timeline_2024_title: 'A Big Step!',
    timeline_2024_body: 'Opened my commissions to the public for the very first time! <3',
    timeline_2026_title: 'Coffee Corner',
    timeline_2026_body: 'Opened my very first Discord server! A place to share art, chat, post updates, and hang out with fellow artists!',
    shop_tag: 'The little shop',
    shop_title: 'Find a little piece of my world',
    shop_intro: 'Original art assets and physical merchandise, made or partnered carefully for you.',
    shop_coming: 'The product gallery is still preparing. For now, choose a shop route below.',
    shop_routes_tag: 'Choose a storefront',
    shop_routes_title: 'Where to shop',
    shop_feedback_tag: 'A little help for the shop',
    shop_feedback_title: 'Bought something or have an idea?',
    about_tag: 'A little introduction',
    about_title: 'Behind the artwork',
    about_intro: 'Helloww :D This is my introduction page about me, my characters, and things I love!',
    about_hello: 'Hey there, thank you for visiting!',
    about_pronouns: 'You can call me Kit or Kovy, and I go by any pronouns :D',
    about_artist: "I'm an Indonesian digital artist who loves drawing cute and expressive characters, especially cartoony animals.",
    about_dream: "I'm currently a college student, and my dream is to make art my full-time job one day. Commissions and store support help me continue my studies and support my family. I'm incredibly grateful for everyone who joins and supports my work ^^",
    about_social: "I'm always happy and excited to interact with my followers, especially over on Instagram. Thank you for being here and supporting my art journey! ♡",
    favorites_tag: 'Little favorites',
    mascot_tag: 'Meet the little faces',
    mascot_title: 'Fursona & mascots',
    bestie_tag: 'My bestest friend',
    bestie_title: 'Blueberry Coffee | Kovaliss 🫐☕',
    bestie_body: "I couldn't make an about page without mentioning my absolute bestest friend in the whole world, Fowhehszu! We're pretty much inseparable, always chatting, sharing ideas, and doing all sorts of things together. I'm really glad to have her around, and I wouldn't have it any other way ♡",
    gallery_tag: 'A few favorite things',
    gallery_title: 'Gallery',
    gallery_sub: 'A little collection of my artwork. Pick a piece to see it up close!',
    gallery_view: 'View artwork',
    gallery_piece_chibi: 'Chibi piece',
    gallery_piece_chibi_note: 'A little chibi from my collection.',
    gallery_piece_illustration: 'Illustration',
    gallery_piece_illustration_note: 'A character illustration from my collection.',
    filter_all: 'All',
    filter_chibi: 'Chibi',
    filter_illustration: 'Illustration',
    comm_tag: "Let's make something together",
    comm_title: 'Commissions',
    comm_intro: 'Choose a style, peek at the options, and find the best way to order.',
    btn_tos: 'Read my TOS',
    btn_queue: 'View queue',
    pref_title: 'My comfort zone',
    comm_pref_tag: 'Before you order',
    pref_comfy: 'Comfortable',
    pref_try: 'Can Try',
    pref_no: "Won't Draw",
    pref_comfy_body: 'Feral characters, hybrids, and accessories.',
    pref_try_body: 'Anthro, reptiles or dragons, and light outfits.',
    pref_no_body: 'Non-chibi humanoids, full mecha, and very complex outfits.',
    rush_title: 'Need it sooner?',
    rush_copy: 'Priority: +50% · same month: +75% · same week: +100%. Please ask before ordering.',
    services_tag: 'Pick your favorite',
    services_title: 'Commission menu',
    order_guide_tag: 'Choose the easiest way',
    order_guide_title: 'Ordering & payment',
    payments_accepted: 'Accepted payment methods',
    reviews_tag: 'Kind words from lovely clients',
    reviews_title: 'Little love notes',
    idr_quote: 'IDR price via Google Form',
    filter_cute: 'Icons & cute art',
    filter_pixel: 'Pixel art',
    filter_design: 'Character design',
    filter_pngtuber: 'PNGTuber',
    filter_ajpw: 'AJPW',
    view_sample: 'View sample',
    flat_color: 'Flat color',
    unshaded: 'Unshaded',
    fully_shaded: 'Fully shaded',
    transparent_file: 'Transparent file',
    from: 'Starting at',
    price_range: 'Price range',
    service_options: 'Description & Add-ons',
    what_you_get: 'What you get',
    add_ons: 'Add-ons',
    revisions_label: 'Revisions:',
    icon_description: 'Canvas size usually 1000–2500px or larger depending on the piece, or can be requested. Simple white outline can be added if wanted. Base price is flat color!',
    icon_revisions: 'major up to 5 (sketch), minor up to 3 per WIP/final update. Please give clear notes to avoid extra revisions.',
    icon_scene_note: 'Scene backgrounds are only available for shaded commissions.',
    icon_preview: 'Watermarked preview + final non-watermarked file',
    icon_background: 'Solid color background by default. Transparent/no background or a simple pattern/abstract available upon request.',
    bust_description: 'Bust artwork uses the same canvas and revision limits as the Icon / Headshot listing. Base price is flat color!',
    bust_revisions: 'major up to 5 (sketch), minor up to 3 per WIP/final update. Please give clear notes to avoid extra revisions.',
    bust_scene_note: 'Scene backgrounds are only available for shaded commissions.',
    bust_preview: 'Watermarked preview + final non-watermarked file',
    bust_background: 'Solid color background by default. Transparent/no background or a simple pattern/abstract available upon request.',
    extra_character: 'Extra character',
    simple_background: 'Simple background',
    scene_background: 'Scene background',
    quote: 'Quote',
    order_vgen: 'Order on VGen',
    commission_form: 'Google Form',
    commission_form_id: 'Order via Google Form',
    stamp_title: 'Loyalty Stamp Card',
    stamp_tag: 'A little thank-you for repeat clients',
    stamp_card_tag: 'A little thank-you card',
    stamp_welcome: 'Welcome back,',
    stamp_progress_note: 'Collect stamps as you go, then enjoy a little thank-you reward.',
    stamp_collected: 'Stamps collected',
    stamp_goal: 'Keep going for more rewards',
    stamp_check: 'Check my stamps',
    stamp_logout: 'Log out',
    ph_user_label: 'Username',
    ph_key_label: 'Secret key',
    stamp_rules: 'How rewards work',
    ph_user: 'Username',
    ph_key: 'Secret Key',
    tos_tag: 'A quick read before ordering',
    tos_title: 'Terms of Service',
    tos_credit_title: 'Credit & usage',
    tos_credit: "Please credit FluryKit when sharing commissioned artwork when possible. Don't claim my art or character designs as your own.",
    tos_time_title: 'Turnaround & communication',
    tos_time: "Most commissions take 1–2 weeks once work begins; busy periods may take up to a month after your order reaches the queue. I'll send progress updates, so please check notifications and reply when needed.",
    tos_cancel_title: 'Payment & cancellations',
    tos_cancel: 'You may cancel before payment. After payment, client-requested refunds are not available. If I must cancel due to an emergency, refunds depend on progress; work not yet started receives a full refund.',
    tos_revision_title: 'Changes & revisions',
    tos_revision: 'Revision limits vary by service. Please check the listing before ordering. Major changes after sketch approval may cost extra; minor mistakes can be corrected.',
    tos_design_title: 'Character designs',
    tos_design: "Please don't heavily modify or claim my original designs. Credit me as the original designer, and don't increase a design's value unless additional artwork has been added.",
    tos_close: 'Got it!'
  },
  id: {
    temp_tag: '~ hellow there!',
    grp_main: 'Halaman',
    grp_models: 'Keluarga Model',
    nav_home: 'Beranda',
    nav_about: 'Tentang',
    nav_commissions: 'Komisi',
    nav_shop: 'Toko',
    nav_contact: 'Kontak',
    nav_pngtubers: 'PNGTubeRemix',
    nav_gallery: 'Galeri',
    hero_tag: 'A little corner for my art',
    hero_title: 'Welcome',
    hero_body: 'Hellow! Senang kamu mampir! Di sini aku berbagi karya seni dan berbagai hal kreatif lainnya. Feel free to lihat-lihat dan explore, siapa tahu ada sesuatu yang kamu suka! :D',
    btn_about: 'Tentang saya',
    btn_commissions: 'Komisi',
    btn_gallery: 'Galeri',
    home_explore: 'Jelajahi situs ini',
    home_gallery_title: 'Lihat galeri',
    home_gallery_body: 'Kumpulan ilustrasi dan karya pilihan.',
    home_commissions_title: 'Info komisi',
    home_commissions_body: 'Lihat contoh karya, pilihan, dan detail komisi.',
    home_about_title: 'Tentang saya',
    home_about_body: 'Aku FluryKit, dan sudut kecil ini adalah tempatku berbagi karya seni, karakter, dan hal-hal kreatif. Senang sekali kamu mampir!',
    support_tag: 'Kopi untuk sang seniman?',
    support_title: 'Traktir aku kopi!',
    support_body: 'Setiap dukungan kalian sangat berarti bagiku. Terima kasih sudah menyemangatiku! xp',
    support_button: 'Belikan aku kopi di Ko-fi',
    discord_tag: 'You\'re invited',
    discord_name: '🌿 Coffee Corner ☕',
    discord_title: 'Komunitas Discord-ku',
    discord_body: 'Ngobrol, berbagi karya, bertemu sesama seniman, bersantai bersama, dan ikuti update terbaruku! Yuk, mampir :D',
    discord_join: 'Gabung ke server',
    discord_read: 'Ada apa di dalam?',
    discord_modal_tag: 'Selamat datang di Coffee Corner',
    discord_modal_body: 'Komunitas yang berfokus pada furry artist, tapi seniman dari bidang lain juga dipersilakan bergabung! Bagikan karya kalian, kenalan dengan seniman lain, mengobrol, atau sekadar bersantai bersama!<br/><br/><strong>✦ Art & Sharing</strong><br>Bagikan artwork, WIP, karakter, dan hal-hal kreatif lainnya. Foto hewan peliharaan kalian juga boleh!<br/><br/><strong>✦ Community & Updates</strong><br>Mengobrol dengan anggota lain dan ikuti kabar terbaru serta proyek-proyekku <3<br><br><strong>✦ Games & Events</strong><br>Server ini baru dibuka pada 2 April 2026, jadi kami masih dalam tahap awal! Akan ada lebih banyak game dan acara seiring berkembangnya komunitas!',
    timeline_tag: 'Creative Timeline',
    timeline_title: 'Perjalananku sejauh ini',
    timeline_childhood_title: 'Masa Kecil',
    timeline_childhood_body: 'Sejak kecil aku sudah suka menggambar. Buku-bukuku selalu penuh dengan gambar makhluk kecil, poni, dan berbagai ide karakter :D',
    timeline_2018_title: 'Perjalanan Seni Digital',
    timeline_2018_body: 'Mendapatkan tablet gambar pertamaku dan langsung jatuh cinta dengan seni digital. Sejak saat itu, aku terus menggambar secara digital!',
    timeline_2024_title: 'Langkah Besar!',
    timeline_2024_body: 'Pertama kalinya membuka komisi untuk umum! <3',
    timeline_2026_title: 'Coffee Corner',
    timeline_2026_body: 'Membuka server Discord pertamaku! Tempat untuk berbagi karya, mengobrol, membagikan kabar terbaru, dan bersantai bersama sesama seniman!',
    shop_tag: 'Toko kecil',
    shop_title: 'Temukan sedikit bagian dari dunaku',
    shop_intro: 'Aset seni orisinal dan merchandise fisik yang dibuat atau diproduksi bersama dengan hati-hati.',
    shop_coming: 'Galeri produk masih disiapkan. Untuk sementara, pilih salah satu rute belanja di bawah.',
    shop_routes_tag: 'Pilih tempat belanja',
    shop_routes_title: 'Di mana belanja',
    shop_feedback_tag: 'Sedikit bantuan untuk toko',
    shop_feedback_title: 'Sudah membeli sesuatu atau punya ide?',
    about_tag: 'Perkenalan singkat',
    about_title: 'Di balik karya seni',
    about_intro: 'Helloww :D Ini halaman perkenalanku tentang diriku, karakterku, dan hal-hal yang aku suka!',
    about_hello: 'Hai, terima kasih sudah berkunjung!',
    about_pronouns: 'Kamu bisa memanggilku Kit atau Kovy, aku menggunakan pronoun apa saja :D',
    about_artist: 'Aku seniman digital dari Indonesia yang suka menggambar karakter lucu dan ekspresif, terutama binatang bergaya kartun.',
    about_dream: 'Saat ini aku masih kuliah, dan impianku adalah menjadikan seni sebagai pekerjaan penuh waktu. Komisi dan dukungan toko membantuku melanjutkan studi serta membantu keluargaku. Aku sangat bersyukur pada semua orang yang mendukung karyaku ^^',
    about_social: 'Aku selalu senang berinteraksi dengan pengikutku, terutama di Instagram. Terima kasih sudah ada di sini dan mendukung perjalanan seniku! ♡',
    favorites_tag: 'Hal favorit',
    mascot_tag: 'Kenalan dengan wajah-wajah kecil',
    mascot_title: 'Fursona & maskot',
    bestie_tag: 'Teman terbaikku',
    bestie_title: 'Blueberry Coffee | Kovaliss 🫐☕',
    bestie_body: 'Rasanya nggak lengkap kalau bikin halaman perkenalan tanpa menyebut sahabat terbaikku, Fowhehszu! Kami hampir selalu bersama, mulai dari ngobrol, berbagi ide, sampai melakukan berbagai hal bareng. Aku senang banget punya dia sebagai sahabatku ♡',
    gallery_tag: 'Beberapa karya favorit',
    gallery_title: 'Galeri',
    gallery_sub: 'Kumpulan kecil karya seniku. Pilih karya untuk melihatnya lebih dekat!',
    gallery_view: 'Lihat karya',
    gallery_piece_chibi: 'Karya chibi',
    gallery_piece_chibi_note: 'Salah satu karya chibi dari koleksiku.',
    gallery_piece_illustration: 'Ilustrasi',
    gallery_piece_illustration_note: 'Salah satu ilustrasi karakter dari koleksiku.',
    filter_all: 'Semua',
    filter_chibi: 'Chibi',
    filter_illustration: 'Ilustrasi',
    comm_tag: 'Mari membuat sesuatu bersama',
    comm_title: 'Komisi',
    comm_intro: 'Pilih gaya, lihat opsinya, lalu tentukan cara terbaik untuk memesan.',
    btn_tos: 'Baca S&K',
    btn_queue: 'Lihat antrean',
    pref_title: 'Yang nyaman kugambar',
    comm_pref_tag: 'Sebelum memesan',
    pref_comfy: 'Nyaman',
    pref_try: 'Bisa Dicoba',
    pref_no: 'Tidak Digambar',
    pref_comfy_body: 'Karakter feral, hibrida, dan aksesori.',
    pref_try_body: 'Anthro, reptil atau naga, dan pakaian sederhana.',
    pref_no_body: 'Humanoid non-chibi, mecha penuh, dan pakaian yang sangat rumit.',
    rush_title: 'Butuh lebih cepat?',
    rush_copy: 'Prioritas: +50% · bulan ini: +75% · minggu ini: +100%. Silakan tanya sebelum memesan.',
    services_tag: 'Pilih yang kamu suka',
    services_title: 'Menu komisi',
    order_guide_tag: 'Pilih cara yang paling nyaman',
    order_guide_title: 'Cara pesan & pembayaran',
    payments_accepted: 'Metode pembayaran lokal',
    reviews_tag: 'Kata-kata manis dari klien',
    reviews_title: 'Ucapan penuh cinta',
    idr_quote: 'Harga IDR melalui Google Form',
    filter_cute: 'Ikon & karya imut',
    filter_pixel: 'Pixel art',
    filter_design: 'Desain karakter',
    filter_pngtuber: 'PNGTuber',
    filter_ajpw: 'AJPW',
    view_sample: 'Lihat contoh',
    flat_color: 'Warna datar',
    unshaded: 'Tanpa shading',
    fully_shaded: 'Dengan shading',
    transparent_file: 'File transparan',
    from: 'Mulai dari',
    price_range: 'Rentang harga',
    service_options: 'Deskripsi & Tambahan',
    what_you_get: 'Yang kamu dapatkan',
    add_ons: 'Tambahan',
    revisions_label: 'Revisi:',
    icon_description: 'Ukuran kanvas biasanya 1000–2500px atau lebih, tergantung karya, dan bisa juga diminta sesuai kebutuhan. Garis luar putih sederhana bisa ditambahkan jika diinginkan. Harga dasar adalah warna datar!',
    icon_revisions: 'revisi besar maksimal 5 kali (sketsa), revisi kecil maksimal 3 kali per pembaruan WIP/final. Berikan catatan jelas agar revisi tambahan tidak diperlukan.',
    icon_scene_note: 'Background adegan hanya tersedia untuk komisi dengan shading.',
    icon_preview: 'Pratinjau berwatermark + file final tanpa watermark',
    icon_background: 'Background warna solid sebagai default. Background transparan/tanpa latar atau pola/abstrak sederhana tersedia jika diminta.',
    bust_description: 'Karya bust menggunakan kanvas dan batas revisi yang sama dengan daftar Ikon / Headshot. Harga dasar adalah warna datar!',
    bust_revisions: 'revisi besar maksimal 5 kali (sketsa), revisi kecil maksimal 3 kali per pembaruan WIP/final. Berikan catatan jelas agar revisi tambahan tidak diperlukan.',
    bust_scene_note: 'Background adegan hanya tersedia untuk komisi dengan shading.',
    bust_preview: 'Pratinjau berwatermark + file final tanpa watermark',
    bust_background: 'Background warna solid sebagai default. Background transparan/tanpa latar atau pola/abstrak sederhana tersedia jika diminta.',
    extra_character: 'Karakter tambahan',
    simple_background: 'Background sederhana',
    scene_background: 'Background adegan',
    quote: 'Harga khusus',
    order_vgen: 'Pesan di VGen',
    commission_form: 'Google Form',
    commission_form_id: 'Pesan lewat Google Form',
    stamp_title: 'Kartu Stempel Loyalitas',
    stamp_tag: 'Terima kasih kecil untuk pelanggan setia',
    stamp_card_tag: 'Kartu terima kasih kecil',
    stamp_welcome: 'Selamat datang kembali,',
    stamp_progress_note: 'Kumpulkan stempel, lalu nikmati hadiah kecil sebagai ucapan terima kasih.',
    stamp_collected: 'Stempel terkumpul',
    stamp_goal: 'Lanjutkan untuk lebih banyak hadiah',
    stamp_check: 'Cek stempelku',
    stamp_logout: 'Keluar',
    ph_user_label: 'Username',
    ph_key_label: 'Kode rahasia',
    stamp_rules: 'Cara kerja hadiah',
    ph_user: 'Username',
    ph_key: 'Kode Rahasia',
    tos_tag: 'Baca sebentar sebelum memesan',
    tos_title: 'Syarat & Ketentuan',
    tos_credit_title: 'Kredit & penggunaan',
    tos_credit: 'Cantumkan kredit FluryKit saat membagikan karya komisi jika memungkinkan. Jangan mengaku karya seni atau desain karakterku sebagai milikmu.',
    tos_time_title: 'Waktu pengerjaan & komunikasi',
    tos_time: 'Sebagian besar komisi selesai dalam 1–2 minggu setelah mulai dikerjakan; saat ramai bisa sampai satu bulan setelah pesanan masuk antrean. Aku akan memberi kabar progres, jadi mohon cek notifikasi dan balas jika diperlukan.',
    tos_cancel_title: 'Pembayaran & pembatalan',
    tos_cancel: 'Kamu boleh membatalkan sebelum membayar. Setelah pembayaran, pembatalan oleh klien tidak mendapat pengembalian dana. Jika aku harus membatalkan karena darurat, pengembalian dana menyesuaikan progres; pekerjaan yang belum dimulai mendapat pengembalian penuh.',
    tos_revision_title: 'Perubahan & revisi',
    tos_revision: 'Batas revisi berbeda untuk setiap layanan. Periksa detail sebelum memesan. Perubahan besar setelah sketsa disetujui mungkin dikenakan biaya; kesalahan kecil bisa diperbaiki.',
    tos_design_title: 'Desain karakter',
    tos_design: 'Jangan mengubah desain orisinal secara berlebihan atau mengakuinya sebagai milikmu. Berikan kredit sebagai desainer asli, dan jangan menaikkan nilai desain tanpa menambahkan karya seni.',
    tos_close: 'Mengerti!'
  }
};

let currentLang = 'en';
try {
  currentLang = localStorage.getItem('siteLang') || 'en';
} catch (_) {
  currentLang = 'en';
}

function applyLanguage(lang) {
  currentLang = lang;
  try {
    localStorage.setItem('siteLang', lang);
  } catch (_) {}
  document.documentElement.lang = lang;

  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const val = dict[el.dataset.i18n];
    //if (val) el.textContent = val;
    if (val) {
      if (el.dataset.i18n === 'discord_modal_body') {
        el.innerHTML = val;
      } else {
        el.textContent = val;
      }
    }
  });

  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const val = dict[el.dataset.i18nPh];
    if (val) el.placeholder = val;
  });

  document.querySelectorAll('.lang-opt').forEach(opt => {
    opt.classList.toggle('active', opt.dataset.lang === lang);
  });
}

// Left Slide-Out Drawer
const navDrawer = document.getElementById('navDrawer');
const drawerBackdrop = document.getElementById('drawerBackdrop');
const openDrawerBtn = document.getElementById('openDrawerBtn');
const closeDrawerBtn = document.getElementById('closeDrawerBtn');

function setDrawerState(open) {
  if (navDrawer) navDrawer.classList.toggle('open', Boolean(open));
  if (drawerBackdrop) drawerBackdrop.classList.toggle('open', Boolean(open));
  if (openDrawerBtn) openDrawerBtn.setAttribute('aria-expanded', String(Boolean(open)));
  document.body.style.overflow = open ? 'hidden' : '';
}

function renderNavDrawer() {
  if (!navDrawer) return;
  try {
    const rawPage = window.location.pathname.split('/').pop() || 'index.html';
    const currentPage = rawPage.replace(/_\d+(?=\.html$)/, '') || 'index.html';
    navDrawer.querySelectorAll('.drawer-dynamic, a').forEach(node => node.remove());

    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;

    SITE_NAV_GROUPS.forEach(group => {
      const label = document.createElement('div');
      label.className = 'drawer-group-label drawer-dynamic';
      label.dataset.i18n = group.labelKey;
      label.textContent = dict[group.labelKey] || group.labelKey;
      navDrawer.appendChild(label);

      group.links.forEach(item => {
        const a = document.createElement('a');
        a.href = item.href;
        a.className = 'drawer-dynamic' + (item.href === currentPage ? ' is-here' : '');
        a.dataset.i18n = item.key;
        a.textContent = dict[item.key] || item.fallback;
        a.addEventListener('click', () => setDrawerState(false));
        navDrawer.appendChild(a);
      });
    });
  } catch (err) {
    console.error('Nav render error:', err);
  }
}

// Ensure drawer/backdrop start closed
setDrawerState(false);
renderNavDrawer();
applyLanguage(currentLang);

if (openDrawerBtn) {
  openDrawerBtn.addEventListener('click', e => {
    e.stopPropagation();
    setDrawerState(true);
  });
}
if (closeDrawerBtn) {
  closeDrawerBtn.addEventListener('click', e => {
    e.stopPropagation();
    setDrawerState(false);
  });
}
if (drawerBackdrop) {
  drawerBackdrop.addEventListener('click', () => setDrawerState(false));
}

document.addEventListener('DOMContentLoaded', () => {
  setDrawerState(false);
  document.querySelectorAll('.overlay').forEach(ov => ov.classList.remove('active'));
  document.body.style.overflow = '';
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    setDrawerState(false);
    document.querySelectorAll('.overlay.active').forEach(ov => ov.classList.remove('active'));
    document.body.style.overflow = '';
  }
});

document.querySelectorAll('.lang-opt').forEach(opt => {
  opt.addEventListener('click', () => {
    applyLanguage(opt.dataset.lang);
  });
});

// Year & Clock
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

function updateClock() {
  const el = document.getElementById('localTime');
  if (!el) return;
  el.textContent = new Date().toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  });
}
updateClock();
setInterval(updateClock, 1000);

// Live Schedule & Commission Status
async function syncSchedule() {
  const activityEl = document.getElementById('currentActivity');
  const statusEl = document.getElementById('commissionStatus');
  if (!activityEl && !statusEl) return;

  try {
    const res = await fetch(SCHEDULE_CSV_URL);
    const csv = await res.text();
    const rows = csv.split('\n').map(r => r.split(','));

    if (activityEl) {
      const jakartaDate = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Jakarta' }));
      const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      const today = days[jakartaDate.getDay()];
      const nowMins = jakartaDate.getHours() * 60 + jakartaDate.getMinutes();
      let activity = 'Temporary activity';

      for (let i = 1; i < rows.length; i++) {
        if (rows[i].length < 4) continue;
        const day = rows[i][0].trim();
        const [sH, sM] = rows[i][1].trim().split(':').map(Number);
        const [eH, eM] = rows[i][2].trim().split(':').map(Number);
        if (day.toLowerCase() === today.toLowerCase() || day.toLowerCase() === 'all') {
          if (nowMins >= sH * 60 + (sM || 0) && nowMins < eH * 60 + (eM || 0)) {
            activity = rows[i][3].trim().replace(/^"|"$/g, '');
            break;
          }
        }
      }
      activityEl.textContent = activity;
    }

    if (statusEl && rows.length > 1 && rows[1].length > 5) {
      const raw = rows[1][5].trim().replace(/^"|"$/g, '').toLowerCase();
      if (raw.includes('open') && !raw.includes('waitlist')) {
        statusEl.innerHTML = `<span class="status-dot"></span><span class="status-label">${currentLang === 'id' ? 'Komisi dibuka' : 'Commissions open'}</span>`;
        statusEl.className = 'status-badge open';
      } else if (raw.includes('waitlist')) {
        statusEl.innerHTML = `<span class="status-dot"></span><span class="status-label">${currentLang === 'id' ? 'Waitlist dibuka' : 'Waitlist open'}</span>`;
        statusEl.className = 'status-badge waitlist';
      } else {
        statusEl.innerHTML = `<span class="status-dot"></span><span class="status-label">${currentLang === 'id' ? 'Komisi ditutup' : 'Commissions closed'}</span>`;
        statusEl.className = 'status-badge closed';
      }
    }
  } catch (err) {
    console.error('Schedule sync error:', err);
  }
}
syncSchedule();
setInterval(syncSchedule, 5000);

// Lightbox
function openLightbox(src, caption = '') {
  const overlay = document.getElementById('lightboxOverlay');
  const img = document.getElementById('lightboxImg');
  const cap = document.getElementById('lightboxCaption');
  if (!overlay || !img) return;
  img.src = src;
  if (cap) cap.textContent = caption;
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox(e) {
  const overlay = document.getElementById('lightboxOverlay');
  if (!overlay) return;
  if (!e || e.target === overlay || e.target.dataset.close === 'lightbox') {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// Category Filter Tabs
document.querySelectorAll('[data-filter-group]').forEach(group => {
  const selector = group.dataset.filterSelector;
  const attr = group.dataset.filterAttr;
  const pills = group.querySelectorAll('.pill');

  pills.forEach(pill => {
    pill.addEventListener('click', () => {
      pills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      const filter = pill.dataset.filter;

      document.querySelectorAll(selector).forEach(el => {
        const values = (el.getAttribute(attr) || '').split(/\s+/);
        el.classList.toggle('hidden', !(filter === 'all' || values.includes(filter)));
      });
    });
  });
});

const reviewsTrack = document.getElementById('reviewCarousel');
const reviewsPrev = document.getElementById('reviewsPrev');
const reviewsNext = document.getElementById('reviewsNext');
if (reviewsTrack && reviewsPrev && reviewsNext) {
  const scrollReviews = direction => {
    reviewsTrack.scrollBy({
      left: direction * reviewsTrack.clientWidth * 0.85,
      behavior: 'smooth'
    });
  };
  reviewsPrev.addEventListener('click', () => scrollReviews(-1));
  reviewsNext.addEventListener('click', () => scrollReviews(1));
}

// Card Sliders
document.querySelectorAll('.slider').forEach(slider => {
  const slides = slider.querySelectorAll('.slide');
  const dotsWrap = slider.querySelector('.dots');
  if (!slides.length) return;
  let index = 0;

  const dots = Array.from(slides).map((_, i) => {
    const dot = document.createElement('span');
    dot.className = 'dot';
    dot.addEventListener('click', () => goTo(i));
    if (dotsWrap) dotsWrap.appendChild(dot);
    return dot;
  });

  if (slides.length > 1) {
    const prev = document.createElement('button');
    prev.type = 'button';
    prev.className = 'arrow prev';
    prev.textContent = '‹';
    prev.addEventListener('click', () => goTo(index - 1));

    const next = document.createElement('button');
    next.type = 'button';
    next.className = 'arrow next';
    next.textContent = '›';
    next.addEventListener('click', () => goTo(index + 1));

    slider.append(prev, next);
  }

  function goTo(nextIdx) {
    index = (nextIdx + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('active', i === index));
    dots.forEach((d, i) => d.classList.toggle('active', i === index));
  }
  goTo(0);
});

// Collapsibles
document.querySelectorAll('.collapse-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const panel = document.getElementById(btn.dataset.target);
    if (!panel) return;
    panel.style.display = panel.style.display === 'block' ? 'none' : 'block';
  });
});

// PNGTuber category filters
document.querySelectorAll('.pngtuber-filter-row').forEach(filterRow => {
  const filterButtons = filterRow.querySelectorAll('[data-png-filter]');
  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      const filter = button.dataset.pngFilter;
      filterButtons.forEach(item => item.classList.toggle('active', item === button));
      document.querySelectorAll('.pngtuber-card').forEach(card => {
        card.classList.toggle('hidden', !(filter === 'all' || card.dataset.pngStatus === filter));
      });
    });
  });
});

document.querySelectorAll('[data-png-year-jump]').forEach(yearItem => {
  yearItem.addEventListener('click', () => {
    const year = yearItem.dataset.pngYearJump;
    document.querySelectorAll('[data-png-year-jump]').forEach(item => item.classList.toggle('active', item === yearItem));
    const card = document.querySelector(`.pngtuber-card[data-png-year="${year}"]`);
    card?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
});

// Character dossier tabs
document.querySelectorAll('.character-tabs').forEach(tabList => {
  tabList.querySelectorAll('.character-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const character = tab.dataset.character;
      tabList.querySelectorAll('.character-tab').forEach(item => {
        const active = item === tab;
        item.classList.toggle('active', active);
        item.setAttribute('aria-selected', String(active));
      });
      document.querySelectorAll('[data-character-panel]').forEach(panel => {
        const active = panel.dataset.characterPanel === character;
        panel.hidden = !active;
        panel.classList.toggle('active', active);
      });
    });
  });
});

// Best-friend scrapbook
const friendScrapbook = document.querySelector('.friend-scrapbook');
if (friendScrapbook) {
  const memories = Array.from(friendScrapbook.querySelectorAll('.friend-memory'));
  const dotsWrap = friendScrapbook.querySelector('.friend-memory-dots');
  dotsWrap.innerHTML = '';
  const dots = memories.map((_, index) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('aria-label', `Memory ${index + 1}`);
    dot.addEventListener('click', () => showMemory(index));
    dotsWrap.appendChild(dot);
    return dot;
  });
  const prevBtn = friendScrapbook.querySelector('.friend-scrapbook-prev');
  const nextBtn = friendScrapbook.querySelector('.friend-scrapbook-next');
  let memoryIndex = 0;

  const showMemory = nextIndex => {
    memoryIndex = (nextIndex + memories.length) % memories.length;
    memories.forEach((memory, index) => {
      const active = index === memoryIndex;
      memory.classList.toggle('active', active);
      memory.setAttribute('aria-hidden', String(!active));
    });
    dots.forEach((dot, index) => {
      const active = index === memoryIndex;
      dot.classList.toggle('active', active);
      dot.setAttribute('aria-current', active ? 'true' : 'false');
    });
  };

  showMemory(0);
  prevBtn?.addEventListener('click', event => {
    event.preventDefault();
    event.stopPropagation();
    showMemory(memoryIndex - 1);
  });
  nextBtn?.addEventListener('click', event => {
    event.preventDefault();
    event.stopPropagation();
    showMemory(memoryIndex + 1);
  });
  dots.forEach((dot, index) => dot.addEventListener('click', () => showMemory(index)));

  let touchStartX = 0;
  friendScrapbook.addEventListener('touchstart', event => {
    touchStartX = event.changedTouches[0].clientX;
  }, { passive: true });
  friendScrapbook.addEventListener('touchend', event => {
    const distance = event.changedTouches[0].clientX - touchStartX;
    if (Math.abs(distance) > 45) showMemory(memoryIndex + (distance < 0 ? 1 : -1));
  }, { passive: true });
}

// Shop mascot dialogue
const neoDialogueBtn = document.getElementById('neoDialogueBtn');
const neoDialogue = document.getElementById('neoDialogue');
if (neoDialogueBtn && neoDialogue) {
  const dialogues = [
    'Welcome, friend! The shop is still getting ready ♡',
    'Take a look around — I hope you find something you like!',
    'Please stay hydrated while you browse!',
    'Beep... systems running smoothly!',
    'Thanks for stopping by! ♡'
  ];
  let dialogueIndex = 0;
  neoDialogueBtn.addEventListener('click', () => {
    dialogueIndex = (dialogueIndex + 1) % dialogues.length;
    neoDialogue.style.opacity = '0';
    setTimeout(() => {
      neoDialogue.textContent = dialogues[dialogueIndex];
      neoDialogue.style.opacity = '1';
    }, 140);
  });
}

// Contact form
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  const contactStatus = document.getElementById('formStatus');
  const contactSubmit = document.getElementById('btnSubmit');

  contactForm.addEventListener('submit', async event => {
    event.preventDefault();
    const fileInput = document.getElementById('imageFile');
    let fileData = null;
    let fileName = '';
    let mimeType = '';

    if (fileInput?.files?.length) {
      const file = fileInput.files[0];
      if (file.size > 3 * 1024 * 1024) {
        contactStatus.textContent = 'Please choose an image smaller than 3 MB.';
        contactStatus.style.color = 'var(--terracotta)';
        return;
      }
      fileName = file.name;
      mimeType = file.type;
      fileData = await new Promise(resolve => {
        const reader = new FileReader();
        reader.onload = loadEvent => resolve(loadEvent.target.result);
        reader.readAsDataURL(file);
      });
    }

    contactSubmit.disabled = true;
    contactSubmit.setAttribute('aria-busy', 'true');
    contactStatus.textContent = 'Sending your note...';
    contactStatus.style.color = 'var(--ink-soft)';

    const payload = {
      name: document.getElementById('name').value,
      email: document.getElementById('email').value,
      subject: document.getElementById('subject').value,
      handle: document.getElementById('handle').value,
      message: document.getElementById('message').value,
      fileData,
      fileName,
      mimeType
    };

    try {
      await fetch(contactForm.action, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload)
      });
    } catch (_) {}

    contactStatus.textContent = 'Thank you! Your message has been sent. ♡';
    contactStatus.style.color = 'var(--sage)';
    contactForm.reset();
    contactSubmit.disabled = false;
    contactSubmit.removeAttribute('aria-busy');
  });
}

// Discord Server Preview
const discordOverlay = document.getElementById('discordOverlay');
const openDiscordBtn = document.getElementById('openDiscordBtn');
if (openDiscordBtn && discordOverlay) {
  openDiscordBtn.addEventListener('click', () => {
    discordOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  });
  discordOverlay.addEventListener('click', e => {
    if (e.target === discordOverlay || e.target.dataset.close === 'discord') {
      discordOverlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
}

// TOS Modal
const tosOverlay = document.getElementById('tosOverlay');
const openTosBtn = document.getElementById('openTosBtn');
if (openTosBtn && tosOverlay) {
  openTosBtn.addEventListener('click', () => {
    tosOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  });
  tosOverlay.addEventListener('click', e => {
    if (e.target === tosOverlay || e.target.dataset.close === 'tos') {
      tosOverlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
}

// Stamp Card Lookup
const checkStampsBtn = document.getElementById('checkStampsBtn');
const stampLogoutBtn = document.getElementById('stampLogoutBtn');
if (checkStampsBtn) {
  checkStampsBtn.addEventListener('click', async () => {
    const username = document.getElementById('stampUser').value.trim();
    const secretKey = document.getElementById('stampKey').value.trim();
    const errEl = document.getElementById('stampError');
    const gridEl = document.getElementById('stampGrid');

    if (!username || !secretKey) {
      errEl.textContent = currentLang === 'id' ? 'Isi kedua kolom terlebih dahulu.' : 'Please fill out both fields.';
      errEl.style.display = 'block';
      return;
    }

    checkStampsBtn.disabled = true;
    checkStampsBtn.textContent = '...';
    errEl.style.display = 'none';

    try {
      const res = await fetch(STAMP_API_URL, {
        method: 'POST',
        mode: 'cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ username, secretKey })
      });
      const data = await res.json();

      if (data.success) {
        document.getElementById('stampNameDisplay').textContent = username;
        document.getElementById('stampCountDisplay').textContent = data.stamps;
        const stampProgress = Math.max(0, Math.min(10, Number(data.stamps)));
        const progressEl = document.getElementById('stampProgress');
        const progressFill = document.getElementById('stampProgressFill');
        if (progressEl && progressFill) {
          progressFill.style.width = `${stampProgress * 10}%`;
          progressEl.setAttribute('aria-valuenow', String(stampProgress));
          progressEl.setAttribute('aria-valuetext', currentLang === 'id'
            ? `${stampProgress} dari 10 stempel`
            : `${stampProgress} of 10 stamps`);
        }
        gridEl.innerHTML = '';

        for (let i = 1; i <= 10; i++) {
          const slot = document.createElement('div');
          slot.className = 'stamp-slot' + (i <= data.stamps ? ' stamped' : '');
          if (i <= data.stamps) {
            const img = document.createElement('img');
            img.src = STAMP_ICON_URL;
            img.alt = 'Stamp';
            img.style.transform = `rotate(${Math.floor(Math.random() * 24) - 12}deg)`;
            img.style.animationDelay = `${(i - 1) * 55}ms`;
            slot.appendChild(img);
          }
          gridEl.appendChild(slot);
        }
        document.getElementById('stampLoginArea').style.display = 'none';
        document.getElementById('stampCardArea').style.display = 'block';
      } else {
        errEl.textContent = data.message || (currentLang === 'id' ? 'Kartu stempel tidak ditemukan.' : 'Stamp card not found.');
        errEl.style.display = 'block';
      }
    } catch {
      errEl.textContent = currentLang === 'id' ? 'Kesalahan jaringan.' : 'Network error. Please try again.';
      errEl.style.display = 'block';
    } finally {
      checkStampsBtn.disabled = false;
      applyLanguage(currentLang);
    }
  });
}

if (stampLogoutBtn) {
  stampLogoutBtn.addEventListener('click', () => {
    document.getElementById('stampUser').value = '';
    document.getElementById('stampKey').value = '';
    document.getElementById('stampCardArea').style.display = 'none';
    document.getElementById('stampLoginArea').style.display = 'block';
  });
}

// Icon / headshot example carousel
document.querySelectorAll('[data-icon-carousel]').forEach(carousel => {
  const track = carousel.querySelector('.icon-headshot-track');
  const slides = Array.from(carousel.querySelectorAll('.icon-headshot-slide'));
  const dotsWrap = carousel.querySelector('.icon-carousel-dots');
  const prev = carousel.querySelector('.icon-carousel-prev');
  const next = carousel.querySelector('.icon-carousel-next');
  if (!track || !slides.length) return;

  let activeIndex = 0;
  const dots = slides.map((_, index) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('aria-label', `View example ${index + 1}`);
    dot.addEventListener('click', () => goTo(index));
    dotsWrap?.appendChild(dot);
    return dot;
  });

  const goTo = index => {
    activeIndex = (index + slides.length) % slides.length;
    track.scrollTo({ left: slides[activeIndex].offsetLeft - track.offsetLeft, behavior: 'smooth' });
    dots.forEach((dot, dotIndex) => dot.classList.toggle('active', dotIndex === activeIndex));
  };

  prev?.addEventListener('click', () => goTo(activeIndex - 1));
  next?.addEventListener('click', () => goTo(activeIndex + 1));

  track.addEventListener('scroll', () => {
    const slideWidth = track.clientWidth;
    if (!slideWidth) return;
    const index = Math.round(track.scrollLeft / slideWidth);
    if (index !== activeIndex && index >= 0 && index < slides.length) {
      activeIndex = index;
      dots.forEach((dot, dotIndex) => dot.classList.toggle('active', dotIndex === activeIndex));
    }
  }, { passive: true });

  goTo(0);
});