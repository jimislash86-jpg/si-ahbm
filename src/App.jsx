import React, { useState, useEffect, useMemo } from 'react';
import {
  School,
  Users,
  BookOpen,
  Award,
  BarChart3,
  FileSpreadsheet,
  Printer,
  Search,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Plus,
  Trash2,
  Download,
  Upload,
  ShieldCheck,
  UserCheck,
  GraduationCap,
  TrendingUp,
  Layers,
  Calendar,
  Save,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Monitor,
  Smartphone,
  Sliders,
  Lock,
  LogIn,
  LogOut,
  ArrowLeft,
  KeyRound,
  UserCog,
  ClipboardList,
  RefreshCw,
  Palette,
  Edit3,
  Check,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
  Cell,
} from 'recharts';
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAnalytics } from 'firebase/analytics';
import { getAuth, signInAnonymously, signInWithCustomToken, onAuthStateChanged } from 'firebase/auth';
import {
  getFirestore,
  doc,
  setDoc,
  onSnapshot,
  collection,
} from 'firebase/firestore';

// ============================================================================
// FIREBASE INITIALIZATION
// ============================================================================
const DEFAULT_FIREBASE_CONFIG = {
  apiKey: 'AIzaSyDZFd7bQovKmyHiuOP2GlzV7f6xqtUmNS4',
  authDomain: 'manajemen-sekolah-c8a2a.firebaseapp.com',
  projectId: 'manajemen-sekolah-c8a2a',
  storageBucket: 'manajemen-sekolah-c8a2a.firebasestorage.app',
  messagingSenderId: '514308007115',
  appId: '1:514308007115:web:2fc3971f1818be0149674e',
  measurementId: 'G-HMV56FK14S',
};

let firebaseReady = false;
let auth = null;
let db = null;
let firebaseAnalytics = null;
const appId = typeof __app_id !== 'undefined' ? __app_id : 'sim-ahbm-app';

try {
  const parsedConfig =
    typeof __firebase_config !== 'undefined' && __firebase_config
      ? JSON.parse(__firebase_config)
      : DEFAULT_FIREBASE_CONFIG;

  const app = getApps().length > 0 ? getApp() : initializeApp(parsedConfig);
  auth = getAuth(app);
  db = getFirestore(app);
  if (typeof window !== 'undefined' && parsedConfig.measurementId) {
    try {
      firebaseAnalytics = getAnalytics(app);
    } catch (analyticsErr) {
      console.warn('Firebase Analytics optional skip:', analyticsErr?.message);
    }
  }
  firebaseReady = true;
} catch (err) {
  console.warn('Firebase running in local fallback mode:', err?.message);
}

// ============================================================================
// DEFAULT MASTER DATA (BERSIH TANPA DATA DUMMY)
// ============================================================================
const DEFAULT_SCHOOL_PROFILE = {
  namaPemda: '',
  namaDinas: '',
  namaSekolah: '',
  npsn: '',
  nss: '',
  noTelp: '',
  email: '',
  logoPemdaUrl: '',
  logoSekolahUrl: '',
  kepalaSekolahNama: '',
  kepalaSekolahNip: '',
  ttdKepalaSekolahUrl: '',
  stempelSekolahUrl: '',
  nomorSertifikatPrefix: '421.3/SERT-AHBM',
  tempatCetak: '',
  tanggalCetak: '',
  targetSekolah: 80,
  themeColor: 'indigo',
};

const LAYOUT_THEMES = {
  indigo: {
    id: 'indigo',
    label: 'Indigo Akademik',
    swatch: 'bg-indigo-600',
    primaryBg: 'bg-indigo-600',
    primaryHover: 'hover:bg-indigo-700',
    primaryText: 'text-indigo-600',
    primaryTextDark: 'text-indigo-900',
    softBg: 'bg-indigo-50',
    softBorder: 'border-indigo-200',
    heroGradient: 'bg-slate-900 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900',
    sidebarBg: 'bg-slate-900',
    sidebarBorder: 'border-slate-800',
    sidebarActive: 'bg-indigo-600 text-white shadow-md',
    chartPrimary: '#4f46e5',
  },
  emerald: {
    id: 'emerald',
    label: 'Zamrud Pendidikan',
    swatch: 'bg-emerald-600',
    primaryBg: 'bg-emerald-600',
    primaryHover: 'hover:bg-emerald-700',
    primaryText: 'text-emerald-600',
    primaryTextDark: 'text-emerald-900',
    softBg: 'bg-emerald-50',
    softBorder: 'border-emerald-200',
    heroGradient: 'bg-emerald-950 bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900',
    sidebarBg: 'bg-emerald-950',
    sidebarBorder: 'border-emerald-900',
    sidebarActive: 'bg-emerald-600 text-white shadow-md',
    chartPrimary: '#059669',
  },
  blue: {
    id: 'blue',
    label: 'Biru Nusantara',
    swatch: 'bg-sky-600',
    primaryBg: 'bg-sky-600',
    primaryHover: 'hover:bg-sky-700',
    primaryText: 'text-sky-600',
    primaryTextDark: 'text-sky-900',
    softBg: 'bg-sky-50',
    softBorder: 'border-sky-200',
    heroGradient: 'bg-sky-950 bg-gradient-to-br from-slate-900 via-sky-950 to-slate-900',
    sidebarBg: 'bg-slate-900',
    sidebarBorder: 'border-slate-800',
    sidebarActive: 'bg-sky-600 text-white shadow-md',
    chartPrimary: '#0284c7',
  },
  amber: {
    id: 'amber',
    label: 'Emas & Arang',
    swatch: 'bg-amber-600',
    primaryBg: 'bg-amber-600',
    primaryHover: 'hover:bg-amber-700',
    primaryText: 'text-amber-700',
    primaryTextDark: 'text-amber-950',
    softBg: 'bg-amber-50',
    softBorder: 'border-amber-200',
    heroGradient: 'bg-stone-900 bg-gradient-to-br from-stone-900 via-amber-950 to-stone-900',
    sidebarBg: 'bg-stone-900',
    sidebarBorder: 'border-stone-800',
    sidebarActive: 'bg-amber-600 text-white shadow-md',
    chartPrimary: '#d97706',
  },
};

const DEFAULT_PERIODS = [
  { id: '2026_2027_ganjil', tahunAjaran: '2026/2027', semester: 'Ganjil', aktif: true },
  { id: '2026_2027_genap', tahunAjaran: '2026/2027', semester: 'Genap', aktif: false },
];

const DEFAULT_ASSESSMENT_CATEGORIES = [
  { id: 'RAPOR', kode: 'RAPOR', nama: 'Nilai Akhir Rapor', deskripsi: 'Capaian nilai akhir semester rapor', aktif: true },
  { id: 'PTS', kode: 'PTS', nama: 'Penilaian Tengah Semester (PTS)', deskripsi: 'Evaluasi tengah semester', aktif: true },
  { id: 'PSAS', kode: 'PSAS', nama: 'Penilaian Sumatif Akhir Semester (PSAS)', deskripsi: 'Asesmen sumatif akhir semester', aktif: true },
  { id: 'PSAT', kode: 'PSAT', nama: 'Penilaian Sumatif Akhir Tahun (PSAT)', deskripsi: 'Asesmen sumatif kenaikan kelas', aktif: true },
  { id: 'TRYOUT', kode: 'TRYOUT', nama: 'Try Out / Simulasi Ujian', deskripsi: 'Latihan & pemetaan kesiapan ujian', aktif: true },
];

const DEFAULT_CLASSES = [];

// Kapasitas tetap 12 slot mata pelajaran sesuai flowchart; slot yang belum dipakai dapat dinonaktifkan (Cadangan)
const DEFAULT_SUBJECTS = [
  { slot: 1, kodeMapel: 'PAI', namaMapel: 'Pendidikan Agama & Budi Pekerti', guruNama: '', guruNip: '', aktif: true },
  { slot: 2, kodeMapel: 'PPKN', namaMapel: 'Pendidikan Pancasila', guruNama: '', guruNip: '', aktif: true },
  { slot: 3, kodeMapel: 'BIND', namaMapel: 'Bahasa Indonesia', guruNama: '', guruNip: '', aktif: true },
  { slot: 4, kodeMapel: 'MTK', namaMapel: 'Matematika', guruNama: '', guruNip: '', aktif: true },
  { slot: 5, kodeMapel: 'IPA', namaMapel: 'Ilmu Pengetahuan Alam (IPA)', guruNama: '', guruNip: '', aktif: true },
  { slot: 6, kodeMapel: 'IPS', namaMapel: 'Ilmu Pengetahuan Sosial (IPS)', guruNama: '', guruNip: '', aktif: true },
  { slot: 7, kodeMapel: 'BING', namaMapel: 'Bahasa Inggris', guruNama: '', guruNip: '', aktif: true },
  { slot: 8, kodeMapel: 'PJOK', namaMapel: 'Pendidikan Jasmani & Kesehatan', guruNama: '', guruNip: '', aktif: true },
  { slot: 9, kodeMapel: 'INF', namaMapel: 'Informatika', guruNama: '', guruNip: '', aktif: true },
  { slot: 10, kodeMapel: 'SENI', namaMapel: 'Seni Budaya & Prakarya', guruNama: '', guruNip: '', aktif: true },
  { slot: 11, kodeMapel: 'MULOK1', namaMapel: 'Muatan Lokal 1 (Cadangan)', guruNama: '', guruNip: '', aktif: false },
  { slot: 12, kodeMapel: 'MULOK2', namaMapel: 'Muatan Lokal 2 / Koding & AI (Cadangan)', guruNama: '', guruNip: '', aktif: false },
];

const buildDefaultKKTP = () => {
  const map = {};
  ['7', '8', '9'].forEach((tingkat) => {
    map[tingkat] = {};
    DEFAULT_SUBJECTS.forEach((s) => {
      map[tingkat][s.kodeMapel] = 75;
    });
  });
  return map;
};

// Akun Default Siap Pakai untuk Uji Coba & Operasional Awal
const DEFAULT_ACCOUNTS = [
  { id: 'acc-admin', username: 'admin', password: 'admin123', nama: 'Administrator SIM-AHBM', nip: '-', role: 'administrator', keterangan: 'Akses penuh master data & sistem' },
  { id: 'acc-kepsek', username: 'kepsek', password: 'kepsek123', nama: 'Kepala Sekolah', nip: '-', role: 'kepala_sekolah', keterangan: 'Supervisi rekap & mutu klasikal' },
  { id: 'acc-wali', username: 'walikelas', password: 'wali123', nama: 'Wali Kelas', nip: '-', role: 'wali_kelas', keterangan: 'Import legger & cetak rapor murid' },
  { id: 'acc-guru', username: 'guru', password: 'guru123', nama: 'Guru Mata Pelajaran', nip: '-', role: 'guru', keterangan: 'Input & analisis mutu mapel' },
];

const LOGIN_ROLES_META = [
  {
    id: 'guru',
    title: 'Login Guru Mata Pelajaran',
    shortTitle: 'Guru Mapel',
    subtitle: 'Input nilai per mapel & evaluasi capaian mutu pembelajaran berbasis KKTP',
    icon: BookOpen,
    accent: 'emerald',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    btnClass: 'bg-emerald-600 hover:bg-emerald-700 text-white',
    ringClass: 'focus:ring-emerald-500 border-emerald-300',
    defaultUser: 'guru',
    defaultPass: 'guru123',
  },
  {
    id: 'wali_kelas',
    title: 'Login Wali Kelas',
    shortTitle: 'Wali Kelas',
    subtitle: 'Impor legger 12 mata pelajaran & cetak laporan hasil belajar murid',
    icon: FileSpreadsheet,
    accent: 'indigo',
    badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    btnClass: 'bg-indigo-600 hover:bg-indigo-700 text-white',
    ringClass: 'focus:ring-indigo-500 border-indigo-300',
    defaultUser: 'walikelas',
    defaultPass: 'wali123',
  },
  {
    id: 'kepala_sekolah',
    title: 'Login Kepala Sekolah',
    shortTitle: 'Kepala Sekolah',
    subtitle: 'Supervisi detail rekap nilai & capaian mutu klasikal 1 sekolah',
    icon: Award,
    accent: 'amber',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
    btnClass: 'bg-amber-600 hover:bg-amber-700 text-white',
    ringClass: 'focus:ring-amber-500 border-amber-300',
    defaultUser: 'kepsek',
    defaultPass: 'kepsek123',
  },
  {
    id: 'administrator',
    title: 'Login Administrator',
    shortTitle: 'Administrator',
    subtitle: 'Kelola identitas sekolah, root semester, kategori penilaian, mapel, KKTP & akun',
    icon: ShieldCheck,
    accent: 'slate',
    badgeClass: 'bg-slate-100 text-slate-800 border-slate-300',
    btnClass: 'bg-slate-900 hover:bg-slate-800 text-white',
    ringClass: 'focus:ring-slate-600 border-slate-300',
    defaultUser: 'admin',
    defaultPass: 'admin123',
  },
];

// ============================================================================
// ANALYTICS ENGINE (MESIN PERHITUNGAN SESUAI FLOWCHART)
// ============================================================================
function calculateSubjectStats(scores, kktp = 75) {
  const valid = scores.filter((v) => typeof v === 'number' && !Number.isNaN(v));
  const n = valid.length;
  if (n === 0) {
    return {
      jumlahSiswa: 0,
      rataRata: 0,
      tertinggi: 0,
      terendah: 0,
      simpanganBaku: 0,
      jumlahTuntas: 0,
      jumlahBelumTuntas: 0,
      persenKetuntasan: 0,
    };
  }
  const sum = valid.reduce((a, b) => a + b, 0);
  const rataRata = sum / n;
  const tertinggi = Math.max(...valid);
  const terendah = Math.min(...valid);
  const variance = valid.reduce((acc, v) => acc + Math.pow(v - rataRata, 2), 0) / n;
  const simpanganBaku = Math.sqrt(variance);
  const jumlahTuntas = valid.filter((v) => v >= kktp).length;
  const jumlahBelumTuntas = n - jumlahTuntas;
  const persenKetuntasan = (jumlahTuntas / n) * 100;

  return {
    jumlahSiswa: n,
    rataRata: Number(rataRata.toFixed(2)),
    tertinggi,
    terendah,
    simpanganBaku: Number(simpanganBaku.toFixed(2)),
    jumlahTuntas,
    jumlahBelumTuntas,
    persenKetuntasan: Number(persenKetuntasan.toFixed(1)),
  };
}

function computeCompetitionRank(items, scoreGetter) {
  const sorted = [...items].sort((a, b) => scoreGetter(b) - scoreGetter(a));
  const rankMap = new Map();
  sorted.forEach((item, idx) => {
    const score = scoreGetter(item);
    if (idx > 0 && score === scoreGetter(sorted[idx - 1])) {
      rankMap.set(item.nis, rankMap.get(sorted[idx - 1].nis));
    } else {
      rankMap.set(item.nis, idx + 1);
    }
  });
  return rankMap;
}

function runFullAnalytics({ students, classes, subjects, kktpMap, targetSekolah }) {
  const classTingkatLookup = {};
  classes.forEach((c) => {
    classTingkatLookup[c.id] = c.tingkat;
    classTingkatLookup[c.namaKelas] = c.tingkat;
  });

  // 1. Hitung total & rata-rata tiap siswa
  const enriched = students.map((st) => {
    const tingkat = st.tingkat || classTingkatLookup[st.kelas] || '7';
    let totalNilai = 0;
    let countMapel = 0;
    let jumlahTuntasMapel = 0;

    subjects.forEach((subj) => {
      const val = Number(st.nilai?.[subj.kodeMapel]);
      if (!Number.isNaN(val) && st.nilai?.[subj.kodeMapel] !== undefined && st.nilai?.[subj.kodeMapel] !== '') {
        totalNilai += val;
        countMapel += 1;
        const kktpVal = Number(kktpMap?.[tingkat]?.[subj.kodeMapel] ?? 75);
        if (val >= kktpVal) jumlahTuntasMapel += 1;
      }
    });

    const rataRata = countMapel > 0 ? Number((totalNilai / countMapel).toFixed(2)) : 0;

    return {
      ...st,
      tingkat,
      totalNilai,
      rataRata,
      jumlahTuntasMapel,
      jumlahBelumTuntasMapel: countMapel - jumlahTuntasMapel,
      peringkatMapelKelas: {},
      peringkatMapelTingkatan: {},
    };
  });

  // Kelompokkan per kelas dan per tingkatan
  const byKelas = {};
  const byTingkat = {};
  enriched.forEach((st) => {
    byKelas[st.kelas] = byKelas[st.kelas] || [];
    byKelas[st.kelas].push(st);
    byTingkat[st.tingkat] = byTingkat[st.tingkat] || [];
    byTingkat[st.tingkat].push(st);
  });

  // 2. Peringkat rata-rata semua mapel pada kelas, tingkatan kelas, dan 1 sekolah
  const rankRataKelas = {};
  Object.entries(byKelas).forEach(([kls, list]) => {
    rankRataKelas[kls] = computeCompetitionRank(list, (s) => s.rataRata);
  });

  const rankRataTingkat = {};
  Object.entries(byTingkat).forEach(([tkt, list]) => {
    rankRataTingkat[tkt] = computeCompetitionRank(list, (s) => s.rataRata);
  });

  const rankRataSekolah = computeCompetitionRank(enriched, (s) => s.rataRata);

  // 3. Peringkat nilai tiap mata pelajaran pada kelas dan tingkatan kelas
  subjects.forEach((subj) => {
    const kode = subj.kodeMapel;
    const rankMapelPerKelas = {};
    Object.entries(byKelas).forEach(([kls, list]) => {
      rankMapelPerKelas[kls] = computeCompetitionRank(list, (s) => Number(s.nilai?.[kode] ?? -1));
    });

    const rankMapelPerTingkat = {};
    Object.entries(byTingkat).forEach(([tkt, list]) => {
      rankMapelPerTingkat[tkt] = computeCompetitionRank(list, (s) => Number(s.nilai?.[kode] ?? -1));
    });

    enriched.forEach((st) => {
      st.peringkatMapelKelas[kode] = rankMapelPerKelas[st.kelas]?.get(st.nis) || '-';
      st.peringkatMapelTingkatan[kode] = rankMapelPerTingkat[st.tingkat]?.get(st.nis) || '-';
    });
  });

  const finalStudents = enriched.map((st) => ({
    ...st,
    peringkatRataKelas: rankRataKelas[st.kelas]?.get(st.nis) || '-',
    totalSiswaKelas: byKelas[st.kelas]?.length || 0,
    peringkatRataTingkatan: rankRataTingkat[st.tingkat]?.get(st.nis) || '-',
    totalSiswaTingkatan: byTingkat[st.tingkat]?.length || 0,
    peringkatRataSekolah: rankRataSekolah.get(st.nis) || '-',
    totalSiswaSekolah: enriched.length || 0,
  }));

  // 4. Pengelolaan data tiap mata pelajaran & Capaian Kualitas Pembelajaran Guru (Klasikal 1 Sekolah & per Kelas)
  const subjectAnalytics = subjects.map((subj) => {
    const kode = subj.kodeMapel;
    const allScores = finalStudents
      .map((st) => Number(st.nilai?.[kode]))
      .filter((v) => !Number.isNaN(v));

    const kktpRef = Number(kktpMap?.['7']?.[kode] ?? 75);
    const overallStats = calculateSubjectStats(allScores, kktpRef);

    const perKelasStats = Object.entries(byKelas).map(([kls, list]) => {
      const tkt = list[0]?.tingkat || '7';
      const kktpKelas = Number(kktpMap?.[tkt]?.[kode] ?? 75);
      const scores = list.map((s) => Number(s.nilai?.[kode])).filter((v) => !Number.isNaN(v));
      return {
        kelas: kls,
        tingkat: tkt,
        kktp: kktpKelas,
        ...calculateSubjectStats(scores, kktpKelas),
      };
    });

    const perTingkatStats = Object.entries(byTingkat).map(([tkt, list]) => {
      const kktpTkt = Number(kktpMap?.[tkt]?.[kode] ?? 75);
      const scores = list.map((s) => Number(s.nilai?.[kode])).filter((v) => !Number.isNaN(v));
      return {
        tingkat: tkt,
        kktp: kktpTkt,
        ...calculateSubjectStats(scores, kktpTkt),
      };
    });

    const mutuKategori =
      overallStats.rataRata >= targetSekolah
        ? 'Melampaui Target Sekolah'
        : overallStats.rataRata >= kktpRef
        ? 'Tuntas KKTP (Di Bawah Target)'
        : 'Perlu Intervensi Mutu';

    return {
      ...subj,
      kktp: kktpRef,
      targetSekolah,
      ...overallStats,
      perKelasStats,
      perTingkatStats,
      mutuKategori,
    };
  });

  const rataKlasikalSekolah =
    subjectAnalytics.length > 0
      ? Number(
          (
            subjectAnalytics.reduce((acc, item) => acc + item.rataRata, 0) /
            subjectAnalytics.length
          ).toFixed(2)
        )
      : 0;

  const rataKetuntasanSekolah =
    subjectAnalytics.length > 0
      ? Number(
          (
            subjectAnalytics.reduce((acc, item) => acc + item.persenKetuntasan, 0) /
            subjectAnalytics.length
          ).toFixed(1)
        )
      : 0;

  return {
    students: finalStudents,
    byKelas,
    byTingkat,
    subjectAnalytics,
    rataKlasikalSekolah,
    rataKetuntasanSekolah,
  };
}

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  const [user, setUser] = useState(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const [toast, setToast] = useState(null);

  // Autentikasi Portal PTK & Manajemen
  const [authSession, setAuthSession] = useState(null); // { role, nama, nip, username } | null
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [initialLoginRole, setInitialLoginRole] = useState('guru');
  const [initialPublicNis, setInitialPublicNis] = useState('');

  // Multi-Platform Layout State (HP, Tablet, Laptop, PID)
  const [activeRole, setActiveRole] = useState('portal_utama'); // portal_utama | public_nis | administrator | wali_kelas | guru | kepala_sekolah
  const [activeSubTab, setActiveSubTab] = useState('identitas');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);
  const [isPidMode, setIsPidMode] = useState(false);
  const [themeId, setThemeId] = useState('indigo');
  const [isThemeMenuOpen, setIsThemeMenuOpen] = useState(false);

  const theme = useMemo(
    () => LAYOUT_THEMES[themeId] || LAYOUT_THEMES.indigo,
    [themeId]
  );

  // Root Akademik & Master Data
  const [periods, setPeriods] = useState(DEFAULT_PERIODS);
  const [activePeriodId, setActivePeriodId] = useState('2026_2027_ganjil');
  const [assessmentCategories, setAssessmentCategories] = useState(DEFAULT_ASSESSMENT_CATEGORIES);
  const [activeCategoryId, setActiveCategoryId] = useState('RAPOR');
  const [schoolProfile, setSchoolProfile] = useState(DEFAULT_SCHOOL_PROFILE);
  const [classes, setClasses] = useState(DEFAULT_CLASSES);
  const [masterStudents, setMasterStudents] = useState([]); // [{ nis, nisn, nama, jk, kelas, tingkat }]
  const [subjects, setSubjects] = useState(DEFAULT_SUBJECTS);
  const [teacherMappings, setTeacherMappings] = useState([]); // [{ id, teacherAccountId, teacherName, teacherNip, subjectCode, className }]
  const [kktpMap, setKktpMap] = useState(() => buildDefaultKKTP());
  const [accounts, setAccounts] = useState(DEFAULT_ACCOUNTS);
  // studentsByPeriod: { [periodId]: { [categoryId]: Student[] } }
  const [studentsByPeriod, setStudentsByPeriod] = useState({
    '2026_2027_ganjil': { RAPOR: [], PTS: [], PSAS: [], PSAT: [], TRYOUT: [] },
    '2026_2027_genap': { RAPOR: [], PTS: [], PSAS: [], PSAT: [], TRYOUT: [] },
  });

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  // Sinkronisasi Mode PID (Panel Interaktif Digital / Smartboard) ke skala font root
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.style.fontSize = isPidMode ? '18px' : '16px';
    }
    return () => {
      if (typeof document !== 'undefined') {
        document.documentElement.style.fontSize = '16px';
      }
    };
  }, [isPidMode]);

  // 1. Firebase Auth Initialization
  useEffect(() => {
    if (!firebaseReady || !auth) return;
    const initAuth = async () => {
      try {
        if (typeof __initial_auth_token !== 'undefined' && __initial_auth_token) {
          await signInWithCustomToken(auth, __initial_auth_token);
        } else {
          await signInAnonymously(auth);
        }
      } catch (e) {
        console.warn('Auth notice:', e?.message);
      }
    };
    initAuth();
    const unsub = onAuthStateChanged(auth, (u) => setUser(u));
    return () => unsub();
  }, []);

  // 2. Firestore Realtime Listeners
  useEffect(() => {
    if (!firebaseReady || !db || !user) return;

    const unsubProfile = onSnapshot(
      doc(db, 'artifacts', appId, 'public', 'data', 'sim_ahbm_settings', 'school_profile'),
      (snap) => {
        if (snap.exists()) {
          const data = snap.data();
          setSchoolProfile((prev) => ({ ...prev, ...data }));
          if (data.themeColor && LAYOUT_THEMES[data.themeColor]) {
            setThemeId(data.themeColor);
          }
        }
      },
      (err) => console.warn('Profile snapshot info:', err?.message)
    );

    const unsubMeta = onSnapshot(
      doc(db, 'artifacts', appId, 'public', 'data', 'sim_ahbm_settings', 'root_meta'),
      (snap) => {
        if (snap.exists()) {
          const data = snap.data();
          if (data.periods?.length) setPeriods(data.periods);
          if (data.accounts?.length) setAccounts(data.accounts);
        }
      },
      (err) => console.warn('Meta snapshot info:', err?.message)
    );

    const unsubAllPeriods = onSnapshot(
      collection(db, 'artifacts', appId, 'public', 'data', 'sim_ahbm_periods'),
      (querySnap) => {
        const nextBuckets = {};
        querySnap.forEach((docSnap) => {
          const pid = docSnap.id;
          const d = docSnap.data();
          if (d.studentsByCategory) {
            nextBuckets[pid] = d.studentsByCategory;
          } else if (d.students) {
            nextBuckets[pid] = { RAPOR: d.students };
          }
          if (pid === activePeriodId) {
            if (d.classes) setClasses(d.classes);
            if (d.masterStudents) setMasterStudents(d.masterStudents);
            if (d.subjects) setSubjects(d.subjects);
            if (d.teacherMappings) setTeacherMappings(d.teacherMappings);
            if (d.kktpMap) setKktpMap(d.kktpMap);
            if (d.assessmentCategories?.length) setAssessmentCategories(d.assessmentCategories);
          }
        });
        if (Object.keys(nextBuckets).length > 0) {
          setStudentsByPeriod((prev) => ({ ...prev, ...nextBuckets }));
        }
      },
      (err) => console.warn('All periods snapshot info:', err?.message)
    );

    return () => {
      unsubProfile();
      unsubMeta();
      unsubAllPeriods();
    };
  }, [user, activePeriodId]);

  // Persist Helpers
  const persistSchoolProfile = async (nextProfile) => {
    setSchoolProfile(nextProfile);
    if (nextProfile.themeColor && LAYOUT_THEMES[nextProfile.themeColor]) {
      setThemeId(nextProfile.themeColor);
    }
    if (!firebaseReady || !db) return;
    setIsSyncing(true);
    try {
      await setDoc(
        doc(db, 'artifacts', appId, 'public', 'data', 'sim_ahbm_settings', 'school_profile'),
        nextProfile,
        { merge: true }
      );
    } catch (e) {
      console.warn('Gagal simpan profil sekolah:', e?.message);
    } finally {
      setIsSyncing(false);
    }
  };

  const handleChangeTheme = (nextThemeId) => {
    setThemeId(nextThemeId);
    persistSchoolProfile({ ...schoolProfile, themeColor: nextThemeId });
    showToast(`Tema layout diubah ke ${LAYOUT_THEMES[nextThemeId]?.label}.`);
  };

  const persistPeriodsList = async (nextPeriods) => {
    setPeriods(nextPeriods);
    if (!firebaseReady || !db) return;
    try {
      await setDoc(
        doc(db, 'artifacts', appId, 'public', 'data', 'sim_ahbm_settings', 'root_meta'),
        { periods: nextPeriods },
        { merge: true }
      );
    } catch (e) {
      console.warn('Gagal simpan periode:', e?.message);
    }
  };

  const persistAccounts = async (nextAccounts) => {
    setAccounts(nextAccounts);
    if (!firebaseReady || !db) return;
    try {
      await setDoc(
        doc(db, 'artifacts', appId, 'public', 'data', 'sim_ahbm_settings', 'root_meta'),
        { accounts: nextAccounts },
        { merge: true }
      );
    } catch (e) {
      console.warn('Gagal simpan akun:', e?.message);
    }
  };

  const persistPeriodData = async (nextData = {}) => {
    const updatedCategories = nextData.assessmentCategories ?? assessmentCategories;
    const updatedClasses = nextData.classes ?? classes;
    const updatedMasterStudents = nextData.masterStudents ?? masterStudents;
    const updatedSubjects = nextData.subjects ?? subjects;
    const updatedTeacherMappings = nextData.teacherMappings ?? teacherMappings;
    const updatedKktp = nextData.kktpMap ?? kktpMap;
    const updatedPeriodCategories =
      nextData.studentsByCategory ?? studentsByPeriod[activePeriodId] ?? {};

    if (nextData.assessmentCategories) setAssessmentCategories(updatedCategories);
    if (nextData.classes) setClasses(updatedClasses);
    if (nextData.masterStudents) setMasterStudents(updatedMasterStudents);
    if (nextData.subjects) setSubjects(updatedSubjects);
    if (nextData.teacherMappings) setTeacherMappings(updatedTeacherMappings);
    if (nextData.kktpMap) setKktpMap(updatedKktp);
    if (nextData.studentsByCategory) {
      setStudentsByPeriod((prev) => ({
        ...prev,
        [activePeriodId]: updatedPeriodCategories,
      }));
    }

    if (!firebaseReady || !db) return;
    setIsSyncing(true);
    try {
      await setDoc(
        doc(db, 'artifacts', appId, 'public', 'data', 'sim_ahbm_periods', activePeriodId),
        {
          assessmentCategories: updatedCategories,
          classes: updatedClasses,
          masterStudents: updatedMasterStudents,
          subjects: updatedSubjects,
          teacherMappings: updatedTeacherMappings,
          kktpMap: updatedKktp,
          studentsByCategory: updatedPeriodCategories,
          updatedAt: new Date().toISOString(),
        },
        { merge: true }
      );
    } catch (e) {
      console.warn('Gagal menyinkronkan data periode:', e?.message);
    } finally {
      setIsSyncing(false);
    }
  };

  // Hitung seluruh analisis otomatis sesuai Flowchart untuk Kategori Penilaian aktif
  const activePeriodObj = useMemo(
    () => periods.find((p) => p.id === activePeriodId) || periods[0],
    [periods, activePeriodId]
  );

  const activeCategoryObj = useMemo(
    () =>
      assessmentCategories.find((c) => c.id === activeCategoryId) ||
      assessmentCategories[0] ||
      DEFAULT_ASSESSMENT_CATEGORIES[0],
    [assessmentCategories, activeCategoryId]
  );

  const activeSubjects = useMemo(
    () => subjects.filter((s) => s.aktif !== false),
    [subjects]
  );

  const currentStudents = useMemo(() => {
    const periodBucket = studentsByPeriod[activePeriodId] || {};
    return periodBucket[activeCategoryObj.id] || [];
  }, [studentsByPeriod, activePeriodId, activeCategoryObj]);

  const analytics = useMemo(
    () =>
      runFullAnalytics({
        students: currentStudents,
        classes,
        subjects: activeSubjects,
        kktpMap,
        targetSekolah: Number(schoolProfile.targetSekolah) || 80,
      }),
    [currentStudents, classes, activeSubjects, kktpMap, schoolProfile.targetSekolah]
  );

  const updateCurrentStudents = (nextStudentsList) => {
    const currentBucket = studentsByPeriod[activePeriodId] || {};
    const nextBucket = {
      ...currentBucket,
      [activeCategoryObj.id]: nextStudentsList,
    };
    persistPeriodData({ studentsByCategory: nextBucket });
  };

  // Sinkronkan Master Data Siswa ke satu atau seluruh kategori penilaian (tanpa menimpa nilai yang sudah diinput)
  const handleSyncMasterStudentsToCategories = (
    targetCategoryIds = null,
    customMasterList = null
  ) => {
    const sourceMaster = customMasterList || masterStudents;
    if (sourceMaster.length === 0) {
      showToast('Master Data Siswa masih kosong.', 'error');
      return;
    }
    const catsToSync =
      targetCategoryIds && targetCategoryIds.length > 0
        ? targetCategoryIds
        : assessmentCategories.filter((c) => c.aktif !== false).map((c) => c.id);

    const currentBucket = { ...(studentsByPeriod[activePeriodId] || {}) };
    const classLookup = new Map(classes.map((c) => [c.namaKelas.toUpperCase(), c]));

    catsToSync.forEach((catId) => {
      const existingList = currentBucket[catId] || [];
      const existingByNis = new Map(existingList.map((s) => [String(s.nis), s]));

      const merged = sourceMaster.map((m) => {
        const prev = existingByNis.get(String(m.nis));
        const clsObj = classLookup.get((m.kelas || '').toUpperCase());
        const defaultScores = {};
        activeSubjects.forEach((subj) => {
          defaultScores[subj.kodeMapel] = prev?.nilai?.[subj.kodeMapel] ?? 0;
        });

        return {
          nis: String(m.nis),
          nisn: m.nisn || '',
          nama: m.nama,
          jk: m.jk || 'L',
          kelas: (m.kelas || '').toUpperCase(),
          tingkat: clsObj?.tingkat || m.tingkat || '7',
          nilai: prev ? { ...defaultScores, ...prev.nilai } : defaultScores,
        };
      });

      currentBucket[catId] = merged;
    });

    persistPeriodData({
      masterStudents: sourceMaster,
      studentsByCategory: currentBucket,
    });
    showToast(
      `Data ${sourceMaster.length} siswa disinkronkan ke ${catsToSync.length} kategori penilaian.`
    );
  };

  // Reset / Kosongkan data lama di Firestore jika sebelumnya pernah terisi data dummy
  const handleResetAllDummyData = async () => {
    const emptyCategories = { RAPOR: [], PTS: [], PSAS: [], PSAT: [], TRYOUT: [] };
    setSchoolProfile(DEFAULT_SCHOOL_PROFILE);
    setClasses([]);
    setMasterStudents([]);
    setSubjects(DEFAULT_SUBJECTS);
    setTeacherMappings([]);
    setKktpMap(buildDefaultKKTP());
    setAssessmentCategories(DEFAULT_ASSESSMENT_CATEGORIES);
    setActiveCategoryId('RAPOR');
    setAccounts(DEFAULT_ACCOUNTS);
    setStudentsByPeriod({
      '2026_2027_ganjil': emptyCategories,
      '2026_2027_genap': emptyCategories,
    });

    if (firebaseReady && db) {
      setIsSyncing(true);
      try {
        await setDoc(
          doc(db, 'artifacts', appId, 'public', 'data', 'sim_ahbm_settings', 'school_profile'),
          DEFAULT_SCHOOL_PROFILE
        );
        await setDoc(
          doc(db, 'artifacts', appId, 'public', 'data', 'sim_ahbm_settings', 'root_meta'),
          { periods: DEFAULT_PERIODS, accounts: DEFAULT_ACCOUNTS }
        );
        await setDoc(
          doc(db, 'artifacts', appId, 'public', 'data', 'sim_ahbm_periods', activePeriodId),
          {
            assessmentCategories: DEFAULT_ASSESSMENT_CATEGORIES,
            classes: [],
            masterStudents: [],
            subjects: DEFAULT_SUBJECTS,
            teacherMappings: [],
            kktpMap: buildDefaultKKTP(),
            studentsByCategory: emptyCategories,
            updatedAt: new Date().toISOString(),
          }
        );
      } catch (e) {
        console.warn('Reset sync info:', e?.message);
      } finally {
        setIsSyncing(false);
      }
    }
    showToast('Seluruh data dikosongkan & akun default siap digunakan.');
  };

  // Struktur Navigasi Hybrid Sidebar berdasarkan Role
  const navGroups = useMemo(() => {
    const groups = [
      {
        groupLabel: 'Akses Cepat & Publik',
        items: [
          {
            id: 'portal_utama',
            label: 'Portal Utama Sekolah',
            shortLabel: 'Beranda',
            icon: School,
            defaultSubTab: '',
            subItems: [],
          },
          {
            id: 'public_nis',
            label: 'Portal Murid / Orang Tua',
            shortLabel: 'Cek NIS',
            icon: Search,
            defaultSubTab: '',
            subItems: [],
          },
        ],
      },
    ];

    if (authSession) {
      const inputItems = [];
      const outputItems = [];

      if (authSession.role === 'administrator') {
        inputItems.push({
          id: 'administrator',
          label: 'Administrator Sekolah',
          shortLabel: 'Admin',
          icon: ShieldCheck,
          defaultSubTab: 'identitas',
          subItems: [
            { id: 'identitas', label: '1. Identitas & Kop Sekolah' },
            { id: 'akademik', label: '2. Akademik & Multi-Penilaian' },
            { id: 'kelas', label: '3. Kelas & Mapping Wali' },
            { id: 'siswa', label: '4. Data Master Siswa' },
            { id: 'mapel', label: '5. Mapel & Mapping Guru' },
            { id: 'kktp', label: '6. Data KKTP & Target' },
            { id: 'akun', label: '7. Data Akun & Password' },
          ],
        });
        inputItems.push({
          id: 'wali_kelas',
          label: 'Wali Kelas (Legger & Rapor)',
          shortLabel: 'Wali Kelas',
          icon: FileSpreadsheet,
          defaultSubTab: 'legger',
          subItems: [
            { id: 'legger', label: 'Import & Input Legger' },
            { id: 'rapor', label: 'Cetak Rapor Capaian' },
            { id: 'sertifikat', label: 'Cetak Sertifikat Prestasi' },
          ],
        });
        outputItems.push(
          {
            id: 'guru',
            label: 'Guru Mata Pelajaran',
            shortLabel: 'Guru Mapel',
            icon: BookOpen,
            defaultSubTab: '',
            subItems: [],
          },
          {
            id: 'kepala_sekolah',
            label: 'Kepala Sekolah',
            shortLabel: 'Kepsek',
            icon: Award,
            defaultSubTab: 'mutu_klasikal',
            subItems: [
              { id: 'mutu_klasikal', label: 'Mutu Mapel & Klasikal' },
              { id: 'rekap_siswa', label: 'Detail Rekap Nilai Siswa' },
            ],
          }
        );
      } else if (authSession.role === 'wali_kelas') {
        inputItems.push({
          id: 'wali_kelas',
          label: 'Wali Kelas (Legger & Rapor)',
          shortLabel: 'Wali Kelas',
          icon: FileSpreadsheet,
          defaultSubTab: 'legger',
          subItems: [
            { id: 'legger', label: 'Import & Input Legger' },
            { id: 'rapor', label: 'Cetak Rapor Capaian' },
            { id: 'sertifikat', label: 'Cetak Sertifikat Prestasi' },
          ],
        });
      } else if (authSession.role === 'guru') {
        outputItems.push({
          id: 'guru',
          label: 'Guru Mata Pelajaran',
          shortLabel: 'Guru Mapel',
          icon: BookOpen,
          defaultSubTab: '',
          subItems: [],
        });
      } else if (authSession.role === 'kepala_sekolah') {
        outputItems.push({
          id: 'kepala_sekolah',
          label: 'Kepala Sekolah',
          shortLabel: 'Kepsek',
          icon: Award,
          defaultSubTab: 'mutu_klasikal',
          subItems: [
            { id: 'mutu_klasikal', label: 'Mutu Mapel & Klasikal' },
            { id: 'rekap_siswa', label: 'Detail Rekap Nilai Siswa' },
          ],
        });
      }

      if (inputItems.length > 0) {
        groups.push({ groupLabel: 'Input & Pengolahan Data', items: inputItems });
      }
      if (outputItems.length > 0) {
        outputItems.push({
          id: 'tren_nilai',
          label: 'Tren & Pertumbuhan Nilai',
          shortLabel: 'Tren Nilai',
          icon: TrendingUp,
          defaultSubTab: 'klasikal_mapel',
          subItems: [
            { id: 'klasikal_mapel', label: 'Tren Klasikal & Mapel' },
            { id: 'matriks_kelas', label: 'Matriks Tren Per Kelas' },
            { id: 'profil_murid', label: 'Grafik Individual Murid' },
          ],
        });
        groups.push({ groupLabel: 'Output & Evaluasi Mutu', items: outputItems });
      }
    }

    return groups;
  }, [authSession]);

  const handleNavigate = (roleId, subTabId = '') => {
    if (['administrator', 'wali_kelas', 'guru', 'kepala_sekolah', 'tren_nilai'].includes(roleId) && !authSession) {
      setInitialLoginRole(roleId === 'tren_nilai' ? 'kepala_sekolah' : roleId);
      setIsLoginModalOpen(true);
      setIsMobileDrawerOpen(false);
      return;
    }

    setActiveRole(roleId);
    if (subTabId) {
      setActiveSubTab(subTabId);
    } else {
      const flat = navGroups.flatMap((g) => g.items);
      const found = flat.find((i) => i.id === roleId);
      if (found?.defaultSubTab) setActiveSubTab(found.defaultSubTab);
    }
    setIsMobileDrawerOpen(false);
  };

  const openLoginForRole = (roleId = 'guru') => {
    setInitialLoginRole(roleId);
    setIsLoginModalOpen(true);
    setIsMobileDrawerOpen(false);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleLoginSuccess = (sessionData) => {
    setAuthSession(sessionData);
    setIsLoginModalOpen(false);
    const defaultTabs = {
      administrator: 'identitas',
      wali_kelas: 'legger',
      guru: '',
      kepala_sekolah: 'mutu_klasikal',
    };
    setActiveRole(sessionData.role);
    setActiveSubTab(defaultTabs[sessionData.role] || '');
    showToast(`Selamat datang, ${sessionData.nama}!`);
  };

  const handleLogout = () => {
    setAuthSession(null);
    setActiveRole('portal_utama');
    setIsMobileDrawerOpen(false);
    showToast('Anda telah keluar dari sesi PTK / Manajemen.');
  };

  const handleQuickSearchFromPortal = (nisValue) => {
    setInitialPublicNis(nisValue);
    setActiveRole('public_nis');
  };

  const activePageTitle = useMemo(() => {
    const flat = navGroups.flatMap((g) => g.items);
    return flat.find((i) => i.id === activeRole)?.label || 'SIM-AHBM';
  }, [navGroups, activeRole]);

  const isPublicLayout =
    (activeRole === 'portal_utama' || activeRole === 'public_nis') &&
    !authSession &&
    !isLoginModalOpen;

  // ============================================================================
  // HALAMAN LOGIN PTK & ADMINISTRATOR (GURU, WALI KELAS, KEPSEK, ADMIN)
  // ============================================================================
  if (isLoginModalOpen) {
    return (
      <div className="min-h-screen bg-slate-100 text-slate-800 flex flex-col">
        {toast ? (
          <div className="fixed top-4 right-4 z-50">
            <div
              className={`flex items-center gap-2.5 px-4 py-3 rounded-xl shadow-lg text-sm font-medium text-white ${
                toast.type === 'error' ? 'bg-rose-600' : 'bg-emerald-600'
              }`}
            >
              {toast.type === 'error' ? (
                <AlertTriangle className="w-4 h-4 shrink-0" />
              ) : (
                <CheckCircle2 className="w-4 h-4 shrink-0" />
              )}
              <span>{toast.message}</span>
            </div>
          </div>
        ) : null}

        <LoginPortalView
          schoolProfile={schoolProfile}
          activePeriod={activePeriodObj}
          accounts={accounts}
          initialRole={initialLoginRole}
          onLoginSuccess={handleLoginSuccess}
          onBackToPortal={() => setIsLoginModalOpen(false)}
          isPidMode={isPidMode}
          onTogglePidMode={() => setIsPidMode((v) => !v)}
          theme={theme}
        />

        <footer className="no-print border-t border-slate-200 bg-white py-4 px-4 text-center text-xs text-slate-600">
          SIM-AHBM • Sistem Informasi Manajemen Analisis Hasil Belajar Murid
          {schoolProfile.namaSekolah ? ` — ${schoolProfile.namaSekolah}` : ''}
        </footer>

        <FloatingThemeSwitcher
          theme={theme}
          themeId={themeId}
          isOpen={isThemeMenuOpen}
          onToggle={() => setIsThemeMenuOpen((v) => !v)}
          onSelectTheme={(id) => {
            handleChangeTheme(id);
            setIsThemeMenuOpen(false);
          }}
        />
      </div>
    );
  }

  // ============================================================================
  // PORTAL UTAMA & PORTAL PUBLIK (SAAT BELUM LOGIN SEBAGAI PTK/ADMIN)
  // ============================================================================
  if (isPublicLayout) {
    return (
      <div className="min-h-screen bg-slate-100 text-slate-800 flex flex-col">
        <style>{`
          @media print {
            @page { size: A4 portrait; margin: 12mm 14mm; }
            .no-print { display: none !important; }
            .print-only { display: block !important; }
            body, html { background: #ffffff !important; color: #000000 !important; font-size: 10.5pt !important; }
            .print-sheet { box-shadow: none !important; border: none !important; padding: 0 !important; margin: 0 !important; width: 100% !important; max-width: 100% !important; background: #ffffff !important; }
            table.official-print-table { width: 100% !important; border-collapse: collapse !important; font-size: 9.5pt !important; }
            table.official-print-table th, table.official-print-table td { border: 1px solid #1e293b !important; padding: 5px 7px !important; color: #000000 !important; }
            table.official-print-table thead th { background-color: #f1f5f9 !important; font-weight: 700 !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
            tr { break-inside: avoid !important; page-break-inside: avoid !important; }
          }
        `}</style>
        {toast && (
          <div className="no-print fixed top-4 right-4 z-50">
            <div
              className={`flex items-center gap-2.5 px-4 py-3 rounded-xl shadow-lg text-sm font-medium text-white ${
                toast.type === 'error' ? 'bg-rose-600' : 'bg-emerald-600'
              }`}
            >
              {toast.type === 'error' ? (
                <AlertTriangle className="w-4 h-4 shrink-0" />
              ) : (
                <CheckCircle2 className="w-4 h-4 shrink-0" />
              )}
              <span>{toast.message}</span>
            </div>
          </div>
        )}

        {/* Top Navbar Portal Utama */}
        <header className="no-print sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
            <div
              onClick={() => setActiveRole('portal_utama')}
              className="flex items-center gap-3 cursor-pointer"
            >
              <div className={`w-10 h-10 rounded-xl ${theme.primaryBg} text-white flex items-center justify-center font-black text-lg shadow-sm`}>
                S
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-base sm:text-lg tracking-tight text-slate-900">
                    SIM-AHBM
                  </span>
                  <span className={`hidden sm:inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${theme.softBg} ${theme.primaryTextDark} border ${theme.softBorder}`}>
                    Portal Terpadu
                  </span>
                </div>
                <p className="text-[11px] text-slate-500">
                  {schoolProfile.namaSekolah || 'Sistem Informasi Manajemen Analisis Hasil Belajar Murid'}
                </p>
              </div>
            </div>

            {/* Kontrol Global: Periode Akademik, Kategori Penilaian, Tema Warna, Mode PID & Akses */}
            <div className="flex items-center gap-2 flex-wrap">
              <div className="flex items-center gap-1.5 bg-slate-100 border border-slate-200 rounded-xl px-2.5 py-1.5">
                <Calendar className={`w-3.5 h-3.5 ${theme.primaryText} shrink-0`} />
                <select
                  value={activePeriodId}
                  onChange={(e) => setActivePeriodId(e.target.value)}
                  aria-label="Pilih Tahun Ajaran dan Semester"
                  className="bg-transparent text-xs font-bold text-slate-800 focus:outline-hidden cursor-pointer"
                >
                  {periods.map((p) => (
                    <option key={p.id} value={p.id}>
                      TA {p.tahunAjaran} ({p.semester})
                    </option>
                  ))}
                </select>
              </div>

              <div className={`flex items-center gap-1.5 ${theme.softBg} border ${theme.softBorder} rounded-xl px-2.5 py-1.5`}>
                <ClipboardList className={`w-3.5 h-3.5 ${theme.primaryText} shrink-0`} />
                <select
                  value={activeCategoryObj.id}
                  onChange={(e) => setActiveCategoryId(e.target.value)}
                  aria-label="Pilih Kategori Penilaian"
                  className={`bg-transparent text-xs font-extrabold ${theme.primaryTextDark} focus:outline-hidden cursor-pointer`}
                >
                  {assessmentCategories
                    .filter((c) => c.aktif !== false)
                    .map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.nama}
                      </option>
                    ))}
                </select>
              </div>

              {/* Pemilih Tema Warna */}
              <div className="flex items-center gap-1 bg-slate-100 border border-slate-200 rounded-xl px-2 py-1.5" title="Ganti Tema Warna Layout">
                <Palette className="w-3.5 h-3.5 text-slate-500 mr-0.5" />
                {Object.values(LAYOUT_THEMES).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => handleChangeTheme(t.id)}
                    title={t.label}
                    className={`w-4 h-4 rounded-full ${t.swatch} transition-transform cursor-pointer ${
                      themeId === t.id ? 'ring-2 ring-offset-1 ring-slate-900 scale-110' : 'opacity-70 hover:opacity-100'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => setIsPidMode((v) => !v)}
                title="Mode PID / Layar Interaktif Besar"
                className={`hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                  isPidMode
                    ? 'bg-amber-500 text-slate-950 border-amber-400'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                <Monitor className="w-3.5 h-3.5" />
                <span>{isPidMode ? 'PID Aktif' : 'Mode PID'}</span>
              </button>

              {activeRole === 'public_nis' && (
                <button
                  type="button"
                  onClick={() => setActiveRole('portal_utama')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Beranda</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => openLoginForRole('guru')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold ${theme.primaryBg} ${theme.primaryHover} text-white shadow-xs transition-colors cursor-pointer`}
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Login PTK / Admin</span>
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
          {activeRole === 'portal_utama' ? (
            <PortalUtamaView
              schoolProfile={schoolProfile}
              activePeriod={activePeriodObj}
              activeCategory={activeCategoryObj}
              analytics={analytics}
              classes={classes}
              activeSubjectsCount={activeSubjects.length}
              onSearchNis={handleQuickSearchFromPortal}
              onOpenRoleLogin={openLoginForRole}
              theme={theme}
            />
          ) : (
            <PublicNisView
              schoolProfile={schoolProfile}
              activePeriod={activePeriodObj}
              activeCategory={activeCategoryObj}
              classes={classes}
              analytics={analytics}
              subjects={activeSubjects}
              initialNis={initialPublicNis}
              onClearInitialNis={() => setInitialPublicNis('')}
            />
          )}
        </main>

        <footer className="no-print border-t border-slate-200 bg-white py-4 px-4 text-center text-xs text-slate-500">
          SIM-AHBM • Sistem Informasi Manajemen Analisis Hasil Belajar Murid
          {schoolProfile.namaSekolah ? ` — ${schoolProfile.namaSekolah}` : ''}
        </footer>
      </div>
    );
  }

  // ============================================================================
  // WORKSPACE INTERNAL (COLLAPSIBLE SIDEBAR MULTI-PLATFORM SETELAH LOGIN)
  // ============================================================================
  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 flex flex-col lg:flex-row">
      {/* Print Styles */}
      <style>{`
        @media print {
          @page { size: A4 portrait; margin: 12mm 14mm; }
          .no-print { display: none !important; }
          .print-only { display: block !important; }
          body, html { background: #ffffff !important; color: #000000 !important; font-size: 10.5pt !important; }
          .print-sheet { box-shadow: none !important; border: none !important; padding: 0 !important; margin: 0 !important; width: 100% !important; max-width: 100% !important; background: #ffffff !important; }
          table.official-print-table { width: 100% !important; border-collapse: collapse !important; font-size: 9.5pt !important; }
          table.official-print-table th, table.official-print-table td { border: 1px solid #1e293b !important; padding: 5px 7px !important; color: #000000 !important; }
          table.official-print-table thead th { background-color: #f1f5f9 !important; font-weight: 700 !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          tr { break-inside: avoid !important; page-break-inside: avoid !important; }
        }
      `}</style>

      {/* Toast Notification */}
      {toast && (
        <div className="no-print fixed top-4 right-4 z-50 animate-fade-in">
          <div
            className={`flex items-center gap-2.5 px-4 py-3 rounded-xl shadow-lg text-sm font-medium text-white ${
              toast.type === 'error' ? 'bg-rose-600' : 'bg-emerald-600'
            }`}
          >
            {toast.type === 'error' ? (
              <AlertTriangle className="w-4 h-4 shrink-0" />
            ) : (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            )}
            <span>{toast.message}</span>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MOBILE / TABLET SLIDE-OVER DRAWER SIDEBAR                             */}
      {/* ==================================================================== */}
      {isMobileDrawerOpen && (
        <div className="no-print fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs"
            onClick={() => setIsMobileDrawerOpen(false)}
          />
          <aside className="relative w-80 max-w-[85vw] bg-slate-900 text-slate-100 h-full flex flex-col shadow-2xl z-10">
            <div className="p-4 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center font-black text-white">
                  S
                </div>
                <div>
                  <h1 className="font-extrabold text-base tracking-tight text-white">SIM-AHBM</h1>
                  <p className="text-[11px] text-slate-400">Multi-Platform Workspace</p>
                </div>
              </div>
              <button
                onClick={() => setIsMobileDrawerOpen(false)}
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
                aria-label="Tutup Menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-3 space-y-5">
              {navGroups.map((group) => (
                <div key={group.groupLabel}>
                  <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                    {group.groupLabel}
                  </p>
                  <div className="space-y-1">
                    {group.items.map((item) => {
                      const Icon = item.icon;
                      const isActive = activeRole === item.id;
                      return (
                        <div key={item.id}>
                          <button
                            onClick={() => handleNavigate(item.id)}
                            className={`w-full flex items-center justify-between px-3 py-3 rounded-xl text-sm font-semibold transition-all ${
                              isActive
                                ? 'bg-indigo-600 text-white shadow-sm'
                                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                            }`}
                          >
                            <span className="flex items-center gap-3">
                              <Icon className="w-5 h-5 shrink-0" />
                              <span>{item.label}</span>
                            </span>
                            {item.subItems.length > 0 && (
                              <ChevronDown
                                className={`w-4 h-4 transition-transform ${
                                  isActive ? 'rotate-180' : ''
                                }`}
                              />
                            )}
                          </button>

                          {isActive && item.subItems.length > 0 && (
                            <div className="mt-1 ml-4 pl-3 border-l border-slate-700 space-y-1">
                              {item.subItems.map((sub) => (
                                <button
                                  key={sub.id}
                                  onClick={() => handleNavigate(item.id, sub.id)}
                                  className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                                    activeSubTab === sub.id
                                      ? 'bg-slate-800 text-indigo-300 font-bold'
                                      : 'text-slate-400 hover:text-white'
                                  }`}
                                >
                                  {sub.label}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="p-3 border-t border-slate-800 space-y-2">
              {authSession && (
                <div className="px-3 py-2.5 rounded-xl bg-slate-800/90 border border-slate-700 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-white truncate">{authSession.nama}</p>
                    <p className="text-[10px] text-indigo-300 uppercase font-semibold">
                      {authSession.role.replace('_', ' ')}
                    </p>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="p-2 rounded-lg bg-rose-500/20 text-rose-300 hover:bg-rose-500 hover:text-white"
                    title="Keluar Sesi"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              )}

              <button
                onClick={() => setIsPidMode((v) => !v)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold border transition-colors ${
                  isPidMode
                    ? 'bg-amber-500 text-slate-950 border-amber-400'
                    : 'bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700'
                }`}
              >
                <span className="flex items-center gap-2">
                  <Monitor className="w-4 h-4" />
                  <span>Mode PID / Layar Besar</span>
                </span>
                <span>{isPidMode ? 'ON' : 'OFF'}</span>
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* ==================================================================== */}
      {/* DESKTOP / LAPTOP / PID COLLAPSIBLE SIDEBAR                           */}
      {/* ==================================================================== */}
      <aside
        className={`no-print hidden lg:flex flex-col ${theme.sidebarBg} text-slate-100 shrink-0 sticky top-0 h-screen transition-all duration-300 border-r ${theme.sidebarBorder} ${
          isSidebarCollapsed ? 'w-20' : 'w-72'
        }`}
      >
        {/* Brand Header & Collapse Toggle */}
        <div className={`p-4 border-b ${theme.sidebarBorder} flex items-center justify-between gap-2`}>
          <div className="flex items-center gap-3 overflow-hidden">
            <div className={`w-10 h-10 rounded-xl ${theme.primaryBg} flex items-center justify-center font-black text-lg text-white shrink-0 shadow-md`}>
              S
            </div>
            {!isSidebarCollapsed && (
              <div className="truncate">
                <h1 className="font-extrabold text-base tracking-tight text-white leading-tight">
                  SIM-AHBM
                </h1>
                <p className="text-[11px] text-slate-400 truncate">
                  Analisis Hasil Belajar Murid
                </p>
              </div>
            )}
          </div>

          <button
            onClick={() => setIsSidebarCollapsed((v) => !v)}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 shrink-0"
            title={isSidebarCollapsed ? 'Perluas Sidebar' : 'Ciutkan Sidebar (Lega untuk Tabel)'}
          >
            {isSidebarCollapsed ? (
              <ChevronRight className="w-4 h-4" />
            ) : (
              <ChevronLeft className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 overflow-y-auto p-3 space-y-5">
          {navGroups.map((group) => (
            <div key={group.groupLabel}>
              {!isSidebarCollapsed && (
                <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                  {group.groupLabel}
                </p>
              )}
              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeRole === item.id;
                  return (
                    <div key={item.id}>
                      <button
                        onClick={() => handleNavigate(item.id)}
                        title={isSidebarCollapsed ? item.label : undefined}
                        className={`w-full flex items-center ${
                          isSidebarCollapsed ? 'justify-center px-2' : 'justify-between px-3'
                        } py-3 rounded-xl text-xs font-bold transition-all ${
                          isActive
                            ? theme.sidebarActive
                            : 'text-slate-300 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        <span className="flex items-center gap-3 min-w-0">
                          <Icon className="w-5 h-5 shrink-0" />
                          {!isSidebarCollapsed && <span className="truncate">{item.label}</span>}
                        </span>
                        {!isSidebarCollapsed && item.subItems.length > 0 && (
                          <ChevronDown
                            className={`w-4 h-4 shrink-0 transition-transform ${
                              isActive ? 'rotate-180' : ''
                            }`}
                          />
                        )}
                      </button>

                      {/* Sub-menu Accordion saat Sidebar Terbuka */}
                      {!isSidebarCollapsed && isActive && item.subItems.length > 0 && (
                        <div className="mt-1 ml-4 pl-3 border-l border-slate-700 space-y-1">
                          {item.subItems.map((sub) => (
                            <button
                              key={sub.id}
                              onClick={() => handleNavigate(item.id, sub.id)}
                              className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-colors ${
                                activeSubTab === sub.id
                                  ? 'bg-slate-800 text-indigo-300 font-bold'
                                  : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
                              }`}
                            >
                              {sub.label}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Footer Controls: Profil Akun Login & Mode PID */}
        <div className="p-3 border-t border-slate-800 space-y-2">
          {authSession && !isSidebarCollapsed && (
            <div className="px-3 py-2.5 rounded-xl bg-slate-800/90 border border-slate-700 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-xs font-bold text-white truncate">{authSession.nama}</p>
                <p className="text-[10px] text-indigo-300 uppercase font-semibold">
                  {authSession.role.replace('_', ' ')}
                </p>
              </div>
              <button
                onClick={handleLogout}
                className="p-2 rounded-lg bg-rose-500/20 text-rose-300 hover:bg-rose-500 hover:text-white transition-colors"
                title="Keluar Sesi PTK"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          )}

          {authSession && isSidebarCollapsed && (
            <button
              onClick={handleLogout}
              title={`Keluar (${authSession.nama})`}
              className="w-full flex items-center justify-center px-2 py-2.5 rounded-xl bg-rose-500/20 text-rose-300 hover:bg-rose-500 hover:text-white"
            >
              <LogOut className="w-4 h-4" />
            </button>
          )}

          <button
            onClick={() => setIsPidMode((v) => !v)}
            title="Mode PID / Panel Interaktif Digital (Perbesar Teks & Tombol)"
            className={`w-full flex items-center ${
              isSidebarCollapsed ? 'justify-center px-2' : 'justify-between px-3'
            } py-2.5 rounded-xl text-xs font-bold border transition-colors ${
              isPidMode
                ? 'bg-amber-500 text-slate-950 border-amber-400'
                : 'bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700'
            }`}
          >
            <span className="flex items-center gap-2">
              <Monitor className="w-4 h-4 shrink-0" />
              {!isSidebarCollapsed && <span>Mode PID / Layar Besar</span>}
            </span>
            {!isSidebarCollapsed && <span>{isPidMode ? 'AKTIF' : 'OFF'}</span>}
          </button>
        </div>
      </aside>

      {/* ==================================================================== */}
      {/* MAIN CONTENT SHELL                                                   */}
      {/* ==================================================================== */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header Bar Atas untuk Layar Kecil / Tablet & Kontrol Global */}
        <header className="no-print sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-slate-200 px-3 sm:px-6 py-2.5">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setIsMobileDrawerOpen(true)}
                className="lg:hidden p-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                aria-label="Buka Menu Navigasi"
              >
                <Menu className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2">
                <div className={`lg:hidden w-8 h-8 rounded-lg ${theme.primaryBg} text-white flex items-center justify-center font-extrabold text-sm`}>
                  S
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-sm sm:text-base font-extrabold text-slate-900 leading-tight">
                      {activePageTitle}
                    </h2>
                    <span className={`hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold ${theme.softBg} ${theme.primaryTextDark} border ${theme.softBorder}`}>
                      {activeCategoryObj.nama}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 hidden sm:block">
                    {schoolProfile.namaSekolah || 'Sekolah Belum Dikonfigurasi'} • Tahun Ajaran{' '}
                    {activePeriodObj.tahunAjaran} ({activePeriodObj.semester})
                  </p>
                </div>
              </div>
            </div>

            {/* Kontrol Cepat: Parent Root Periode, Kategori Penilaian, Tema Warna, Mode PID & Status Sync */}
            <div className="flex items-center gap-2 flex-wrap">
              <div className="flex items-center gap-1.5 bg-slate-100 border border-slate-200 rounded-xl px-2.5 py-1.5">
                <Calendar className={`w-3.5 h-3.5 ${theme.primaryText} shrink-0`} />
                <select
                  value={activePeriodId}
                  onChange={(e) => setActivePeriodId(e.target.value)}
                  aria-label="Pilih Tahun Ajaran dan Semester"
                  className="bg-transparent text-xs font-bold text-slate-800 focus:outline-hidden cursor-pointer"
                >
                  {periods.map((p) => (
                    <option key={p.id} value={p.id}>
                      TA {p.tahunAjaran} ({p.semester})
                    </option>
                  ))}
                </select>
              </div>

              <div className={`flex items-center gap-1.5 ${theme.softBg} border ${theme.softBorder} rounded-xl px-2.5 py-1.5`}>
                <ClipboardList className={`w-3.5 h-3.5 ${theme.primaryText} shrink-0`} />
                <select
                  value={activeCategoryObj.id}
                  onChange={(e) => setActiveCategoryId(e.target.value)}
                  aria-label="Pilih Kategori Penilaian"
                  className={`bg-transparent text-xs font-extrabold ${theme.primaryTextDark} focus:outline-hidden cursor-pointer`}
                >
                  {assessmentCategories
                    .filter((c) => c.aktif !== false)
                    .map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.nama}
                      </option>
                    ))}
                </select>
              </div>

              {/* Pemilih Tema Warna */}
              <div className="flex items-center gap-1 bg-slate-100 border border-slate-200 rounded-xl px-2 py-1.5" title="Ganti Tema Warna Layout">
                <Palette className="w-3.5 h-3.5 text-slate-500 mr-0.5" />
                {Object.values(LAYOUT_THEMES).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => handleChangeTheme(t.id)}
                    title={t.label}
                    className={`w-4 h-4 rounded-full ${t.swatch} transition-transform cursor-pointer ${
                      themeId === t.id ? 'ring-2 ring-offset-1 ring-slate-900 scale-110' : 'opacity-70 hover:opacity-100'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => setIsPidMode((v) => !v)}
                className={`lg:hidden inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold border ${
                  isPidMode
                    ? 'bg-amber-500 text-slate-950 border-amber-400'
                    : 'bg-slate-100 text-slate-700 border-slate-200'
                }`}
              >
                <Monitor className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">PID</span>
              </button>

              {authSession ? (
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Keluar</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => openLoginForRole('guru')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold ${theme.primaryBg} ${theme.primaryHover} text-white`}
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>Login PTK</span>
                </button>
              )}

              <span
                className={`hidden md:inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1.5 rounded-xl border ${
                  isSyncing
                    ? 'bg-amber-50 text-amber-700 border-amber-200'
                    : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    isSyncing ? 'bg-amber-500 animate-ping' : 'bg-emerald-500'
                  }`}
                />
                {isSyncing ? 'Menyimpan...' : 'Cloud Aktif'}
              </span>
            </div>
          </div>

          {/* Horizontal Sub-Tab Pills di Tablet / Mobile ketika Role memiliki Sub-Menu */}
          {(() => {
            const flat = navGroups.flatMap((g) => g.items);
            const currentNav = flat.find((i) => i.id === activeRole);
            if (!currentNav || currentNav.subItems.length === 0) return null;
            return (
              <div className="lg:hidden max-w-7xl mx-auto mt-2.5 pt-2 border-t border-slate-100 flex items-center gap-1.5 overflow-x-auto pb-1">
                {currentNav.subItems.map((sub) => (
                  <button
                    key={sub.id}
                    onClick={() => handleNavigate(currentNav.id, sub.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-colors ${
                      activeSubTab === sub.id
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {sub.label}
                  </button>
                ))}
              </div>
            );
          })()}
        </header>

        {/* Main Workspace Container */}
        <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 py-5 pb-24 lg:pb-8">
          {activeRole === 'portal_utama' && (
            <PortalUtamaView
              schoolProfile={schoolProfile}
              activePeriod={activePeriodObj}
              activeCategory={activeCategoryObj}
              analytics={analytics}
              classes={classes}
              activeSubjectsCount={activeSubjects.length}
              onSearchNis={handleQuickSearchFromPortal}
              onOpenRoleLogin={openLoginForRole}
              authSession={authSession}
              onGoToWorkspace={() => authSession && handleNavigate(authSession.role)}
              theme={theme}
            />
          )}

          {activeRole === 'public_nis' && (
            <PublicNisView
              schoolProfile={schoolProfile}
              activePeriod={activePeriodObj}
              activeCategory={activeCategoryObj}
              classes={classes}
              analytics={analytics}
              subjects={activeSubjects}
              initialNis={initialPublicNis}
              onClearInitialNis={() => setInitialPublicNis('')}
            />
          )}

          {activeRole === 'administrator' && (
            <AdministratorView
              activeSubTab={activeSubTab}
              setActiveSubTab={setActiveSubTab}
              schoolProfile={schoolProfile}
              onSaveProfile={persistSchoolProfile}
              periods={periods}
              activePeriodId={activePeriodId}
              setActivePeriodId={setActivePeriodId}
              onSavePeriods={persistPeriodsList}
              assessmentCategories={assessmentCategories}
              activeCategoryId={activeCategoryObj.id}
              setActiveCategoryId={setActiveCategoryId}
              classes={classes}
              masterStudents={masterStudents}
              onSyncMasterStudents={handleSyncMasterStudentsToCategories}
              subjects={subjects}
              teacherMappings={teacherMappings}
              kktpMap={kktpMap}
              accounts={accounts}
              onSaveAccounts={persistAccounts}
              onPersistPeriod={persistPeriodData}
              onResetAllDummyData={handleResetAllDummyData}
              showToast={showToast}
            />
          )}

          {activeRole === 'wali_kelas' && (
            <WaliKelasView
              activeSubTab={activeSubTab}
              setActiveSubTab={setActiveSubTab}
              schoolProfile={schoolProfile}
              activePeriod={activePeriodObj}
              activeCategory={activeCategoryObj}
              classes={classes}
              masterStudents={masterStudents}
              onSyncMasterStudents={handleSyncMasterStudentsToCategories}
              subjects={activeSubjects}
              kktpMap={kktpMap}
              students={currentStudents}
              analytics={analytics}
              onUpdateStudents={updateCurrentStudents}
              authSession={authSession}
              showToast={showToast}
            />
          )}

          {activeRole === 'guru' && (
            <GuruMapelView
              schoolProfile={schoolProfile}
              activePeriod={activePeriodObj}
              activeCategory={activeCategoryObj}
              classes={classes}
              subjects={activeSubjects}
              teacherMappings={teacherMappings}
              kktpMap={kktpMap}
              students={currentStudents}
              analytics={analytics}
              onUpdateStudents={updateCurrentStudents}
              authSession={authSession}
              showToast={showToast}
            />
          )}

          {activeRole === 'kepala_sekolah' && (
            <KepalaSekolahView
              activeSubTab={activeSubTab}
              setActiveSubTab={setActiveSubTab}
              schoolProfile={schoolProfile}
              activePeriod={activePeriodObj}
              activeCategory={activeCategoryObj}
              classes={classes}
              subjects={activeSubjects}
              analytics={analytics}
            />
          )}

          {activeRole === 'tren_nilai' && (
            <TrenPerkembanganView
              activeSubTab={activeSubTab}
              setActiveSubTab={setActiveSubTab}
              schoolProfile={schoolProfile}
              periods={periods}
              activePeriodId={activePeriodId}
              assessmentCategories={assessmentCategories}
              activeCategoryId={activeCategoryObj.id}
              studentsByPeriod={studentsByPeriod}
              classes={classes}
              subjects={activeSubjects}
              kktpMap={kktpMap}
              theme={theme}
            />
          )}
        </main>
      </div>

      {/* ==================================================================== */}
      {/* MOBILE BOTTOM NAVIGATION BAR (UNTUK LAYAR HP < 640px)                  */}
      {/* ==================================================================== */}
      <nav className="no-print sm:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-slate-200 px-1 py-1.5 flex items-center justify-around shadow-[0_-4px_12px_rgba(0,0,0,0.05)]">
        {navGroups
          .flatMap((g) => g.items)
          .map((item) => {
            const Icon = item.icon;
            const isActive = activeRole === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavigate(item.id)}
                className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl min-w-[58px] transition-colors ${
                  isActive ? 'text-indigo-600 bg-indigo-50/80' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <Icon className="w-5 h-5 mb-0.5" />
                <span className="text-[10px] font-bold leading-tight">{item.shortLabel}</span>
              </button>
            );
          })}
      </nav>

      {/* Tombol Mengambang Pengganti Tema Warna Layout */}
      <FloatingThemeSwitcher
        theme={theme}
        themeId={themeId}
        isOpen={isThemeMenuOpen}
        onToggle={() => setIsThemeMenuOpen((v) => !v)}
        onSelectTheme={(id) => {
          handleChangeTheme(id);
          setIsThemeMenuOpen(false);
        }}
      />
    </div>
  );
}

// ============================================================================
// KOMPONEN PENGALIH TEMA WARNA MENGAMBANG (SELALU TERLIHAT & MUDAH DIKLIK)
// ============================================================================
function FloatingThemeSwitcher({ theme, themeId, isOpen, onToggle, onSelectTheme }) {
  return (
    <div className="no-print fixed bottom-16 sm:bottom-5 right-4 z-40 flex flex-col items-end gap-2">
      {isOpen && (
        <div className="bg-white border-2 border-slate-300 rounded-2xl shadow-2xl p-3 w-56 space-y-1.5">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-600 px-2 py-1 border-b border-slate-100">
            Pilih Tema Warna Layout
          </p>
          {Object.values(LAYOUT_THEMES).map((t) => {
            const active = t.id === themeId;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => onSelectTheme(t.id)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                  active
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-800'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <span className={`w-4 h-4 rounded-full ${t.swatch} border border-white/40`} />
                  <span>{t.label}</span>
                </span>
                {active && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
              </button>
            );
          })}
        </div>
      )}

      <button
        type="button"
        onClick={onToggle}
        className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full ${theme.primaryBg} ${theme.primaryHover} text-white text-xs font-extrabold shadow-xl border-2 border-white cursor-pointer`}
      >
        <Palette className="w-4 h-4" />
        <span>Tema: {theme.label}</span>
      </button>
    </div>
  );
}

// ============================================================================
// KOMPONEN STANDAR KOP SEKOLAH & BLOK TANDA TANGAN PENGESAHAN LAPORAN
// ============================================================================
function OfficialSchoolHeader({ schoolProfile, reportTitle, reportSubtitle, printOnly = true }) {
  return (
    <div className={`${printOnly ? 'hidden print:block' : 'block'} mb-6`}>
      <div className="flex items-center justify-between gap-4 border-b-4 border-double border-slate-900 pb-3">
        {/* Logo Pemda (Kiri) */}
        <div className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 flex items-center justify-center">
          {schoolProfile.logoPemdaUrl ? (
            <img
              src={schoolProfile.logoPemdaUrl}
              alt="Logo Pemda"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
              className="max-h-16 sm:max-h-20 w-auto object-contain"
            />
          ) : (
            <div className="w-14 h-14 rounded-xl border border-dashed border-slate-300 flex items-center justify-center text-[9px] text-slate-400 text-center px-1">
              Logo Pemda
            </div>
          )}
        </div>

        {/* Teks Kop Surat Resmi (Tengah) */}
        <div className="flex-1 text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-700">
            {schoolProfile.namaPemda || 'PEMERINTAH KABUPATEN / KOTA'}
          </p>
          <p className="text-sm font-extrabold uppercase text-slate-800">
            {schoolProfile.namaDinas || 'DINAS PENDIDIKAN'}
          </p>
          <h3 className="text-lg sm:text-xl font-black uppercase text-slate-950 tracking-tight mt-0.5">
            {schoolProfile.namaSekolah || 'NAMA SEKOLAH BELUM DIATUR'}
          </h3>
          <p className="text-[11px] text-slate-600 mt-0.5">
            NPSN: {schoolProfile.npsn || '-'} • NSS: {schoolProfile.nss || '-'} • Telp:{' '}
            {schoolProfile.noTelp || '-'} • Email: {schoolProfile.email || '-'}
          </p>
        </div>

        {/* Logo Sekolah (Kanan) */}
        <div className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 flex items-center justify-center">
          {schoolProfile.logoSekolahUrl ? (
            <img
              src={schoolProfile.logoSekolahUrl}
              alt="Logo Sekolah"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
              className="max-h-16 sm:max-h-20 w-auto object-contain"
            />
          ) : (
            <div className="w-14 h-14 rounded-xl border border-dashed border-slate-300 flex items-center justify-center text-[9px] text-slate-400 text-center px-1">
              Logo Sekolah
            </div>
          )}
        </div>
      </div>

      {reportTitle && (
        <div className="text-center mt-4">
          <h4 className="text-sm sm:text-base font-extrabold uppercase underline text-slate-950">
            {reportTitle}
          </h4>
          {reportSubtitle && (
            <p className="text-xs font-semibold text-slate-700 mt-0.5">{reportSubtitle}</p>
          )}
        </div>
      )}
    </div>
  );
}

function OfficialSignatureBlock({
  schoolProfile,
  rightRoleLabel = '',
  rightPersonName = '',
  rightPersonNip = '',
  printOnly = true,
}) {
  const hasRightSigner = Boolean(rightRoleLabel);
  return (
    <div
      className={`${
        printOnly ? 'hidden print:grid' : 'grid'
      } ${hasRightSigner ? 'grid-cols-2' : 'grid-cols-1'} gap-8 pt-8 mt-6 text-xs text-slate-900 break-inside-avoid`}
    >
      {/* Kolom Kiri: Kepala Sekolah (jika 2 kolom) atau Kosong */}
      {hasRightSigner ? (
        <div className="text-center">
          <p>Mengetahui,</p>
          <p className="font-bold">Kepala Sekolah</p>
          <div className="h-16" />
          <p className="font-extrabold underline">
            {schoolProfile.kepalaSekolahNama || '...........................................'}
          </p>
          <p>NIP. {schoolProfile.kepalaSekolahNip || '-'}</p>
        </div>
      ) : null}

      {/* Kolom Kanan: Tempat, Tanggal & Pejabat Penandatangan */}
      <div className={hasRightSigner ? 'text-center' : 'ml-auto w-72 text-center'}>
        <p>
          {schoolProfile.tempatCetak || 'Tempat Cetak'},{' '}
          {schoolProfile.tanggalCetak || 'Tanggal Cetak'}
        </p>
        <p className="font-bold">{hasRightSigner ? rightRoleLabel : 'Kepala Sekolah'}</p>
        <div className="h-16" />
        <p className="font-extrabold underline">
          {hasRightSigner
            ? rightPersonName || '...........................................'
            : schoolProfile.kepalaSekolahNama || '...........................................'}
        </p>
        <p>
          NIP.{' '}
          {hasRightSigner
            ? rightPersonNip || '-'
            : schoolProfile.kepalaSekolahNip || '-'}
        </p>
      </div>
    </div>
  );
}

// ============================================================================
// KOMPONEN GRAFIK & DIAGRAM SVG TAJAM KHUSUS DOKUMEN CETAK RESMI (A4 / PDF)
// ============================================================================
function PrintSubjectComparisonChart({
  items = [],
  title = 'GRAFIK CAPAIAN NILAI PER MATA PELAJARAN VS KKTP',
  primaryLabel = 'Nilai Murid',
}) {
  if (!items || items.length === 0) return null;
  const hasBenchmark = items.some(
    (it) => typeof it.rataKelas === 'number' || typeof it.rataTingkat === 'number'
  );
  const width = 760;
  const height = 240;
  const padLeft = 36;
  const padRight = 16;
  const padTop = 26;
  const padBottom = 42;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;
  const slotW = plotW / items.length;
  const barW = hasBenchmark
    ? Math.min(14, Math.max(6, (slotW * 0.72) / 3))
    : Math.min(34, Math.max(14, slotW * 0.56));

  return (
    <div className="border border-slate-800 rounded-md p-3 bg-white break-inside-avoid">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
        <p className="text-[9.5pt] font-extrabold uppercase text-slate-900">{title}</p>
        <div className="flex flex-wrap items-center gap-3 text-[8pt] font-semibold text-slate-700">
          <span className="inline-flex items-center gap-1.5">
            <svg width="11" height="11" viewBox="0 0 11 11" className="shrink-0">
              <rect width="11" height="11" rx="2" fill="#3730a3" />
            </svg>
            {primaryLabel} (Tuntas)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <svg width="11" height="11" viewBox="0 0 11 11" className="shrink-0">
              <rect width="11" height="11" rx="2" fill="#e11d48" />
            </svg>
            Di Bawah KKTP
          </span>
          {hasBenchmark && (
            <>
              <span className="inline-flex items-center gap-1.5">
                <svg width="11" height="11" viewBox="0 0 11 11" className="shrink-0">
                  <rect width="11" height="11" rx="2" fill="#059669" />
                </svg>
                Rata-Rata Kelas
              </span>
              <span className="inline-flex items-center gap-1.5">
                <svg width="11" height="11" viewBox="0 0 11 11" className="shrink-0">
                  <rect width="11" height="11" rx="2" fill="#0284c7" />
                </svg>
                Rata-Rata Paralel
              </span>
            </>
          )}
          <span className="inline-flex items-center gap-1.5">
            <svg width="16" height="6" viewBox="0 0 16 6" className="shrink-0">
              <line x1="0" y1="3" x2="16" y2="3" stroke="#d97706" strokeWidth="2.2" strokeDasharray="3 2" />
            </svg>
            Batas KKTP
          </span>
        </div>
      </div>

      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto block">
        {[0, 25, 50, 75, 100].map((tick) => {
          const y = padTop + plotH - (tick / 100) * plotH;
          return (
            <g key={tick}>
              <line
                x1={padLeft}
                y1={y}
                x2={width - padRight}
                y2={y}
                stroke={tick === 0 ? '#1e293b' : '#cbd5e1'}
                strokeWidth={tick === 0 ? 1.2 : 0.7}
              />
              <text
                x={padLeft - 5}
                y={y + 3}
                textAnchor="end"
                fontSize="9"
                fill="#334155"
                fontWeight="600"
              >
                {tick}
              </text>
            </g>
          );
        })}

        {items.map((it, idx) => {
          const val = Math.max(0, Math.min(100, Number(it.nilai) || 0));
          const kktp = Math.max(0, Math.min(100, Number(it.kktp) || 75));
          const rataKls =
            typeof it.rataKelas === 'number'
              ? Math.max(0, Math.min(100, it.rataKelas))
              : null;
          const rataTkt =
            typeof it.rataTingkat === 'number'
              ? Math.max(0, Math.min(100, it.rataTingkat))
              : null;

          const xCenter = padLeft + idx * slotW + slotW / 2;
          const yKktp = padTop + plotH - (kktp / 100) * plotH;
          const passed = val >= kktp;

          const groupWidth = hasBenchmark ? barW * 3 + 4 : barW;
          const xStart = xCenter - groupWidth / 2;

          const barHMain = (val / 100) * plotH;
          const yBarMain = padTop + plotH - barHMain;

          const barHKls = rataKls !== null ? (rataKls / 100) * plotH : 0;
          const yBarKls = padTop + plotH - barHKls;

          const barHTkt = rataTkt !== null ? (rataTkt / 100) * plotH : 0;
          const yBarTkt = padTop + plotH - barHTkt;

          return (
            <g key={`${it.label}-${idx}`}>
              {/* Batang 1: Nilai Utama (Murid / Mapel) */}
              <rect
                x={xStart}
                y={yBarMain}
                width={barW}
                height={Math.max(1, barHMain)}
                fill={passed ? '#3730a3' : '#e11d48'}
                rx="1.5"
              />
              <text
                x={xStart + barW / 2}
                y={Math.max(11, yBarMain - 3)}
                textAnchor="middle"
                fontSize={hasBenchmark ? '8' : '9.5'}
                fontWeight="800"
                fill="#0f172a"
              >
                {val}
              </text>

              {/* Batang 2 & 3: Pembanding Rata-Rata Kelas & Paralel Tingkat */}
              {hasBenchmark && rataKls !== null && (
                <>
                  <rect
                    x={xStart + barW + 2}
                    y={yBarKls}
                    width={barW}
                    height={Math.max(1, barHKls)}
                    fill="#059669"
                    rx="1.5"
                  />
                  <text
                    x={xStart + barW + 2 + barW / 2}
                    y={Math.max(11, yBarKls - 3)}
                    textAnchor="middle"
                    fontSize="7.2"
                    fontWeight="700"
                    fill="#065f46"
                  >
                    {Math.round(rataKls)}
                  </text>
                </>
              )}

              {hasBenchmark && rataTkt !== null && (
                <>
                  <rect
                    x={xStart + (barW + 2) * 2}
                    y={yBarTkt}
                    width={barW}
                    height={Math.max(1, barHTkt)}
                    fill="#0284c7"
                    rx="1.5"
                  />
                  <text
                    x={xStart + (barW + 2) * 2 + barW / 2}
                    y={Math.max(11, yBarTkt - 3)}
                    textAnchor="middle"
                    fontSize="7.2"
                    fontWeight="700"
                    fill="#075985"
                  >
                    {Math.round(rataTkt)}
                  </text>
                </>
              )}

              {/* Garis Batas KKTP */}
              <line
                x1={xStart - 2}
                y1={yKktp}
                x2={xStart + groupWidth + 2}
                y2={yKktp}
                stroke="#d97706"
                strokeWidth="1.8"
                strokeDasharray="3 2"
              />

              {/* Label Mapel & KKTP */}
              <text
                x={xCenter}
                y={padTop + plotH + 14}
                textAnchor="middle"
                fontSize="8.8"
                fontWeight="800"
                fill="#0f172a"
              >
                {it.label}
              </text>
              <text
                x={xCenter}
                y={padTop + plotH + 26}
                textAnchor="middle"
                fontSize="7.5"
                fill="#475569"
              >
                KKTP {kktp}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function PrintDistributionBar({ segments = [], title = 'DIAGRAM DISTRIBUSI CAPAIAN MURID' }) {
  const total = segments.reduce((acc, s) => acc + (Number(s.count) || 0), 0);
  if (total === 0) return null;

  return (
    <div className="border border-slate-800 rounded-md p-3 bg-white break-inside-avoid space-y-2">
      <div className="flex items-center justify-between">
        <p className="text-[10pt] font-extrabold uppercase text-slate-900">{title}</p>
        <span className="text-[8.5pt] font-bold text-slate-700">Total: {total} Murid</span>
      </div>

      <div className="w-full h-6 border border-slate-800 flex overflow-hidden rounded-xs">
        {segments.map((seg) => {
          const pct = (seg.count / total) * 100;
          if (pct <= 0) return null;
          return (
            <div
              key={seg.label}
              style={{ width: `${pct}%`, backgroundColor: seg.color }}
              className="h-full flex items-center justify-center text-[8.5pt] font-extrabold text-white"
            >
              {pct >= 9 ? `${pct.toFixed(0)}%` : ''}
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[8.5pt]">
        {segments.map((seg) => {
          const pct = ((seg.count / total) * 100).toFixed(1);
          return (
            <div key={seg.label} className="flex items-center gap-1.5">
              <svg width="12" height="12" viewBox="0 0 12 12" className="shrink-0">
                <rect width="12" height="12" rx="2" fill={seg.color} stroke="#334155" strokeWidth="1" />
              </svg>
              <span className="font-semibold text-slate-800">
                {seg.label}: <strong>{seg.count}</strong> ({pct}%)
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================================
// PORTAL UTAMA SEKOLAH (LANDING PAGE TERPADU)
// ============================================================================
function PortalUtamaView({
  schoolProfile,
  activePeriod,
  activeCategory,
  analytics,
  classes,
  activeSubjectsCount,
  onSearchNis,
  onOpenRoleLogin,
  authSession,
  onGoToWorkspace,
  theme = LAYOUT_THEMES.indigo,
}) {
  const [quickNis, setQuickNis] = useState('');

  const handleQuickSubmit = (e) => {
    e.preventDefault();
    onSearchNis(quickNis);
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Hero Banner */}
      <div
        className={`${theme.heroGradient} text-white rounded-3xl p-6 sm:p-10 shadow-xl border border-slate-800 relative overflow-hidden`}
      >
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/20 text-xs font-bold text-amber-200">
            <Award className="w-3.5 h-3.5" />
            <span>
              Tahun Ajaran {activePeriod.tahunAjaran} • Semester {activePeriod.semester} •{' '}
              {activeCategory?.nama}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white leading-tight">
            {schoolProfile.namaSekolah || 'SIM-AHBM Sekolah'}
          </h1>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
            Sistem Informasi Manajemen Analisis Hasil Belajar Murid — Pemantauan capaian belajar,
            ketuntasan KKTP, pemeringkatan kelas & paralel, serta evaluasi mutu pembelajaran.
          </p>

          {/* Ringkasan Statistik Cepat */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <div className="bg-white/10 border border-white/15 rounded-2xl p-3.5">
              <p className="text-[11px] font-semibold text-slate-300">Peserta Didik</p>
              <p className="text-xl sm:text-2xl font-black text-white mt-0.5">
                {analytics.students.length}
              </p>
            </div>
            <div className="bg-white/10 border border-white/15 rounded-2xl p-3.5">
              <p className="text-[11px] font-semibold text-slate-300">Rombel Aktif</p>
              <p className="text-xl sm:text-2xl font-black text-white mt-0.5">{classes.length}</p>
            </div>
            <div className="bg-white/10 border border-white/15 rounded-2xl p-3.5">
              <p className="text-[11px] font-semibold text-slate-300">Mapel Aktif</p>
              <p className="text-xl sm:text-2xl font-black text-white mt-0.5">
                {activeSubjectsCount}
              </p>
            </div>
            <div className="bg-white/10 border border-white/15 rounded-2xl p-3.5">
              <p className="text-[11px] font-semibold text-slate-300">Rata-Rata Sekolah</p>
              <p className="text-xl sm:text-2xl font-black text-amber-300 mt-0.5">
                {analytics.rataKlasikalSekolah}
              </p>
            </div>
          </div>

          {authSession && onGoToWorkspace && (
            <div className="pt-2">
              <button
                type="button"
                onClick={onGoToWorkspace}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs sm:text-sm shadow-md cursor-pointer"
              >
                <span>Kembali ke Ruang Kerja ({authSession.nama})</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Layanan Publik Cek NIS Murid / Orang Tua */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold ${theme.softBg} ${theme.primaryTextDark} border ${theme.softBorder}`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Layanan Murid & Orang Tua (Tanpa Login)</span>
            </span>
            <h2 className="text-xl font-extrabold text-slate-900">
              Cek Capaian Hasil Belajar & Peringkat Murid
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Masukkan NIS atau NISN murid untuk melihat rincian nilai per mata pelajaran, status
              ketuntasan KKTP, grafik capaian, serta peringkat kelas & paralel.
            </p>
          </div>

          <form onSubmit={handleQuickSubmit} className="flex flex-col sm:flex-row gap-2.5 w-full lg:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={quickNis}
                onChange={(e) => setQuickNis(e.target.value)}
                placeholder="Masukkan NIS / NISN..."
                className="w-full pl-10 pr-4 py-3 text-sm bg-slate-50 border border-slate-300 rounded-2xl focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <button
              type="submit"
              className={`px-5 py-3 rounded-2xl ${theme.primaryBg} ${theme.primaryHover} text-white text-sm font-extrabold shadow-xs cursor-pointer`}
            >
              Cek Hasil Belajar
            </button>
          </form>
        </div>
      </div>

      {/* 4 Kartu Login Peran PTK & Administrator */}
      <div className="space-y-3">
        <div>
          <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
            Akses Ruang Kerja PTK & Manajemen Sekolah
          </h3>
          <p className="text-xs text-slate-600">
            Pilih kartu peran sesuai tugas Anda untuk masuk ke dashboard pengolahan & analisis data.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {LOGIN_ROLES_META.map((roleItem) => {
            const Icon = roleItem.icon;
            return (
              <div
                key={roleItem.id}
                className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className={`w-11 h-11 rounded-2xl border flex items-center justify-center ${roleItem.badgeClass}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-slate-900 text-sm">{roleItem.title}</h4>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      {roleItem.subtitle}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenRoleLogin(roleItem.id)}
                  className={`w-full py-2.5 px-4 rounded-xl text-xs font-extrabold transition-colors cursor-pointer ${roleItem.btnClass}`}
                >
                  Masuk sebagai {roleItem.shortTitle}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// HALAMAN LOGIN PTK & ADMINISTRATOR
// ============================================================================
function LoginPortalView({
  schoolProfile,
  activePeriod,
  accounts,
  initialRole = 'guru',
  onLoginSuccess,
  onBackToPortal,
  isPidMode,
  onTogglePidMode,
  theme = LAYOUT_THEMES.indigo,
}) {
  const [selectedRole, setSelectedRole] = useState(initialRole || 'guru');
  const [usernameInput, setUsernameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (initialRole) {
      setSelectedRole(initialRole);
      setErrorMsg('');
    }
  }, [initialRole]);

  const roleMeta =
    LOGIN_ROLES_META.find((r) => r.id === selectedRole) || LOGIN_ROLES_META[0];
  const RoleIcon = roleMeta.icon;

  const roleAccounts = useMemo(
    () => accounts.filter((a) => a.role === selectedRole),
    [accounts, selectedRole]
  );

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');
    const cleanUser = usernameInput.trim().toLowerCase();
    const cleanPass = passwordInput.trim();

    if (!cleanUser || !cleanPass) {
      setErrorMsg('Masukkan Username dan Password terlebih dahulu.');
      return;
    }

    const matched = roleAccounts.find(
      (acc) =>
        (acc.username || '').toLowerCase() === cleanUser &&
        String(acc.password || '') === cleanPass
    );

    if (!matched) {
      setErrorMsg(
        `Username atau Password tidak cocok untuk peran ${roleMeta.shortTitle}. Gunakan akun default atau cek data akun Administrator.`
      );
      return;
    }

    onLoginSuccess({
      id: matched.id,
      role: matched.role,
      nama: matched.nama,
      nip: matched.nip,
      username: matched.username,
    });
  };

  const handleFillDefaultCredential = () => {
    const firstAcc = roleAccounts[0];
    if (firstAcc) {
      setUsernameInput(firstAcc.username);
      setPasswordInput(firstAcc.password);
      setErrorMsg('');
    } else {
      setUsernameInput(roleMeta.defaultUser);
      setPasswordInput(roleMeta.defaultPass);
      setErrorMsg('');
    }
  };

  return (
    <div className="flex-1 flex flex-col">
      {/* Top Bar */}
      <div className="bg-white border-b border-slate-200 px-4 sm:px-6 py-3">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackToPortal}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Portal Utama</span>
          </button>

          <button
            type="button"
            onClick={onTogglePidMode}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border ${
              isPidMode
                ? 'bg-amber-500 text-slate-950 border-amber-400'
                : 'bg-white text-slate-700 border-slate-200'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" />
            <span>{isPidMode ? 'Mode PID Aktif' : 'Mode PID'}</span>
          </button>
        </div>
      </div>

      {/* Login Card Container */}
      <div className="flex-1 flex items-center justify-center p-4 sm:p-6">
        <div className="w-full max-w-4xl bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-12">
          {/* Kolom Kiri: Pemilih 4 Peran */}
          <div className={`md:col-span-5 ${theme.sidebarBg} text-white p-6 sm:p-7 flex flex-col justify-between gap-6`}>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl ${theme.primaryBg} flex items-center justify-center font-black text-lg`}>
                  S
                </div>
                <div>
                  <h1 className="font-extrabold text-base">SIM-AHBM</h1>
                  <p className="text-[11px] text-slate-400">
                    TA {activePeriod.tahunAjaran} ({activePeriod.semester})
                  </p>
                </div>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Pilih Peran Akses
                </p>
                <div className="space-y-1.5">
                  {LOGIN_ROLES_META.map((item) => {
                    const Icon = item.icon;
                    const active = item.id === selectedRole;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setSelectedRole(item.id);
                          setErrorMsg('');
                        }}
                        className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-left text-xs font-bold transition-all cursor-pointer ${
                          active
                            ? `${theme.sidebarActive}`
                            : 'text-slate-300 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        <span>{item.shortTitle}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="bg-white/10 border border-white/10 rounded-2xl p-3.5 text-[11px] text-slate-300 space-y-1">
              <p className="font-bold text-white">Kredensial Default {roleMeta.shortTitle}:</p>
              <p>
                Username: <code className="text-amber-300 font-bold">{roleMeta.defaultUser}</code>
              </p>
              <p>
                Password: <code className="text-amber-300 font-bold">{roleMeta.defaultPass}</code>
              </p>
            </div>
          </div>

          {/* Kolom Kanan: Formulir Login */}
          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
            <div className="space-y-5">
              <div className="flex items-start gap-3.5">
                <div className={`p-3 rounded-2xl border ${roleMeta.badgeClass}`}>
                  <RoleIcon className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-extrabold text-slate-900">{roleMeta.title}</h2>
                  <p className="text-xs text-slate-500 mt-0.5">{roleMeta.subtitle}</p>
                </div>
              </div>

              {errorMsg && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Username
                  </label>
                  <div className="relative">
                    <UserCog className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      autoFocus
                      value={usernameInput}
                      onChange={(e) => setUsernameInput(e.target.value)}
                      placeholder={`Masukkan username (contoh: ${roleMeta.defaultUser})`}
                      className="w-full pl-10 pr-4 py-3 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Password
                  </label>
                  <div className="relative">
                    <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="password"
                      value={passwordInput}
                      onChange={(e) => setPasswordInput(e.target.value)}
                      placeholder="Masukkan password akun..."
                      className="w-full pl-10 pr-4 py-3 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                  <button
                    type="submit"
                    className={`flex-1 py-3 px-5 rounded-xl text-sm font-bold shadow-sm transition-colors cursor-pointer ${roleMeta.btnClass}`}
                  >
                    Masuk ke Dashboard {roleMeta.shortTitle}
                  </button>
                  <button
                    type="button"
                    onClick={handleFillDefaultCredential}
                    className="py-3 px-4 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 transition-colors cursor-pointer"
                  >
                    Isi Akun Default
                  </button>
                </div>
              </form>

              <p className="text-[11px] text-slate-400 pt-2 border-t border-slate-100">
                {schoolProfile.namaSekolah || 'SIM-AHBM'} • Anda dapat mengubah atau menambah
                username & password PTK melalui menu <strong>Administrator → 6. Data Akun</strong>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// MODULE 1: PORTAL MURID & ORANG TUA (LIHAT CAPAIAN BELAJAR DENGAN INPUT NIS)
// ============================================================================
function PublicNisView({
  schoolProfile,
  activePeriod,
  activeCategory,
  classes = [],
  analytics,
  subjects,
  initialNis = '',
  onClearInitialNis,
}) {
  const [queryNis, setQueryNis] = useState(initialNis || '');
  const [searchedNis, setSearchedNis] = useState(initialNis || '');

  useEffect(() => {
    if (initialNis) {
      setQueryNis(initialNis);
      setSearchedNis(initialNis);
      if (onClearInitialNis) onClearInitialNis();
    }
  }, [initialNis, onClearInitialNis]);

  const foundStudent = useMemo(() => {
    const clean = searchedNis.trim();
    if (!clean) return null;
    return (
      analytics.students.find(
        (s) => String(s.nis) === clean || String(s.nisn) === clean
      ) || 'NOT_FOUND'
    );
  }, [analytics.students, searchedNis]);

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchedNis(queryNis);
  };

  const chartData = useMemo(() => {
    if (!foundStudent || foundStudent === 'NOT_FOUND') return [];
    return subjects.map((subj) => {
      const stat = analytics.subjectAnalytics.find((a) => a.kodeMapel === subj.kodeMapel);
      const kelasStat = stat?.perKelasStats?.find((k) => k.kelas === foundStudent.kelas);
      const tingkatStat = stat?.perTingkatStats?.find((t) => t.tingkat === foundStudent.tingkat);
      return {
        mapel: subj.kodeMapel,
        namaMapel: subj.namaMapel,
        NilaiMurid: Number(foundStudent.nilai?.[subj.kodeMapel] ?? 0),
        RataKelas: kelasStat?.rataRata ?? 0,
        RataParalel: tingkatStat?.rataRata ?? 0,
        KKTP: kelasStat?.kktp ?? stat?.kktp ?? 75,
      };
    });
  }, [foundStudent, subjects, analytics.subjectAnalytics]);

  return (
    <div className="space-y-6">
      {/* Search Card (Disembunyikan saat mode cetak PDF/Printer) */}
      <div className="no-print bg-white rounded-2xl shadow-2xs border border-slate-200 p-6 md:p-8 max-w-3xl mx-auto">
        <div className="flex items-center gap-2 text-indigo-600 text-xs font-bold uppercase tracking-wider mb-1">
          <GraduationCap className="w-4 h-4" />
          <span>
            Portal Capaian Belajar Murid • {activeCategory?.nama} • TA {activePeriod.tahunAjaran} (
            {activePeriod.semester})
          </span>
        </div>
        <h2 className="text-xl md:text-2xl font-extrabold text-slate-900">
          Lihat Capaian Belajar dengan Input NIS / NISN
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Masukkan Nomor Induk Siswa (NIS) atau NISN untuk melihat rincian nilai mata pelajaran,
          status ketuntasan KKTP, serta peringkat di kelas dan tingkatan kelas.
        </p>

        <form onSubmit={handleSearch} className="mt-5 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={queryNis}
              onChange={(e) => setQueryNis(e.target.value)}
              placeholder="Ketik NIS atau NISN murid..."
              className="w-full pl-10 pr-4 py-3 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-indigo-500 focus:bg-white"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-xs transition-colors"
          >
            Tampilkan Capaian
          </button>
        </form>
      </div>

      {/* Not Found State */}
      {foundStudent === 'NOT_FOUND' && (
        <div className="max-w-3xl mx-auto bg-rose-50 border border-rose-200 rounded-2xl p-6 text-center">
          <XCircle className="w-10 h-10 text-rose-500 mx-auto mb-2" />
          <h3 className="font-bold text-rose-900">Data Murid Tidak Ditemukan</h3>
          <p className="text-sm text-rose-700 mt-1">
            NIS/NISN <span className="font-mono font-bold">{searchedNis}</span> belum terdaftar pada
            kategori <strong>{activeCategory?.nama}</strong> periode{' '}
            <strong>
              TA {activePeriod.tahunAjaran} ({activePeriod.semester})
            </strong>
            . Pastikan Wali Kelas telah mengimpor legger nilai.
          </p>
        </div>
      )}

      {/* Result View */}
      {foundStudent && foundStudent !== 'NOT_FOUND' && (() => {
        const studentClassObj = classes.find((c) => c.namaKelas === foundStudent.kelas);
        const unpassedSubjects = subjects.filter((subj) => {
          const val = Number(foundStudent.nilai?.[subj.kodeMapel] ?? 0);
          const stat = analytics.subjectAnalytics.find((a) => a.kodeMapel === subj.kodeMapel);
          return val < (stat?.kktp ?? 75);
        });

        return (
          <div className="print-sheet space-y-6">
            {/* ============================================================== */}
            {/* TAMPILAN DOKUMEN CETAK RESMI (HANYA MUNCUL SAAT PRINT / PDF)    */}
            {/* ============================================================== */}
            <div className="hidden print:block space-y-4 text-slate-950">
              <OfficialSchoolHeader
                schoolProfile={schoolProfile}
                reportTitle="LAPORAN CAPAIAN HASIL BELAJAR & PERINGKAT MURID"
                reportSubtitle={`${activeCategory?.nama} • Tahun Ajaran ${activePeriod.tahunAjaran} Semester ${activePeriod.semester}`}
                printOnly={false}
              />

              {/* Tabel Identitas Murid Formal */}
              <table className="w-full text-xs border-collapse border border-slate-800">
                <tbody>
                  <tr>
                    <td className="border border-slate-800 px-3 py-1.5 font-bold bg-slate-100 w-36">
                      Nama Peserta Didik
                    </td>
                    <td className="border border-slate-800 px-3 py-1.5 font-extrabold uppercase">
                      {foundStudent.nama}
                    </td>
                    <td className="border border-slate-800 px-3 py-1.5 font-bold bg-slate-100 w-36">
                      Kelas / Tingkat
                    </td>
                    <td className="border border-slate-800 px-3 py-1.5 font-bold">
                      {foundStudent.kelas} (Tingkat {foundStudent.tingkat})
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-slate-800 px-3 py-1.5 font-bold bg-slate-100">
                      NIS / NISN
                    </td>
                    <td className="border border-slate-800 px-3 py-1.5 font-mono">
                      {foundStudent.nis} / {foundStudent.nisn || '-'}
                    </td>
                    <td className="border border-slate-800 px-3 py-1.5 font-bold bg-slate-100">
                      Jenis Penilaian
                    </td>
                    <td className="border border-slate-800 px-3 py-1.5 font-semibold">
                      {activeCategory?.nama}
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-slate-800 px-3 py-1.5 font-bold bg-slate-100">
                      Jenis Kelamin
                    </td>
                    <td className="border border-slate-800 px-3 py-1.5">
                      {foundStudent.jk === 'L' ? 'Laki-laki' : 'Perempuan'}
                    </td>
                    <td className="border border-slate-800 px-3 py-1.5 font-bold bg-slate-100">
                      Wali Kelas
                    </td>
                    <td className="border border-slate-800 px-3 py-1.5">
                      {studentClassObj?.waliKelasNama || '-'}
                    </td>
                  </tr>
                </tbody>
              </table>

              {/* Tabel Rincian Nilai Mata Pelajaran */}
              <table className="official-print-table">
                <thead>
                  <tr>
                    <th className="text-center w-8">No</th>
                    <th className="text-left">Mata Pelajaran</th>
                    <th className="text-center w-12">KKTP</th>
                    <th className="text-center w-13">Nilai</th>
                    <th className="text-center w-14">Rata Kls</th>
                    <th className="text-center w-15">Rata Prl</th>
                    <th className="text-center w-22">Status KKTP</th>
                    <th className="text-center w-18">Rank Kls</th>
                    <th className="text-center w-18">Rank Prl</th>
                  </tr>
                </thead>
                <tbody>
                  {subjects.map((subj, idx) => {
                    const nilai = Number(foundStudent.nilai?.[subj.kodeMapel] ?? 0);
                    const stat = analytics.subjectAnalytics.find(
                      (a) => a.kodeMapel === subj.kodeMapel
                    );
                    const kelasStat = stat?.perKelasStats?.find(
                      (k) => k.kelas === foundStudent.kelas
                    );
                    const tingkatStat = stat?.perTingkatStats?.find(
                      (t) => t.tingkat === foundStudent.tingkat
                    );
                    const kktp = kelasStat?.kktp ?? stat?.kktp ?? 75;
                    const tuntas = nilai >= kktp;
                    return (
                      <tr key={subj.kodeMapel}>
                        <td className="text-center">{idx + 1}</td>
                        <td className="font-medium">{subj.namaMapel}</td>
                        <td className="text-center">{kktp}</td>
                        <td className="text-center font-bold">{nilai}</td>
                        <td className="text-center">{kelasStat?.rataRata ?? '-'}</td>
                        <td className="text-center">{tingkatStat?.rataRata ?? '-'}</td>
                        <td className="text-center font-semibold">
                          {tuntas ? 'Tuntas' : 'Belum Tuntas'}
                        </td>
                        <td className="text-center">
                          #{foundStudent.peringkatMapelKelas?.[subj.kodeMapel]}/
                          {foundStudent.totalSiswaKelas}
                        </td>
                        <td className="text-center">
                          #{foundStudent.peringkatMapelTingkatan?.[subj.kodeMapel]}/
                          {foundStudent.totalSiswaTingkatan}
                        </td>
                      </tr>
                    );
                  })}
                  <tr className="bg-slate-100 font-bold">
                    <td colSpan={3} className="text-right">
                      Jumlah Total & Rata-Rata Keseluruhan
                    </td>
                    <td className="text-center">{foundStudent.rataRata}</td>
                    <td colSpan={5} className="text-left">
                      Total Skor: {foundStudent.totalNilai} • Ketuntasan: {foundStudent.jumlahTuntasMapel}/
                      {subjects.length} Mapel
                    </td>
                  </tr>
                </tbody>
              </table>

              {/* Grafik Capaian Nilai Murid vs Rata-Rata Kelas, Paralel Tingkat & KKTP (Khusus Cetak) */}
              <PrintSubjectComparisonChart
                title={`DIAGRAM PERBANDINGAN NILAI MURID VS RATA-RATA KELAS ${foundStudent.kelas} & PARALEL TINGKAT ${foundStudent.tingkat}`}
                primaryLabel="Nilai Murid"
                items={subjects.map((subj) => {
                  const stat = analytics.subjectAnalytics.find((a) => a.kodeMapel === subj.kodeMapel);
                  const kelasStat = stat?.perKelasStats?.find((k) => k.kelas === foundStudent.kelas);
                  const tingkatStat = stat?.perTingkatStats?.find(
                    (t) => t.tingkat === foundStudent.tingkat
                  );
                  return {
                    label: subj.kodeMapel,
                    nilai: Number(foundStudent.nilai?.[subj.kodeMapel] ?? 0),
                    rataKelas: kelasStat?.rataRata ?? 0,
                    rataTingkat: tingkatStat?.rataRata ?? 0,
                    kktp: kelasStat?.kktp ?? stat?.kktp ?? 75,
                  };
                })}
              />

              {/* Ringkasan Peringkat & Catatan Evaluasi Belajar */}
              <table className="w-full text-xs border-collapse border border-slate-800">
                <tbody>
                  <tr>
                    <td className="border border-slate-800 px-3 py-1.5 font-bold bg-slate-100 w-44">
                      Peringkat di Kelas {foundStudent.kelas}
                    </td>
                    <td className="border border-slate-800 px-3 py-1.5 font-extrabold">
                      Peringkat #{foundStudent.peringkatRataKelas} dari {foundStudent.totalSiswaKelas}{' '}
                      Murid
                    </td>
                    <td className="border border-slate-800 px-3 py-1.5 font-bold bg-slate-100 w-44">
                      Peringkat Paralel Tingkat {foundStudent.tingkat}
                    </td>
                    <td className="border border-slate-800 px-3 py-1.5 font-extrabold">
                      Peringkat #{foundStudent.peringkatRataTingkatan} dari{' '}
                      {foundStudent.totalSiswaTingkatan} Murid
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-slate-800 px-3 py-2 font-bold bg-slate-100">
                      Catatan & Rekomendasi
                    </td>
                    <td colSpan={3} className="border border-slate-800 px-3 py-2">
                      {unpassedSubjects.length === 0 ? (
                        <span>
                          Selamat, seluruh mata pelajaran telah melampaui KKTP. Pertahankan dan
                          tingkatkan prestasi belajar pada tahap evaluasi berikutnya.
                        </span>
                      ) : (
                        <span>
                          Perlu pendampingan belajar / program remedial pada{' '}
                          <strong>{unpassedSubjects.length} mata pelajaran</strong> yang belum
                          mencapai KKTP:{' '}
                          <strong>
                            {unpassedSubjects.map((s) => s.namaMapel).join(', ')}
                          </strong>
                          .
                        </span>
                      )}
                    </td>
                  </tr>
                </tbody>
              </table>

              <OfficialSignatureBlock
                schoolProfile={schoolProfile}
                rightRoleLabel={`Wali Kelas ${foundStudent.kelas}`}
                rightPersonName={studentClassObj?.waliKelasNama || ''}
                rightPersonNip={studentClassObj?.waliKelasNip || ''}
                printOnly={false}
              />
            </div>

            {/* ============================================================== */}
            {/* TAMPILAN INTERAKTIF LAYAR WEB (DISEMBUNYIKAN SAAT DICETAK)     */}
            {/* ============================================================== */}
            <div className="no-print space-y-6">
              {/* Student Identity & Summary Metrics */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs p-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-100">
                  <div>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 mb-2">
                      Kelas {foundStudent.kelas} • Tingkat {foundStudent.tingkat} •{' '}
                      {activeCategory?.nama}
                    </span>
                    <h3 className="text-2xl font-extrabold text-slate-900">{foundStudent.nama}</h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      NIS:{' '}
                      <span className="font-mono font-semibold text-slate-700">
                        {foundStudent.nis}
                      </span>{' '}
                      • NISN:{' '}
                      <span className="font-mono font-semibold text-slate-700">
                        {foundStudent.nisn || '-'}
                      </span>{' '}
                      • Jenis Kelamin: {foundStudent.jk === 'L' ? 'Laki-laki' : 'Perempuan'}
                    </p>
                  </div>
                  <button
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold self-start md:self-auto"
                  >
                    <Printer className="w-4 h-4" />
                    <span>Cetak Laporan Capaian</span>
                  </button>
                </div>

                {/* Ringkasan Capaian & Peringkat */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-5">
                  <div className="p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-100">
                    <p className="text-[11px] font-semibold text-indigo-700">Rata-Rata Nilai</p>
                    <p className="text-2xl font-black text-indigo-950 mt-0.5">
                      {foundStudent.rataRata}
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-100">
                    <p className="text-[11px] font-semibold text-emerald-700">Ketuntasan Mapel</p>
                    <p className="text-2xl font-black text-emerald-900 mt-0.5">
                      {foundStudent.jumlahTuntasMapel}{' '}
                      <span className="text-xs font-semibold text-emerald-700">
                        / {subjects.length}
                      </span>
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-100">
                    <p className="text-[11px] font-semibold text-amber-700">Peringkat Kelas</p>
                    <p className="text-2xl font-black text-amber-900 mt-0.5">
                      #{foundStudent.peringkatRataKelas}{' '}
                      <span className="text-xs font-semibold text-amber-700">
                        / {foundStudent.totalSiswaKelas}
                      </span>
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-sky-50/70 border border-sky-100">
                    <p className="text-[11px] font-semibold text-sky-700">Peringkat Paralel</p>
                    <p className="text-2xl font-black text-sky-900 mt-0.5">
                      #{foundStudent.peringkatRataTingkatan}{' '}
                      <span className="text-xs font-semibold text-sky-700">
                        / {foundStudent.totalSiswaTingkatan}
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Grafik Capaian Murid vs KKTP, Rata-Rata Kelas & Paralel Tingkat */}
              {chartData.length > 0 && (
                <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs">
                  <h4 className="text-sm font-bold text-slate-800 mb-4">
                    Grafik Perbandingan Nilai Murid, Rata-Rata Kelas {foundStudent.kelas} & Paralel Tingkat {foundStudent.tingkat}
                  </h4>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                        <XAxis dataKey="mapel" tick={{ fontSize: 11 }} />
                        <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                        <Tooltip />
                        <Legend wrapperStyle={{ fontSize: 12 }} />
                        <Bar
                          dataKey="NilaiMurid"
                          name="Nilai Murid"
                          fill="#4f46e5"
                          radius={[4, 4, 0, 0]}
                        />
                        <Bar
                          dataKey="RataKelas"
                          name={`Rata-Rata Kelas ${foundStudent.kelas}`}
                          fill="#10b981"
                          radius={[4, 4, 0, 0]}
                        />
                        <Bar
                          dataKey="RataParalel"
                          name={`Rata-Rata Paralel Tingkat ${foundStudent.tingkat}`}
                          fill="#0284c7"
                          radius={[4, 4, 0, 0]}
                        />
                        <Bar dataKey="KKTP" name="KKTP" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              )}

              {/* Detailed Subject Table */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-100">
                  <h4 className="text-sm font-bold text-slate-800">
                    Rincian Nilai & Peringkat Per Mata Pelajaran ({activeCategory?.nama})
                  </h4>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50 text-slate-600 text-xs uppercase font-bold border-b border-slate-200">
                      <tr>
                        <th className="py-3 px-4">No</th>
                        <th className="py-3 px-4">Mata Pelajaran</th>
                        <th className="py-3 px-3 text-center">KKTP</th>
                        <th className="py-3 px-3 text-center">Nilai</th>
                        <th className="py-3 px-3 text-center">Rata Kls</th>
                        <th className="py-3 px-3 text-center">Rata Paralel</th>
                        <th className="py-3 px-3 text-center">Status</th>
                        <th className="py-3 px-3 text-center">Rank Kelas</th>
                        <th className="py-3 px-3 text-center">Rank Tingkat</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {subjects.map((subj, idx) => {
                        const nilai = Number(foundStudent.nilai?.[subj.kodeMapel] ?? 0);
                        const stat = analytics.subjectAnalytics.find(
                          (a) => a.kodeMapel === subj.kodeMapel
                        );
                        const kelasStat = stat?.perKelasStats?.find(
                          (k) => k.kelas === foundStudent.kelas
                        );
                        const tingkatStat = stat?.perTingkatStats?.find(
                          (t) => t.tingkat === foundStudent.tingkat
                        );
                        const kktp = kelasStat?.kktp ?? stat?.kktp ?? 75;
                        const tuntas = nilai >= kktp;
                        return (
                          <tr key={subj.kodeMapel} className="hover:bg-slate-50/70">
                            <td className="py-3 px-4 text-slate-500">{idx + 1}</td>
                            <td className="py-3 px-4 font-semibold text-slate-800">
                              {subj.namaMapel}
                            </td>
                            <td className="py-3 px-3 text-center text-slate-600">{kktp}</td>
                            <td className="py-3 px-3 text-center font-extrabold text-slate-900">
                              {nilai}
                            </td>
                            <td className="py-3 px-3 text-center font-semibold text-emerald-700">
                              {kelasStat?.rataRata ?? '-'}
                            </td>
                            <td className="py-3 px-3 text-center font-semibold text-sky-700">
                              {tingkatStat?.rataRata ?? '-'}
                            </td>
                            <td className="py-3 px-3 text-center">
                              <span
                                className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                                  tuntas
                                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                    : 'bg-rose-50 text-rose-700 border border-rose-200'
                                }`}
                              >
                                {tuntas ? 'Tuntas' : 'Belum Tuntas'}
                              </span>
                            </td>
                            <td className="py-3 px-3 text-center font-semibold text-indigo-700">
                              #{foundStudent.peringkatMapelKelas?.[subj.kodeMapel]}
                            </td>
                            <td className="py-3 px-3 text-center font-semibold text-amber-700">
                              #{foundStudent.peringkatMapelTingkatan?.[subj.kodeMapel]}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}

// ============================================================================
// MODULE 2: ADMINISTRATOR SEKOLAH (KELOLA MASTER DATA & MAPPING)
// ============================================================================
function AdministratorView({
  activeSubTab,
  setActiveSubTab,
  schoolProfile,
  onSaveProfile,
  periods,
  activePeriodId,
  setActivePeriodId,
  onSavePeriods,
  assessmentCategories,
  activeCategoryId,
  setActiveCategoryId,
  classes,
  masterStudents = [],
  onSyncMasterStudents,
  subjects,
  teacherMappings = [],
  kktpMap,
  accounts,
  onSaveAccounts,
  onPersistPeriod,
  onResetAllDummyData,
  showToast,
}) {
  const [profileForm, setProfileForm] = useState(schoolProfile);
  useEffect(() => {
    setProfileForm(schoolProfile);
  }, [schoolProfile]);

  const [newPeriod, setNewPeriod] = useState({ tahunAjaran: '', semester: 'Ganjil' });
  const [editingPeriodId, setEditingPeriodId] = useState(null);
  const [editPeriodForm, setEditPeriodForm] = useState({ tahunAjaran: '', semester: 'Ganjil' });

  const [newCategory, setNewCategory] = useState({ kode: '', nama: '', deskripsi: '' });
  const [editingCategoryId, setEditingCategoryId] = useState(null);
  const [editCategoryForm, setEditCategoryForm] = useState({ nama: '', deskripsi: '' });

  const [newClass, setNewClass] = useState({
    tingkat: '7',
    namaKelas: '',
    waliKelasAccountId: '',
  });
  const [editingClassId, setEditingClassId] = useState(null);
  const [editClassForm, setEditClassForm] = useState({
    tingkat: '7',
    namaKelas: '',
    waliKelasAccountId: '',
  });

  // Master Siswa State
  const [newMasterStudent, setNewMasterStudent] = useState({
    nis: '',
    nisn: '',
    nama: '',
    jk: 'L',
    kelas: classes[0]?.namaKelas || '7A',
  });
  const [editingMasterNis, setEditingMasterNis] = useState(null);
  const [editMasterForm, setEditMasterForm] = useState({
    nis: '',
    nisn: '',
    nama: '',
    jk: 'L',
    kelas: '7A',
  });
  const [masterSearchQuery, setMasterSearchQuery] = useState('');
  const [masterClassFilter, setMasterClassFilter] = useState('ALL');
  const [showMasterPasteBox, setShowMasterPasteBox] = useState(false);
  const [masterPasteText, setMasterPasteText] = useState('');

  // Mapping Guru-Mapel-Kelas State
  const [newMapping, setNewMapping] = useState({
    teacherAccountId: '',
    subjectCode: '',
    selectedClasses: [],
  });
  const [editingMappingId, setEditingMappingId] = useState(null);
  const [editMappingForm, setEditMappingForm] = useState({
    teacherAccountId: '',
    subjectCode: '',
    className: '',
  });

  // Akun State
  const [newAccount, setNewAccount] = useState({
    role: 'guru',
    nama: '',
    nip: '',
    username: '',
    password: '',
  });
  const [editingAccountId, setEditingAccountId] = useState(null);
  const [editAccountForm, setEditAccountForm] = useState({
    role: 'guru',
    nama: '',
    nip: '',
    username: '',
    password: '',
  });

  const waliKelasAccounts = useMemo(
    () => accounts.filter((a) => a.role === 'wali_kelas'),
    [accounts]
  );
  const guruAccounts = useMemo(
    () => accounts.filter((a) => a.role === 'guru'),
    [accounts]
  );
  const activeSubjectsList = useMemo(
    () => subjects.filter((s) => s.aktif !== false),
    [subjects]
  );

  const filteredMasterStudents = useMemo(() => {
    return masterStudents
      .filter((s) => masterClassFilter === 'ALL' || s.kelas === masterClassFilter)
      .filter((s) => {
        const q = masterSearchQuery.trim().toLowerCase();
        if (!q) return true;
        return (
          s.nama.toLowerCase().includes(q) ||
          String(s.nis).toLowerCase().includes(q) ||
          String(s.nisn || '').toLowerCase().includes(q)
        );
      });
  }, [masterStudents, masterClassFilter, masterSearchQuery]);

  const subTabs = [
    { id: 'identitas', label: '1. Identitas & Kop Sekolah' },
    { id: 'akademik', label: '2. Akademik & Multi-Penilaian' },
    { id: 'kelas', label: '3. Kelas & Mapping Wali' },
    { id: 'siswa', label: '4. Data Master Siswa' },
    { id: 'mapel', label: '5. Mapel & Mapping Guru' },
    { id: 'kktp', label: '6. Data KKTP & Target' },
    { id: 'akun', label: '7. Data Akun & Password' },
  ];

  // Handlers Tab 1
  const handleSaveIdentity = (e) => {
    e.preventDefault();
    onSaveProfile(profileForm);
    showToast('Identitas & kop sekolah berhasil disimpan.');
  };

  const handleUploadAssetImage = (e, fieldName) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 900 * 1024) {
      showToast('Ukuran gambar maksimal 900 KB agar sinkronisasi cepat.', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setProfileForm((prev) => ({ ...prev, [fieldName]: String(reader.result || '') }));
      showToast('Gambar berhasil dimuat. Klik Simpan untuk menyimpan perubahan.');
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  // Handlers Tab 2 (Periode & Kategori Penilaian)
  const handleAddPeriod = () => {
    const ta = newPeriod.tahunAjaran.trim();
    if (!ta) {
      showToast('Masukkan Tahun Ajaran (misal: 2027/2028).', 'error');
      return;
    }
    const id = `${ta.replace(/\//g, '_')}_${newPeriod.semester.toLowerCase()}`;
    if (periods.some((p) => p.id === id)) {
      showToast('Periode akademik tersebut sudah ada.', 'error');
      return;
    }
    const next = [...periods, { id, tahunAjaran: ta, semester: newPeriod.semester, aktif: false }];
    onSavePeriods(next);
    setActivePeriodId(id);
    setNewPeriod({ tahunAjaran: '', semester: 'Ganjil' });
    showToast(`Periode TA ${ta} (${newPeriod.semester}) ditambahkan.`);
  };

  const handleStartEditPeriod = (p) => {
    setEditingPeriodId(p.id);
    setEditPeriodForm({ tahunAjaran: p.tahunAjaran, semester: p.semester });
  };

  const handleSaveEditPeriod = (id) => {
    if (!editPeriodForm.tahunAjaran.trim()) return;
    const next = periods.map((p) =>
      p.id === id
        ? { ...p, tahunAjaran: editPeriodForm.tahunAjaran.trim(), semester: editPeriodForm.semester }
        : p
    );
    onSavePeriods(next);
    setEditingPeriodId(null);
    showToast('Periode akademik diperbarui.');
  };

  const handleDeletePeriod = (id) => {
    if (periods.length <= 1) {
      showToast('Minimal harus ada 1 periode akademik aktif.', 'error');
      return;
    }
    const next = periods.filter((p) => p.id !== id);
    onSavePeriods(next);
    if (activePeriodId === id) setActivePeriodId(next[0].id);
    showToast('Periode akademik dihapus.');
  };

  const handleAddCategory = () => {
    const kode = newCategory.kode.trim().toUpperCase().replace(/\s+/g, '_');
    const nama = newCategory.nama.trim();
    if (!kode || !nama) {
      showToast('Kode dan Nama Kategori Penilaian wajib diisi.', 'error');
      return;
    }
    if (assessmentCategories.some((c) => c.id === kode)) {
      showToast(`Kode kategori ${kode} sudah ada.`, 'error');
      return;
    }
    const next = [
      ...assessmentCategories,
      { id: kode, kode, nama, deskripsi: newCategory.deskripsi.trim(), aktif: true },
    ];
    onPersistPeriod({ assessmentCategories: next });
    setNewCategory({ kode: '', nama: '', deskripsi: '' });
    showToast(`Kategori penilaian ${nama} ditambahkan.`);
  };

  const handleStartEditCategory = (cat) => {
    setEditingCategoryId(cat.id);
    setEditCategoryForm({ nama: cat.nama, deskripsi: cat.deskripsi || '' });
  };

  const handleSaveEditCategory = (id) => {
    if (!editCategoryForm.nama.trim()) return;
    const next = assessmentCategories.map((c) =>
      c.id === id
        ? { ...c, nama: editCategoryForm.nama.trim(), deskripsi: editCategoryForm.deskripsi.trim() }
        : c
    );
    onPersistPeriod({ assessmentCategories: next });
    setEditingCategoryId(null);
    showToast('Kategori penilaian diperbarui.');
  };

  const handleToggleCategoryActive = (id) => {
    const next = assessmentCategories.map((c) =>
      c.id === id ? { ...c, aktif: c.aktif === false ? true : false } : c
    );
    onPersistPeriod({ assessmentCategories: next });
  };

  const handleDeleteCategory = (id) => {
    if (assessmentCategories.length <= 1) {
      showToast('Minimal harus ada 1 kategori penilaian.', 'error');
      return;
    }
    const next = assessmentCategories.filter((c) => c.id !== id);
    onPersistPeriod({ assessmentCategories: next });
    if (activeCategoryId === id) setActiveCategoryId(next[0].id);
    showToast('Kategori penilaian dihapus.');
  };

  // Handlers Tab 3 (Kelas & Wali Kelas)
  const handleAddClass = () => {
    const namaKelas = newClass.namaKelas.trim().toUpperCase();
    if (!namaKelas) {
      showToast('Nama Kelas wajib diisi.', 'error');
      return;
    }
    if (classes.some((c) => c.namaKelas === namaKelas)) {
      showToast(`Kelas ${namaKelas} sudah terdaftar.`, 'error');
      return;
    }
    const waliAcc = waliKelasAccounts.find((a) => a.id === newClass.waliKelasAccountId);
    const created = {
      id: `cls-${Date.now()}`,
      tingkat: newClass.tingkat,
      namaKelas,
      waliKelasAccountId: waliAcc?.id || '',
      waliKelasNama: waliAcc?.nama || '',
      waliKelasNip: waliAcc?.nip || '',
    };
    onPersistPeriod({ classes: [...classes, created] });
    setNewClass({ tingkat: '7', namaKelas: '', waliKelasAccountId: '' });
    showToast(`Kelas ${namaKelas} ditambahkan.`);
  };

  const handleUpdateClassWali = (classId, accountId) => {
    const waliAcc = waliKelasAccounts.find((a) => a.id === accountId);
    const next = classes.map((c) =>
      c.id === classId
        ? {
            ...c,
            waliKelasAccountId: waliAcc?.id || '',
            waliKelasNama: waliAcc?.nama || '',
            waliKelasNip: waliAcc?.nip || '',
          }
        : c
    );
    onPersistPeriod({ classes: next });
    showToast('Wali kelas berhasil diperbarui.');
  };

  const handleStartEditClass = (cls) => {
    setEditingClassId(cls.id);
    setEditClassForm({
      tingkat: cls.tingkat,
      namaKelas: cls.namaKelas,
      waliKelasAccountId: cls.waliKelasAccountId || '',
    });
  };

  const handleSaveEditClass = (classId) => {
    const namaKelas = editClassForm.namaKelas.trim().toUpperCase();
    if (!namaKelas) return;
    const waliAcc = waliKelasAccounts.find((a) => a.id === editClassForm.waliKelasAccountId);
    const next = classes.map((c) =>
      c.id === classId
        ? {
            ...c,
            tingkat: editClassForm.tingkat,
            namaKelas,
            waliKelasAccountId: waliAcc?.id || '',
            waliKelasNama: waliAcc?.nama || '',
            waliKelasNip: waliAcc?.nip || '',
          }
        : c
    );
    onPersistPeriod({ classes: next });
    setEditingClassId(null);
    showToast(`Data kelas ${namaKelas} diperbarui.`);
  };

  const handleDeleteClass = (classId) => {
    onPersistPeriod({ classes: classes.filter((c) => c.id !== classId) });
    showToast('Data kelas dihapus.');
  };

  // Handlers Tab 4 (Master Data Siswa)
  const handleAddMasterStudent = (e) => {
    e.preventDefault();
    const nis = newMasterStudent.nis.trim();
    const nama = newMasterStudent.nama.trim();
    if (!nis || !nama) {
      showToast('NIS dan Nama Lengkap Siswa wajib diisi.', 'error');
      return;
    }
    if (masterStudents.some((s) => String(s.nis) === nis)) {
      showToast(`NIS ${nis} sudah terdaftar di Master Data Siswa.`, 'error');
      return;
    }
    const kelasVal = (newMasterStudent.kelas || classes[0]?.namaKelas || '7A').toUpperCase();
    const clsObj = classes.find((c) => c.namaKelas === kelasVal);
    const created = {
      nis,
      nisn: newMasterStudent.nisn.trim(),
      nama,
      jk: newMasterStudent.jk || 'L',
      kelas: kelasVal,
      tingkat: clsObj?.tingkat || String(kelasVal).replace(/\D/g, '') || '7',
    };
    const nextMaster = [...masterStudents, created];
    onPersistPeriod({ masterStudents: nextMaster });
    setNewMasterStudent({ ...newMasterStudent, nis: '', nisn: '', nama: '' });
    showToast(`Siswa ${nama} ditambahkan ke Master Data Siswa.`);
  };

  const handleStartEditMasterStudent = (st) => {
    setEditingMasterNis(st.nis);
    setEditMasterForm({
      nis: st.nis,
      nisn: st.nisn || '',
      nama: st.nama,
      jk: st.jk || 'L',
      kelas: st.kelas,
    });
  };

  const handleSaveEditMasterStudent = (oldNis) => {
    const nis = editMasterForm.nis.trim();
    const nama = editMasterForm.nama.trim();
    if (!nis || !nama) {
      showToast('NIS dan Nama Siswa wajib diisi.', 'error');
      return;
    }
    if (nis !== oldNis && masterStudents.some((s) => String(s.nis) === nis)) {
      showToast(`NIS ${nis} sudah digunakan siswa lain.`, 'error');
      return;
    }
    const kelasVal = editMasterForm.kelas.toUpperCase();
    const clsObj = classes.find((c) => c.namaKelas === kelasVal);
    const nextMaster = masterStudents.map((s) =>
      String(s.nis) === String(oldNis)
        ? {
            nis,
            nisn: editMasterForm.nisn.trim(),
            nama,
            jk: editMasterForm.jk,
            kelas: kelasVal,
            tingkat: clsObj?.tingkat || s.tingkat || '7',
          }
        : s
    );
    onPersistPeriod({ masterStudents: nextMaster });
    setEditingMasterNis(null);
    showToast(`Biodata ${nama} diperbarui.`);
  };

  const handleDeleteMasterStudent = (nis) => {
    const nextMaster = masterStudents.filter((s) => String(s.nis) !== String(nis));
    onPersistPeriod({ masterStudents: nextMaster });
    showToast('Siswa dihapus dari Master Data.');
  };

  const handleDownloadMasterStudentTemplate = () => {
    const headers = ['NIS', 'NISN', 'NAMA', 'JK', 'KELAS'];
    const sample = ['2026001', '0091234567', 'Ahmad Fauzi', 'L', classes[0]?.namaKelas || '7A'];
    const csv = [headers.join(','), sample.join(',')].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Template_Master_Siswa_SIM_AHBM.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportMasterStudentText = (rawText) => {
    const lines = rawText
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length < 2) {
      showToast('Minimal berisi 1 baris header dan 1 baris data siswa.', 'error');
      return;
    }
    const delimiter = lines[0].includes('\t') ? '\t' : lines[0].includes(';') ? ';' : ',';
    const headers = lines[0].split(delimiter).map((h) => h.trim().toUpperCase());
    const nisIdx = headers.findIndex((h) => h === 'NIS');
    const nisnIdx = headers.findIndex((h) => h === 'NISN');
    const namaIdx = headers.findIndex((h) => h === 'NAMA' || h === 'NAMA SISWA' || h === 'NAMA MURID');
    const jkIdx = headers.findIndex((h) => h === 'JK' || h === 'L/P');
    const kelasIdx = headers.findIndex((h) => h === 'KELAS');

    if (nisIdx === -1 || namaIdx === -1) {
      showToast('Header wajib memiliki kolom NIS dan NAMA.', 'error');
      return;
    }

    const map = new Map(masterStudents.map((s) => [String(s.nis), s]));
    let count = 0;
    for (let i = 1; i < lines.length; i++) {
      const cols = lines[i].split(delimiter).map((c) => c.trim());
      const nis = cols[nisIdx];
      const nama = cols[namaIdx];
      if (!nis || !nama) continue;
      const kelasVal = (kelasIdx !== -1 && cols[kelasIdx] ? cols[kelasIdx] : classes[0]?.namaKelas || '7A').toUpperCase();
      const clsObj = classes.find((c) => c.namaKelas === kelasVal);
      map.set(String(nis), {
        nis: String(nis),
        nisn: nisnIdx !== -1 ? cols[nisnIdx] || '' : '',
        nama,
        jk: jkIdx !== -1 && cols[jkIdx]?.toUpperCase().startsWith('P') ? 'P' : 'L',
        kelas: kelasVal,
        tingkat: clsObj?.tingkat || String(kelasVal).replace(/\D/g, '') || '7',
      });
      count += 1;
    }
    const nextMaster = Array.from(map.values());
    onPersistPeriod({ masterStudents: nextMaster });
    setMasterPasteText('');
    setShowMasterPasteBox(false);
    showToast(`Berhasil mengimpor ${count} siswa ke Master Data Siswa.`);
  };

  const handleMasterCsvUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => handleImportMasterStudentText(String(evt.target?.result || ''));
    reader.readAsText(file);
    e.target.value = '';
  };

  // Handlers Tab 5 (Mapel & Mapping Guru-Kelas)
  const handleApplySubjectPreset = (activeCount) => {
    const next = subjects.map((s, idx) => ({ ...s, aktif: idx < activeCount }));
    onPersistPeriod({ subjects: next });
    showToast(`${activeCount} slot mata pelajaran diaktifkan.`);
  };

  const handleSubjectChange = (idx, field, value) => {
    const next = subjects.map((s, i) => (i === idx ? { ...s, [field]: value } : s));
    onPersistPeriod({ subjects: next });
  };

  const handleToggleMappingClass = (className) => {
    setNewMapping((prev) => ({
      ...prev,
      selectedClasses: prev.selectedClasses.includes(className)
        ? prev.selectedClasses.filter((c) => c !== className)
        : [...prev.selectedClasses, className],
    }));
  };

  const handleAddTeacherMapping = () => {
    if (!newMapping.teacherAccountId || !newMapping.subjectCode || newMapping.selectedClasses.length === 0) {
      showToast('Pilih Guru, Mata Pelajaran, dan minimal 1 Kelas ajar.', 'error');
      return;
    }
    const teacherAcc = guruAccounts.find((a) => a.id === newMapping.teacherAccountId);
    if (!teacherAcc) return;

    const existingKeys = new Set(
      teacherMappings.map((m) => `${m.teacherAccountId}__${m.subjectCode}__${m.className}`)
    );
    const additions = [];
    newMapping.selectedClasses.forEach((clsName) => {
      const key = `${teacherAcc.id}__${newMapping.subjectCode}__${clsName}`;
      if (!existingKeys.has(key)) {
        additions.push({
          id: `map-${Date.now()}-${clsName}`,
          teacherAccountId: teacherAcc.id,
          teacherName: teacherAcc.nama,
          teacherNip: teacherAcc.nip || '-',
          subjectCode: newMapping.subjectCode,
          className: clsName,
        });
      }
    });

    const nextMappings = [...teacherMappings, ...additions];
    const nextSubjects = subjects.map((s) =>
      s.kodeMapel === newMapping.subjectCode && !s.guruNama
        ? { ...s, guruNama: teacherAcc.nama, guruNip: teacherAcc.nip || '-' }
        : s
    );
    onPersistPeriod({ teacherMappings: nextMappings, subjects: nextSubjects });
    setNewMapping({ teacherAccountId: '', subjectCode: '', selectedClasses: [] });
    showToast(`${additions.length} mapping guru-mapel-kelas disimpan.`);
  };

  const handleStartEditMapping = (m) => {
    setEditingMappingId(m.id);
    setEditMappingForm({
      teacherAccountId: m.teacherAccountId,
      subjectCode: m.subjectCode,
      className: m.className,
    });
  };

  const handleSaveEditMapping = (id) => {
    const teacherAcc = guruAccounts.find((a) => a.id === editMappingForm.teacherAccountId);
    if (!teacherAcc) return;
    const next = teacherMappings.map((m) =>
      m.id === id
        ? {
            ...m,
            teacherAccountId: teacherAcc.id,
            teacherName: teacherAcc.nama,
            teacherNip: teacherAcc.nip || '-',
            subjectCode: editMappingForm.subjectCode,
            className: editMappingForm.className,
          }
        : m
    );
    onPersistPeriod({ teacherMappings: next });
    setEditingMappingId(null);
    showToast('Mapping guru-kelas diperbarui.');
  };

  const handleDeleteTeacherMapping = (id) => {
    onPersistPeriod({ teacherMappings: teacherMappings.filter((m) => m.id !== id) });
    showToast('Mapping guru dihapus.');
  };

  // Handlers Tab 6 (KKTP)
  const handleKktpChange = (tingkat, kodeMapel, rawVal) => {
    const val = Math.max(0, Math.min(100, Number(rawVal) || 0));
    const nextKktp = {
      ...kktpMap,
      [tingkat]: {
        ...(kktpMap?.[tingkat] || {}),
        [kodeMapel]: val,
      },
    };
    onPersistPeriod({ kktpMap: nextKktp });
  };

  // Handlers Tab 7 (Akun & Password)
  const handleAddAccount = () => {
    const nama = newAccount.nama.trim();
    const username = newAccount.username.trim().toLowerCase();
    const password = newAccount.password.trim();
    if (!nama || !username || !password) {
      showToast('Nama, Username, dan Password wajib diisi.', 'error');
      return;
    }
    if (accounts.some((a) => a.username.toLowerCase() === username)) {
      showToast(`Username "${username}" sudah digunakan.`, 'error');
      return;
    }
    const created = {
      id: `acc-${Date.now()}`,
      role: newAccount.role,
      nama,
      nip: newAccount.nip.trim() || '-',
      username,
      password,
      keterangan: '',
    };
    onSaveAccounts([...accounts, created]);
    setNewAccount({ role: 'guru', nama: '', nip: '', username: '', password: '' });
    showToast(`Akun ${nama} (${username}) ditambahkan.`);
  };

  const handleStartEditAccount = (acc) => {
    setEditingAccountId(acc.id);
    setEditAccountForm({
      role: acc.role,
      nama: acc.nama,
      nip: acc.nip || '-',
      username: acc.username,
      password: acc.password,
    });
  };

  const handleSaveEditAccount = (id) => {
    const nama = editAccountForm.nama.trim();
    const username = editAccountForm.username.trim().toLowerCase();
    const password = editAccountForm.password.trim();
    if (!nama || !username || !password) {
      showToast('Nama, Username, dan Password wajib diisi.', 'error');
      return;
    }
    const next = accounts.map((a) =>
      a.id === id
        ? {
            ...a,
            role: editAccountForm.role,
            nama,
            nip: editAccountForm.nip.trim() || '-',
            username,
            password,
          }
        : a
    );
    onSaveAccounts(next);
    setEditingAccountId(null);
    showToast(`Akun ${nama} diperbarui.`);
  };

  const handleDeleteAccount = (id) => {
    if (accounts.filter((a) => a.role === 'administrator').length <= 1 && accounts.find((a) => a.id === id)?.role === 'administrator') {
      showToast('Minimal harus tersisa 1 akun Administrator.', 'error');
      return;
    }
    onSaveAccounts(accounts.filter((a) => a.id !== id));
    showToast('Akun pengguna dihapus.');
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">
              Panel Input Data Sekolah — Administrator
            </h2>
            <p className="text-xs text-slate-500">
              Mengelola seluruh master data sesuai alur flowchart SIM-AHBM untuk periode aktif.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onResetAllDummyData}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Kosongkan Data Lama</span>
            </button>
            <span className="px-3 py-1.5 rounded-xl bg-indigo-50 text-indigo-700 text-xs font-bold border border-indigo-200">
              Root Aktif: {activePeriodId}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {subTabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveSubTab(t.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                activeSubTab === t.id
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* TAB 1: IDENTITAS SEKOLAH, KEPALA SEKOLAH, DATA CETAK & TARGET */}
      {activeSubTab === 'identitas' && (
        <form
          onSubmit={handleSaveIdentity}
          className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-6"
        >
          <div>
            <h3 className="text-base font-extrabold text-slate-900 border-b border-slate-100 pb-2">
              A. Identitas Sekolah & Pemerintah Daerah
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Nama Pemda</label>
                <input
                  type="text"
                  placeholder="Contoh: Pemerintah Kabupaten/Kota ..."
                  value={profileForm.namaPemda}
                  onChange={(e) => setProfileForm({ ...profileForm, namaPemda: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Nama Dinas</label>
                <input
                  type="text"
                  placeholder="Contoh: Dinas Pendidikan dan Kebudayaan"
                  value={profileForm.namaDinas}
                  onChange={(e) => setProfileForm({ ...profileForm, namaDinas: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Nama Sekolah</label>
                <input
                  type="text"
                  placeholder="Contoh: SMP Negeri 1 ..."
                  value={profileForm.namaSekolah}
                  onChange={(e) => setProfileForm({ ...profileForm, namaSekolah: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">NPSN</label>
                <input
                  type="text"
                  value={profileForm.npsn}
                  onChange={(e) => setProfileForm({ ...profileForm, npsn: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">NSS</label>
                <input
                  type="text"
                  value={profileForm.nss}
                  onChange={(e) => setProfileForm({ ...profileForm, nss: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">No. Telepon</label>
                <input
                  type="text"
                  value={profileForm.noTelp}
                  onChange={(e) => setProfileForm({ ...profileForm, noTelp: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Email Sekolah</label>
                <input
                  type="email"
                  value={profileForm.email}
                  onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">URL Logo Pemda</label>
                <input
                  type="text"
                  placeholder="https://..."
                  value={profileForm.logoPemdaUrl}
                  onChange={(e) => setProfileForm({ ...profileForm, logoPemdaUrl: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  URL Logo Sekolah
                </label>
                <input
                  type="text"
                  placeholder="https://..."
                  value={profileForm.logoSekolahUrl}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, logoSekolahUrl: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                />
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-base font-extrabold text-slate-900 border-b border-slate-100 pb-2">
              B. Data Kepala Sekolah, Data Cetak Laporan & Rata-Rata Target Sekolah
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Nama Kepala Sekolah
                </label>
                <input
                  type="text"
                  value={profileForm.kepalaSekolahNama}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, kepalaSekolahNama: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  NIP Kepala Sekolah
                </label>
                <input
                  type="text"
                  value={profileForm.kepalaSekolahNip}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, kepalaSekolahNip: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Rata-Rata Nilai Target Sekolah
                </label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  step="0.1"
                  value={profileForm.targetSekolah}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, targetSekolah: Number(e.target.value) })
                  }
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg font-bold text-indigo-700"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Tempat Cetak Laporan
                </label>
                <input
                  type="text"
                  placeholder="Contoh: Kota / Kabupaten"
                  value={profileForm.tempatCetak}
                  onChange={(e) => setProfileForm({ ...profileForm, tempatCetak: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Tanggal Cetak Laporan
                </label>
                <input
                  type="text"
                  placeholder="Contoh: 20 Desember 2026"
                  value={profileForm.tanggalCetak}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, tanggalCetak: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Prefix Nomor Sertifikat
                </label>
                <input
                  type="text"
                  placeholder="Contoh: 421.3/SERT-AHBM"
                  value={profileForm.nomorSertifikatPrefix || ''}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, nomorSertifikatPrefix: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Upload Tanda Tangan Kepala Sekolah (PNG/JPG)
                </label>
                <div className="flex items-center gap-2">
                  <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 text-xs font-bold cursor-pointer shrink-0">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Pilih File TTD</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleUploadAssetImage(e, 'ttdKepalaSekolahUrl')}
                      className="hidden"
                    />
                  </label>
                  {profileForm.ttdKepalaSekolahUrl && (
                    <button
                      type="button"
                      onClick={() =>
                        setProfileForm({ ...profileForm, ttdKepalaSekolahUrl: '' })
                      }
                      className="text-xs text-rose-600 font-bold hover:underline"
                    >
                      Hapus
                    </button>
                  )}
                </div>
                {profileForm.ttdKepalaSekolahUrl && (
                  <img
                    src={profileForm.ttdKepalaSekolahUrl}
                    alt="Preview TTD"
                    className="mt-2 h-12 object-contain border border-slate-200 rounded-lg p-1 bg-slate-50"
                  />
                )}
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Upload Stempel Sekolah (PNG Transparan)
                </label>
                <div className="flex items-center gap-2">
                  <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 text-xs font-bold cursor-pointer shrink-0">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Pilih File Stempel</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleUploadAssetImage(e, 'stempelSekolahUrl')}
                      className="hidden"
                    />
                  </label>
                  {profileForm.stempelSekolahUrl && (
                    <button
                      type="button"
                      onClick={() =>
                        setProfileForm({ ...profileForm, stempelSekolahUrl: '' })
                      }
                      className="text-xs text-rose-600 font-bold hover:underline"
                    >
                      Hapus
                    </button>
                  )}
                </div>
                {profileForm.stempelSekolahUrl && (
                  <img
                    src={profileForm.stempelSekolahUrl}
                    alt="Preview Stempel"
                    className="mt-2 h-12 object-contain border border-slate-200 rounded-lg p-1 bg-slate-50"
                  />
                )}
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold shadow-xs"
            >
              <Save className="w-4 h-4" />
              <span>Simpan Identitas & Pengaturan Sekolah</span>
            </button>
          </div>
        </form>
      )}

      {/* TAB 2: DATA AKADEMIK (PARENT / ROOT) & KATEGORI PENILAIAN */}
      {activeSubTab === 'akademik' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-5">
            <div>
              <h3 className="text-base font-extrabold text-slate-900">
                Data Akademik: Tahun Ajaran & Semester (Parent / Root Data)
              </h3>
              <p className="text-xs text-slate-500">
                Setiap kombinasi Tahun Ajaran dan Semester menjadi root database yang menyimpan
                kelas, mapel, KKTP, kategori penilaian, serta legger nilai secara terpisah.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Tahun Ajaran</label>
                <input
                  type="text"
                  placeholder="2027/2028"
                  value={newPeriod.tahunAjaran}
                  onChange={(e) => setNewPeriod({ ...newPeriod, tahunAjaran: e.target.value })}
                  className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Semester</label>
                <select
                  value={newPeriod.semester}
                  onChange={(e) => setNewPeriod({ ...newPeriod, semester: e.target.value })}
                  className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                >
                  <option value="Ganjil">Ganjil</option>
                  <option value="Genap">Genap</option>
                </select>
              </div>
              <div className="flex items-end">
                <button
                  onClick={handleAddPeriod}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold"
                >
                  <Plus className="w-4 h-4" />
                  <span>Tambah Root Periode</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {periods.map((p) => {
                const isSelected = p.id === activePeriodId;
                const isEditing = editingPeriodId === p.id;
                return (
                  <div
                    key={p.id}
                    onClick={() => !isEditing && setActivePeriodId(p.id)}
                    className={`cursor-pointer p-4 rounded-xl border-2 transition-all ${
                      isSelected
                        ? 'border-indigo-600 bg-indigo-50/60'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 truncate">
                        Root: {p.id}
                      </span>
                      <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                        {isSelected && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-600 text-white">
                            Aktif
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => (isEditing ? setEditingPeriodId(null) : handleStartEditPeriod(p))}
                          className="p-1 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 rounded"
                          title="Edit Periode"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeletePeriod(p.id)}
                          className="p-1 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded"
                          title="Hapus Periode"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                    {isEditing ? (
                      <div className="mt-2 space-y-2" onClick={(e) => e.stopPropagation()}>
                        <input
                          type="text"
                          value={editPeriodForm.tahunAjaran}
                          onChange={(e) => setEditPeriodForm({ ...editPeriodForm, tahunAjaran: e.target.value })}
                          className="w-full px-2.5 py-1 text-xs font-bold bg-white border border-slate-300 rounded-lg"
                        />
                        <div className="flex gap-1.5">
                          <select
                            value={editPeriodForm.semester}
                            onChange={(e) => setEditPeriodForm({ ...editPeriodForm, semester: e.target.value })}
                            className="flex-1 px-2 py-1 text-xs bg-white border border-slate-300 rounded-lg"
                          >
                            <option value="Ganjil">Ganjil</option>
                            <option value="Genap">Genap</option>
                          </select>
                          <button
                            type="button"
                            onClick={() => handleSaveEditPeriod(p.id)}
                            className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-xs font-bold"
                          >
                            Simpan
                          </button>
                        </div>
                      </div>
                    ) : (
                      <p className="text-base font-extrabold text-slate-900 mt-1">
                        TA {p.tahunAjaran} — Semester {p.semester}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Manajemen Multi-Kategori Penilaian (PTS, PSAS, PSAT, Rapor, Try Out, dll.) */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-5">
            <div>
              <h3 className="text-base font-extrabold text-slate-900">
                Kategori / Jenis Penilaian dalam Semester (Multi-Penilaian)
              </h3>
              <p className="text-xs text-slate-500">
                Buat dan kelola jenis analisis penilaian seperti <strong>PTS</strong>,{' '}
                <strong>PSAS</strong>, <strong>PSAT</strong>, <strong>Nilai Akhir Rapor</strong>,
                maupun <strong>Try Out</strong>. Data nilai dan peringkat tiap kategori tersimpan
                terpisah berdiri sendiri.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-3 bg-indigo-50/50 p-4 rounded-xl border border-indigo-100">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Kode Kategori
                </label>
                <input
                  type="text"
                  placeholder="Misal: SUMATIF1 / TO1"
                  value={newCategory.kode}
                  onChange={(e) => setNewCategory({ ...newCategory, kode: e.target.value })}
                  className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg uppercase"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Nama Jenis Penilaian
                </label>
                <input
                  type="text"
                  placeholder="Misal: Sumatif Lingkup Materi 1"
                  value={newCategory.nama}
                  onChange={(e) => setNewCategory({ ...newCategory, nama: e.target.value })}
                  className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Keterangan Singkat
                </label>
                <input
                  type="text"
                  placeholder="Opsional"
                  value={newCategory.deskripsi}
                  onChange={(e) => setNewCategory({ ...newCategory, deskripsi: e.target.value })}
                  className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                />
              </div>
              <div className="flex items-end">
                <button
                  type="button"
                  onClick={handleAddCategory}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold"
                >
                  <Plus className="w-4 h-4" />
                  <span>Tambah Penilaian</span>
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 border-y border-slate-200 text-xs font-bold uppercase text-slate-600">
                  <tr>
                    <th className="py-3 px-4">Kode</th>
                    <th className="py-3 px-4">Nama Kategori Penilaian</th>
                    <th className="py-3 px-4">Keterangan</th>
                    <th className="py-3 px-4 text-center">Status</th>
                    <th className="py-3 px-4 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {assessmentCategories.map((cat) => {
                    const isEditing = editingCategoryId === cat.id;
                    return (
                      <tr key={cat.id} className="hover:bg-slate-50">
                        <td className="py-2.5 px-4 font-mono font-bold text-indigo-700">
                          {cat.kode}
                        </td>
                        <td className="py-2.5 px-4 font-bold text-slate-900">
                          {isEditing ? (
                            <input
                              type="text"
                              value={editCategoryForm.nama}
                              onChange={(e) =>
                                setEditCategoryForm({ ...editCategoryForm, nama: e.target.value })
                              }
                              className="w-full px-2.5 py-1 border border-slate-300 rounded font-bold"
                            />
                          ) : (
                            cat.nama
                          )}
                        </td>
                        <td className="py-2.5 px-4 text-slate-600">
                          {isEditing ? (
                            <input
                              type="text"
                              value={editCategoryForm.deskripsi}
                              onChange={(e) =>
                                setEditCategoryForm({
                                  ...editCategoryForm,
                                  deskripsi: e.target.value,
                                })
                              }
                              className="w-full px-2.5 py-1 border border-slate-300 rounded"
                            />
                          ) : (
                            cat.deskripsi || '-'
                          )}
                        </td>
                        <td className="py-2.5 px-4 text-center">
                          <button
                            type="button"
                            onClick={() => handleToggleCategoryActive(cat.id)}
                            className={`px-2.5 py-1 rounded-full font-bold ${
                              cat.aktif !== false
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-slate-200 text-slate-600'
                            }`}
                          >
                            {cat.aktif !== false ? 'Aktif' : 'Nonaktif'}
                          </button>
                        </td>
                        <td className="py-2.5 px-4 text-right space-x-1 whitespace-nowrap">
                          {isEditing ? (
                            <>
                              <button
                                type="button"
                                onClick={() => handleSaveEditCategory(cat.id)}
                                className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-bold"
                              >
                                Simpan
                              </button>
                              <button
                                type="button"
                                onClick={() => setEditingCategoryId(null)}
                                className="px-2.5 py-1 rounded-lg bg-slate-200 text-slate-700 font-bold"
                              >
                                Batal
                              </button>
                            </>
                          ) : (
                            <>
                              <button
                                type="button"
                                onClick={() => handleStartEditCategory(cat)}
                                className="p-1.5 text-indigo-600 hover:bg-indigo-50 rounded-lg"
                                title="Edit Kategori"
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteCategory(cat.id)}
                                className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg"
                                title="Hapus Kategori"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: DATA KELAS & MAPPING WALI KELAS */}
      {activeSubTab === 'kelas' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-5">
          <div>
            <h3 className="text-base font-extrabold text-slate-900">
              Data Rombongan Belajar (Kelas) & Mapping Wali Kelas
            </h3>
            <p className="text-xs text-slate-500">
              Tambahkan kelas aktif dan pilih Wali Kelas langsung dari{' '}
              <strong>Data Akun (role Wali Kelas)</strong> agar nama dan NIP konsisten.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Tingkat</label>
              <select
                value={newClass.tingkat}
                onChange={(e) => setNewClass({ ...newClass, tingkat: e.target.value })}
                className="w-full px-3 py-2 text-xs font-bold bg-white border border-slate-300 rounded-lg"
              >
                <option value="7">Tingkat 7 / X</option>
                <option value="8">Tingkat 8 / XI</option>
                <option value="9">Tingkat 9 / XII</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Nama Kelas *</label>
              <input
                type="text"
                placeholder="Misal: 7A, 8B, 9C"
                value={newClass.namaKelas}
                onChange={(e) =>
                  setNewClass({ ...newClass, namaKelas: e.target.value.toUpperCase() })
                }
                className="w-full px-3 py-2 text-xs font-bold bg-white border border-slate-300 rounded-lg uppercase"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">
                Wali Kelas (dari Data Akun)
              </label>
              <select
                value={newClass.waliKelasAccountId}
                onChange={(e) => setNewClass({ ...newClass, waliKelasAccountId: e.target.value })}
                className="w-full px-3 py-2 text-xs font-bold bg-white border border-slate-300 rounded-lg"
              >
                <option value="">-- Pilih Akun Wali Kelas --</option>
                {waliKelasAccounts.map((acc) => (
                  <option key={acc.id} value={acc.id}>
                    {acc.nama} ({acc.username})
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-end">
              <button
                type="button"
                onClick={handleAddClass}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold"
              >
                <Plus className="w-4 h-4" />
                <span>Tambah Kelas</span>
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-50 border-y border-slate-200 font-bold uppercase text-slate-600">
                <tr>
                  <th className="py-3 px-4">Tingkat</th>
                  <th className="py-3 px-4">Nama Kelas</th>
                  <th className="py-3 px-4">Wali Kelas (Akun Terpetakan)</th>
                  <th className="py-3 px-4">NIP Wali Kelas</th>
                  <th className="py-3 px-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {classes.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-6 text-center text-slate-500">
                      Belum ada data kelas terdaftar untuk periode ini.
                    </td>
                  </tr>
                ) : (
                  classes.map((cls) => {
                    const isEditing = editingClassId === cls.id;
                    return (
                      <tr key={cls.id} className="hover:bg-slate-50">
                        <td className="py-2.5 px-4 font-semibold">
                          {isEditing ? (
                            <select
                              value={editClassForm.tingkat}
                              onChange={(e) =>
                                setEditClassForm({ ...editClassForm, tingkat: e.target.value })
                              }
                              className="px-2 py-1 bg-white border border-slate-300 rounded font-bold"
                            >
                              <option value="7">Tingkat 7 / X</option>
                              <option value="8">Tingkat 8 / XI</option>
                              <option value="9">Tingkat 9 / XII</option>
                            </select>
                          ) : (
                            `Tingkat ${cls.tingkat}`
                          )}
                        </td>
                        <td className="py-2.5 px-4 font-extrabold text-indigo-700">
                          {isEditing ? (
                            <input
                              type="text"
                              value={editClassForm.namaKelas}
                              onChange={(e) =>
                                setEditClassForm({
                                  ...editClassForm,
                                  namaKelas: e.target.value.toUpperCase(),
                                })
                              }
                              className="w-24 px-2 py-1 border border-slate-300 rounded font-bold uppercase"
                            />
                          ) : (
                            cls.namaKelas
                          )}
                        </td>
                        <td className="py-2.5 px-4">
                          {isEditing ? (
                            <select
                              value={editClassForm.waliKelasAccountId}
                              onChange={(e) =>
                                setEditClassForm({
                                  ...editClassForm,
                                  waliKelasAccountId: e.target.value,
                                })
                              }
                              className="px-2.5 py-1 bg-white border border-slate-300 rounded font-bold"
                            >
                              <option value="">-- Belum Dipilih --</option>
                              {waliKelasAccounts.map((acc) => (
                                <option key={acc.id} value={acc.id}>
                                  {acc.nama}
                                </option>
                              ))}
                            </select>
                          ) : (
                            <select
                              value={cls.waliKelasAccountId || ''}
                              onChange={(e) => handleUpdateClassWali(cls.id, e.target.value)}
                              className="px-2.5 py-1 bg-slate-50 border border-slate-200 rounded-lg font-semibold text-slate-800"
                            >
                              <option value="">-- Pilih Wali Kelas --</option>
                              {waliKelasAccounts.map((acc) => (
                                <option key={acc.id} value={acc.id}>
                                  {acc.nama}
                                </option>
                              ))}
                            </select>
                          )}
                        </td>
                        <td className="py-2.5 px-4 font-mono text-slate-600">
                          {cls.waliKelasNip || '-'}
                        </td>
                        <td className="py-2.5 px-4 text-right space-x-1 whitespace-nowrap">
                          {isEditing ? (
                            <>
                              <button
                                type="button"
                                onClick={() => handleSaveEditClass(cls.id)}
                                className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-bold"
                              >
                                Simpan
                              </button>
                              <button
                                type="button"
                                onClick={() => setEditingClassId(null)}
                                className="px-2.5 py-1 rounded-lg bg-slate-200 text-slate-700 font-bold"
                              >
                                Batal
                              </button>
                            </>
                          ) : (
                            <>
                              <button
                                type="button"
                                onClick={() => handleStartEditClass(cls)}
                                className="p-1.5 text-indigo-600 hover:bg-indigo-50 rounded-lg"
                                title="Edit Kelas"
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteClass(cls.id)}
                                className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg"
                                title="Hapus Kelas"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </>
                          )}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 4: DATA MASTER SISWA (CRUD + IMPOR CSV + SINKRONISASI KE PENILAIAN) */}
      {activeSubTab === 'siswa' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-extrabold text-slate-900">
                Data Master Peserta Didik (Siswa) — Periode {activePeriodId}
              </h3>
              <p className="text-xs text-slate-500">
                Kelola biodata seluruh siswa sekolah (NIS, NISN, Nama, JK, Kelas) secara terpusat
                lalu sinkronkan ke seluruh kategori penilaian (PTS, PSAS, PSAT, Rapor).
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onSyncMasterStudents && onSyncMasterStudents()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Sinkronkan ke Semua Penilaian ({masterStudents.length} Siswa)</span>
              </button>
            </div>
          </div>

          {/* Toolbar Impor CSV & Paste Excel */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleDownloadMasterStudentTemplate}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 text-xs font-bold"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Template CSV Siswa</span>
              </button>

              <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer">
                <Upload className="w-3.5 h-3.5" />
                <span>Upload CSV Siswa</span>
                <input type="file" accept=".csv,.txt" onChange={handleMasterCsvUpload} className="hidden" />
              </label>

              <button
                type="button"
                onClick={() => setShowMasterPasteBox((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 text-xs font-bold"
              >
                <FileSpreadsheet className="w-3.5 h-3.5" />
                <span>{showMasterPasteBox ? 'Tutup Paste Excel' : 'Paste dari Excel'}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <input
                type="text"
                placeholder="Cari NIS / Nama..."
                value={masterSearchQuery}
                onChange={(e) => setMasterSearchQuery(e.target.value)}
                className="px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-xl"
              />
              <select
                value={masterClassFilter}
                onChange={(e) => setMasterClassFilter(e.target.value)}
                className="px-3 py-1.5 text-xs font-bold bg-white border border-slate-300 rounded-xl"
              >
                <option value="ALL">Semua Kelas ({masterStudents.length})</option>
                {classes.map((c) => (
                  <option key={c.id} value={c.namaKelas}>
                    Kelas {c.namaKelas}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {showMasterPasteBox && (
            <div className="p-4 rounded-xl bg-indigo-50/50 border border-indigo-200 space-y-3">
              <p className="text-xs font-bold text-slate-700">
                Salin tabel dari Excel dengan kolom header: <code>NIS</code>, <code>NISN</code>,{' '}
                <code>NAMA</code>, <code>JK</code>, <code>KELAS</code> lalu tempel di bawah:
              </p>
              <textarea
                rows={4}
                value={masterPasteText}
                onChange={(e) => setMasterPasteText(e.target.value)}
                placeholder="NIS	NISN	NAMA	JK	KELAS"
                className="w-full p-3 text-xs font-mono bg-white border border-slate-300 rounded-xl"
              />
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => handleImportMasterStudentText(masterPasteText)}
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold"
                >
                  Proses & Simpan Master Siswa
                </button>
              </div>
            </div>
          )}

          {/* Form Tambah Siswa Manual */}
          <form
            onSubmit={handleAddMasterStudent}
            className="grid grid-cols-2 sm:grid-cols-6 gap-2.5 bg-slate-50 p-4 rounded-xl border border-slate-200"
          >
            <input
              type="text"
              placeholder="NIS *"
              value={newMasterStudent.nis}
              onChange={(e) => setNewMasterStudent({ ...newMasterStudent, nis: e.target.value })}
              className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg"
            />
            <input
              type="text"
              placeholder="NISN"
              value={newMasterStudent.nisn}
              onChange={(e) => setNewMasterStudent({ ...newMasterStudent, nisn: e.target.value })}
              className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg"
            />
            <input
              type="text"
              placeholder="Nama Lengkap Siswa *"
              value={newMasterStudent.nama}
              onChange={(e) => setNewMasterStudent({ ...newMasterStudent, nama: e.target.value })}
              className="col-span-2 sm:col-span-1 px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg"
            />
            <select
              value={newMasterStudent.jk}
              onChange={(e) => setNewMasterStudent({ ...newMasterStudent, jk: e.target.value })}
              className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg"
            >
              <option value="L">Laki-laki (L)</option>
              <option value="P">Perempuan (P)</option>
            </select>
            {classes.length > 0 ? (
              <select
                value={newMasterStudent.kelas}
                onChange={(e) => setNewMasterStudent({ ...newMasterStudent, kelas: e.target.value })}
                className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg font-bold"
              >
                {classes.map((c) => (
                  <option key={c.id} value={c.namaKelas}>
                    Kelas {c.namaKelas}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type="text"
                placeholder="Kelas (7A)"
                value={newMasterStudent.kelas}
                onChange={(e) =>
                  setNewMasterStudent({ ...newMasterStudent, kelas: e.target.value.toUpperCase() })
                }
                className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg uppercase"
              />
            )}
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Siswa</span>
            </button>
          </form>

          {/* Tabel Data Master Siswa */}
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-50 border-y border-slate-200 font-bold uppercase text-slate-600">
                <tr>
                  <th className="py-3 px-4 w-12">No</th>
                  <th className="py-3 px-4">NIS</th>
                  <th className="py-3 px-4">NISN</th>
                  <th className="py-3 px-4">Nama Lengkap Siswa</th>
                  <th className="py-3 px-3 text-center">L/P</th>
                  <th className="py-3 px-3 text-center">Kelas</th>
                  <th className="py-3 px-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredMasterStudents.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-slate-500">
                      Belum ada data siswa pada Master Data Siswa. Tambahkan manual atau unggah CSV di atas.
                    </td>
                  </tr>
                ) : (
                  filteredMasterStudents.map((st, idx) => {
                    const isEditing = editingMasterNis === st.nis;
                    return (
                      <tr key={st.nis} className="hover:bg-slate-50">
                        <td className="py-2.5 px-4 text-slate-500">{idx + 1}</td>
                        <td className="py-2.5 px-4 font-mono font-bold text-slate-800">
                          {isEditing ? (
                            <input
                              type="text"
                              value={editMasterForm.nis}
                              onChange={(e) => setEditMasterForm({ ...editMasterForm, nis: e.target.value })}
                              className="w-24 px-2 py-1 border border-slate-300 rounded font-mono"
                            />
                          ) : (
                            st.nis
                          )}
                        </td>
                        <td className="py-2.5 px-4 font-mono text-slate-600">
                          {isEditing ? (
                            <input
                              type="text"
                              value={editMasterForm.nisn}
                              onChange={(e) => setEditMasterForm({ ...editMasterForm, nisn: e.target.value })}
                              className="w-28 px-2 py-1 border border-slate-300 rounded font-mono"
                            />
                          ) : (
                            st.nisn || '-'
                          )}
                        </td>
                        <td className="py-2.5 px-4 font-bold text-slate-900">
                          {isEditing ? (
                            <input
                              type="text"
                              value={editMasterForm.nama}
                              onChange={(e) => setEditMasterForm({ ...editMasterForm, nama: e.target.value })}
                              className="w-full px-2 py-1 border border-slate-300 rounded font-bold"
                            />
                          ) : (
                            st.nama
                          )}
                        </td>
                        <td className="py-2.5 px-3 text-center">
                          {isEditing ? (
                            <select
                              value={editMasterForm.jk}
                              onChange={(e) => setEditMasterForm({ ...editMasterForm, jk: e.target.value })}
                              className="px-2 py-1 border border-slate-300 rounded"
                            >
                              <option value="L">L</option>
                              <option value="P">P</option>
                            </select>
                          ) : (
                            st.jk
                          )}
                        </td>
                        <td className="py-2.5 px-3 text-center">
                          {isEditing ? (
                            classes.length > 0 ? (
                              <select
                                value={editMasterForm.kelas}
                                onChange={(e) => setEditMasterForm({ ...editMasterForm, kelas: e.target.value })}
                                className="px-2 py-1 border border-slate-300 rounded font-bold"
                              >
                                {classes.map((c) => (
                                  <option key={c.id} value={c.namaKelas}>
                                    {c.namaKelas}
                                  </option>
                                ))}
                              </select>
                            ) : (
                              <input
                                type="text"
                                value={editMasterForm.kelas}
                                onChange={(e) =>
                                  setEditMasterForm({ ...editMasterForm, kelas: e.target.value.toUpperCase() })
                                }
                                className="w-16 px-2 py-1 border border-slate-300 rounded text-center uppercase"
                              />
                            )
                          ) : (
                            <span className="px-2.5 py-0.5 rounded-full font-extrabold bg-indigo-50 text-indigo-700">
                              {st.kelas}
                            </span>
                          )}
                        </td>
                        <td className="py-2.5 px-4 text-right space-x-1 whitespace-nowrap">
                          {isEditing ? (
                            <>
                              <button
                                type="button"
                                onClick={() => handleSaveEditMasterStudent(st.nis)}
                                className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700"
                              >
                                Simpan
                              </button>
                              <button
                                type="button"
                                onClick={() => setEditingMasterNis(null)}
                                className="px-2.5 py-1 rounded-lg bg-slate-200 text-slate-700 text-xs font-bold"
                              >
                                Batal
                              </button>
                            </>
                          ) : (
                            <>
                              <button
                                type="button"
                                onClick={() => handleStartEditMasterStudent(st)}
                                className="p-1.5 text-indigo-600 hover:bg-indigo-50 rounded-lg"
                                title="Edit Data Siswa"
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteMasterStudent(st.nis)}
                                className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg"
                                title="Hapus Data Siswa"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </>
                          )}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 5: DATA 12 MATA PELAJARAN & MAPPING GURU-MAPEL-KELAS */}
      {activeSubTab === 'mapel' && (
        <div className="space-y-6">
          {/* Bagian A: Master 12 Slot Mata Pelajaran */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-extrabold text-slate-900">
                  A. Konfigurasi 12 Slot Mata Pelajaran (Aktif & Cadangan)
                </h3>
                <p className="text-xs text-slate-500">
                  Aktifkan jumlah mata pelajaran sesuai struktur kurikulum sekolah (misal 10, 11,
                  atau 12 mapel).
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                {[10, 11, 12].map((cnt) => (
                  <button
                    key={cnt}
                    type="button"
                    onClick={() => handleApplySubjectPreset(cnt)}
                    className="px-3 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-xs font-bold"
                  >
                    Aktifkan {cnt} Mapel
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-50 border-y border-slate-200 font-bold uppercase text-slate-600">
                  <tr>
                    <th className="py-2.5 px-3 w-12 text-center">Slot</th>
                    <th className="py-2.5 px-3 w-28">Kode</th>
                    <th className="py-2.5 px-3">Nama Mata Pelajaran</th>
                    <th className="py-2.5 px-3">Guru Terpetakan</th>
                    <th className="py-2.5 px-3 text-center w-28">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {subjects.map((subj, idx) => (
                    <tr key={subj.slot} className={subj.aktif === false ? 'bg-slate-50/60 opacity-70' : ''}>
                      <td className="py-2 px-3 text-center font-bold text-slate-500">{subj.slot}</td>
                      <td className="py-2 px-3">
                        <input
                          type="text"
                          value={subj.kodeMapel}
                          onChange={(e) =>
                            handleSubjectChange(idx, 'kodeMapel', e.target.value.toUpperCase())
                          }
                          className="w-24 px-2 py-1 font-mono font-bold border border-slate-300 rounded uppercase"
                        />
                      </td>
                      <td className="py-2 px-3">
                        <input
                          type="text"
                          value={subj.namaMapel}
                          onChange={(e) => handleSubjectChange(idx, 'namaMapel', e.target.value)}
                          className="w-full px-2.5 py-1 font-semibold border border-slate-300 rounded"
                        />
                      </td>
                      <td className="py-2 px-3 text-slate-600">
                        {subj.guruNama || <span className="italic text-slate-400">Belum dimapping</span>}
                      </td>
                      <td className="py-2 px-3 text-center">
                        <button
                          type="button"
                          onClick={() =>
                            handleSubjectChange(idx, 'aktif', subj.aktif === false ? true : false)
                          }
                          className={`px-2.5 py-1 rounded-full font-bold ${
                            subj.aktif !== false
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-slate-200 text-slate-600'
                          }`}
                        >
                          {subj.aktif !== false ? 'Aktif' : 'Cadangan'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Bagian B: Mapping Guru Mata Pelajaran ke Kelas Ajar */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-5">
            <div>
              <h3 className="text-base font-extrabold text-slate-900">
                B. Mapping Guru Mata Pelajaran & Kelas Mengajar
              </h3>
              <p className="text-xs text-slate-500">
                Pilih Guru dari <strong>Data Akun (role Guru)</strong>, pilih Mata Pelajaran, lalu
                centang satu atau beberapa Kelas yang diampu.
              </p>
            </div>

            <div className="bg-indigo-50/50 border border-indigo-100 rounded-2xl p-4 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    1. Pilih Guru Mapel (dari Data Akun) *
                  </label>
                  <select
                    value={newMapping.teacherAccountId}
                    onChange={(e) =>
                      setNewMapping({ ...newMapping, teacherAccountId: e.target.value })
                    }
                    className="w-full px-3 py-2 text-xs font-bold bg-white border border-slate-300 rounded-xl"
                  >
                    <option value="">-- Pilih Akun Guru --</option>
                    {guruAccounts.map((acc) => (
                      <option key={acc.id} value={acc.id}>
                        {acc.nama} ({acc.username})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    2. Pilih Mata Pelajaran *
                  </label>
                  <select
                    value={newMapping.subjectCode}
                    onChange={(e) => setNewMapping({ ...newMapping, subjectCode: e.target.value })}
                    className="w-full px-3 py-2 text-xs font-bold bg-white border border-slate-300 rounded-xl"
                  >
                    <option value="">-- Pilih Mata Pelajaran Aktif --</option>
                    {activeSubjectsList.map((s) => (
                      <option key={s.kodeMapel} value={s.kodeMapel}>
                        {s.kodeMapel} — {s.namaMapel}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">
                  3. Pilih Kelas Mengajar (Bisa lebih dari 1 kelas) *
                </label>
                {classes.length === 0 ? (
                  <p className="text-xs text-amber-700 bg-amber-50 border border-amber-200 px-3 py-2 rounded-xl">
                    Belum ada data kelas. Silakan tambahkan kelas pada tab{' '}
                    <strong>3. Data Kelas & Wali Kelas</strong> terlebih dahulu.
                  </p>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {classes.map((c) => {
                      const checked = newMapping.selectedClasses.includes(c.namaKelas);
                      return (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => handleToggleMappingClass(c.namaKelas)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                            checked
                              ? 'bg-indigo-600 text-white border-indigo-600'
                              : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                          }`}
                        >
                          {checked ? '✓ ' : '+ '}Kelas {c.namaKelas}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleAddTeacherMapping}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs"
                >
                  <Plus className="w-4 h-4" />
                  <span>Simpan Mapping Guru & Kelas</span>
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-50 border-y border-slate-200 font-bold uppercase text-slate-600">
                  <tr>
                    <th className="py-3 px-4">Nama Guru</th>
                    <th className="py-3 px-4">NIP</th>
                    <th className="py-3 px-4">Mata Pelajaran</th>
                    <th className="py-3 px-4 text-center">Kelas Ajar</th>
                    <th className="py-3 px-4 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {teacherMappings.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-6 text-center text-slate-500">
                        Belum ada mapping guru mata pelajaran ke kelas.
                      </td>
                    </tr>
                  ) : (
                    teacherMappings.map((m) => {
                      const subjObj = subjects.find((s) => s.kodeMapel === m.subjectCode);
                      const isEditing = editingMappingId === m.id;
                      return (
                        <tr key={m.id} className="hover:bg-slate-50">
                          <td className="py-2.5 px-4 font-bold text-slate-900">
                            {isEditing ? (
                              <select
                                value={editMappingForm.teacherAccountId}
                                onChange={(e) =>
                                  setEditMappingForm({ ...editMappingForm, teacherAccountId: e.target.value })
                                }
                                className="px-2 py-1 bg-white border border-slate-300 rounded-lg font-bold"
                              >
                                {guruAccounts.map((acc) => (
                                  <option key={acc.id} value={acc.id}>
                                    {acc.nama}
                                  </option>
                                ))}
                              </select>
                            ) : (
                              m.teacherName
                            )}
                          </td>
                          <td className="py-2.5 px-4 font-mono text-slate-600">{m.teacherNip}</td>
                          <td className="py-2.5 px-4 font-semibold text-indigo-700">
                            {isEditing ? (
                              <select
                                value={editMappingForm.subjectCode}
                                onChange={(e) =>
                                  setEditMappingForm({ ...editMappingForm, subjectCode: e.target.value })
                                }
                                className="px-2 py-1 bg-white border border-slate-300 rounded-lg font-bold"
                              >
                                {activeSubjectsList.map((s) => (
                                  <option key={s.kodeMapel} value={s.kodeMapel}>
                                    {s.kodeMapel} — {s.namaMapel}
                                  </option>
                                ))}
                              </select>
                            ) : (
                              `${m.subjectCode} — ${subjObj?.namaMapel || m.subjectCode}`
                            )}
                          </td>
                          <td className="py-2.5 px-4 text-center">
                            {isEditing ? (
                              <select
                                value={editMappingForm.className}
                                onChange={(e) =>
                                  setEditMappingForm({ ...editMappingForm, className: e.target.value })
                                }
                                className="px-2 py-1 bg-white border border-slate-300 rounded-lg font-bold"
                              >
                                {classes.map((c) => (
                                  <option key={c.id} value={c.namaKelas}>
                                    Kelas {c.namaKelas}
                                  </option>
                                ))}
                              </select>
                            ) : (
                              <span className="px-2.5 py-0.5 rounded-full font-extrabold bg-emerald-100 text-emerald-800">
                                Kelas {m.className}
                              </span>
                            )}
                          </td>
                          <td className="py-2.5 px-4 text-right space-x-1 whitespace-nowrap">
                            {isEditing ? (
                              <>
                                <button
                                  type="button"
                                  onClick={() => handleSaveEditMapping(m.id)}
                                  className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700"
                                >
                                  Simpan
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setEditingMappingId(null)}
                                  className="px-2.5 py-1 rounded-lg bg-slate-200 text-slate-700 text-xs font-bold"
                                >
                                  Batal
                                </button>
                              </>
                            ) : (
                              <>
                                <button
                                  type="button"
                                  onClick={() => handleStartEditMapping(m)}
                                  className="p-1.5 text-indigo-600 hover:bg-indigo-50 rounded-lg"
                                  title="Edit Mapping"
                                >
                                  <Edit3 className="w-4 h-4" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteTeacherMapping(m.id)}
                                  className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg"
                                  title="Hapus Mapping"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </>
                            )}
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: DATA KKTP & TARGET */}
      {activeSubTab === 'kktp' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-5">
          <div>
            <h3 className="text-base font-extrabold text-slate-900">
              Kriteria Ketercapaian Tujuan Pembelajaran (KKTP) Per Tingkatan Kelas
            </h3>
            <p className="text-xs text-slate-500">
              Nilai KKTP digunakan sistem untuk menentukan status ketuntasan murid dan capaian mutu
              guru pada setiap mata pelajaran.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-50 border-y border-slate-200 font-bold uppercase text-slate-600">
                <tr>
                  <th className="py-3 px-4">Kode</th>
                  <th className="py-3 px-4">Mata Pelajaran</th>
                  <th className="py-3 px-4 text-center">KKTP Tingkat 7 / X</th>
                  <th className="py-3 px-4 text-center">KKTP Tingkat 8 / XI</th>
                  <th className="py-3 px-4 text-center">KKTP Tingkat 9 / XII</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {subjects.map((subj) => (
                  <tr key={subj.kodeMapel} className={subj.aktif === false ? 'opacity-60' : ''}>
                    <td className="py-2.5 px-4 font-mono font-bold text-indigo-700">
                      {subj.kodeMapel}
                    </td>
                    <td className="py-2.5 px-4 font-semibold text-slate-900">{subj.namaMapel}</td>
                    {['7', '8', '9'].map((tkt) => (
                      <td key={tkt} className="py-2 px-4 text-center">
                        <input
                          type="number"
                          min="0"
                          max="100"
                          value={kktpMap?.[tkt]?.[subj.kodeMapel] ?? 75}
                          onChange={(e) => handleKktpChange(tkt, subj.kodeMapel, e.target.value)}
                          className="w-20 text-center py-1.5 px-2 font-bold border border-slate-300 rounded-lg"
                        />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 7: DATA AKUN & PASSWORD */}
      {activeSubTab === 'akun' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-5">
          <div>
            <h3 className="text-base font-extrabold text-slate-900">
              Data Akun Pengguna, Role & Kredensial Login
            </h3>
            <p className="text-xs text-slate-500">
              Tambahkan akun Guru Mapel dan Wali Kelas di sini agar muncul otomatis pada dropdown
              mapping kelas & mata pelajaran.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2.5 bg-slate-50 p-4 rounded-xl border border-slate-200">
            <select
              value={newAccount.role}
              onChange={(e) => setNewAccount({ ...newAccount, role: e.target.value })}
              className="px-3 py-2 text-xs font-bold bg-white border border-slate-300 rounded-lg"
            >
              <option value="guru">Guru Mapel</option>
              <option value="wali_kelas">Wali Kelas</option>
              <option value="kepala_sekolah">Kepala Sekolah</option>
              <option value="administrator">Administrator</option>
            </select>
            <input
              type="text"
              placeholder="Nama Lengkap & Gelar *"
              value={newAccount.nama}
              onChange={(e) => setNewAccount({ ...newAccount, nama: e.target.value })}
              className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg"
            />
            <input
              type="text"
              placeholder="NIP"
              value={newAccount.nip}
              onChange={(e) => setNewAccount({ ...newAccount, nip: e.target.value })}
              className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg"
            />
            <input
              type="text"
              placeholder="Username Login *"
              value={newAccount.username}
              onChange={(e) => setNewAccount({ ...newAccount, username: e.target.value })}
              className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg"
            />
            <input
              type="text"
              placeholder="Password *"
              value={newAccount.password}
              onChange={(e) => setNewAccount({ ...newAccount, password: e.target.value })}
              className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg"
            />
            <button
              type="button"
              onClick={handleAddAccount}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Akun</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-50 border-y border-slate-200 font-bold uppercase text-slate-600">
                <tr>
                  <th className="py-3 px-4">Role</th>
                  <th className="py-3 px-4">Nama Lengkap</th>
                  <th className="py-3 px-4">NIP</th>
                  <th className="py-3 px-4">Username</th>
                  <th className="py-3 px-4">Password</th>
                  <th className="py-3 px-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {accounts.map((acc) => {
                  const isEditing = editingAccountId === acc.id;
                  return (
                    <tr key={acc.id} className="hover:bg-slate-50">
                      <td className="py-2.5 px-4 font-bold uppercase text-indigo-700">
                        {isEditing ? (
                          <select
                            value={editAccountForm.role}
                            onChange={(e) => setEditAccountForm({ ...editAccountForm, role: e.target.value })}
                            className="px-2 py-1 bg-white border border-slate-300 rounded font-bold"
                          >
                            <option value="guru">Guru Mapel</option>
                            <option value="wali_kelas">Wali Kelas</option>
                            <option value="kepala_sekolah">Kepala Sekolah</option>
                            <option value="administrator">Administrator</option>
                          </select>
                        ) : (
                          acc.role.replace('_', ' ')
                        )}
                      </td>
                      <td className="py-2.5 px-4 font-bold text-slate-900">
                        {isEditing ? (
                          <input
                            type="text"
                            value={editAccountForm.nama}
                            onChange={(e) => setEditAccountForm({ ...editAccountForm, nama: e.target.value })}
                            className="w-full px-2 py-1 border border-slate-300 rounded font-bold"
                          />
                        ) : (
                          acc.nama
                        )}
                      </td>
                      <td className="py-2.5 px-4 font-mono text-slate-600">
                        {isEditing ? (
                          <input
                            type="text"
                            value={editAccountForm.nip}
                            onChange={(e) => setEditAccountForm({ ...editAccountForm, nip: e.target.value })}
                            className="w-28 px-2 py-1 border border-slate-300 rounded font-mono"
                          />
                        ) : (
                          acc.nip || '-'
                        )}
                      </td>
                      <td className="py-2.5 px-4 font-mono font-semibold text-slate-800">
                        {isEditing ? (
                          <input
                            type="text"
                            value={editAccountForm.username}
                            onChange={(e) =>
                              setEditAccountForm({ ...editAccountForm, username: e.target.value })
                            }
                            className="w-28 px-2 py-1 border border-slate-300 rounded font-mono"
                          />
                        ) : (
                          acc.username
                        )}
                      </td>
                      <td className="py-2.5 px-4 font-mono text-slate-700">
                        {isEditing ? (
                          <input
                            type="text"
                            value={editAccountForm.password}
                            onChange={(e) =>
                              setEditAccountForm({ ...editAccountForm, password: e.target.value })
                            }
                            className="w-28 px-2 py-1 border border-slate-300 rounded font-mono"
                          />
                        ) : (
                          acc.password
                        )}
                      </td>
                      <td className="py-2.5 px-4 text-right space-x-1 whitespace-nowrap">
                        {isEditing ? (
                          <>
                            <button
                              type="button"
                              onClick={() => handleSaveEditAccount(acc.id)}
                              className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-bold"
                            >
                              Simpan
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditingAccountId(null)}
                              className="px-2.5 py-1 rounded-lg bg-slate-200 text-slate-700 font-bold"
                            >
                              Batal
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              type="button"
                              onClick={() => handleStartEditAccount(acc)}
                              className="p-1.5 text-indigo-600 hover:bg-indigo-50 rounded-lg"
                              title="Edit Akun"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteAccount(acc.id)}
                              className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg"
                              title="Hapus Akun"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// MODULE TREN & PERTUMBUHAN NILAI (LINTAS PENILAIAN & LINTAS SEMESTER)
// ============================================================================
function TrenPerkembanganView({
  activeSubTab,
  setActiveSubTab,
  schoolProfile,
  periods,
  activePeriodId,
  assessmentCategories,
  activeCategoryId,
  studentsByPeriod,
  classes,
  subjects,
  kktpMap,
  theme = LAYOUT_THEMES.indigo,
}) {
  const [trendMode, setTrendMode] = useState('within_semester');
  const [selectedCategories, setSelectedCategories] = useState(() =>
    assessmentCategories.filter((c) => c.aktif !== false).map((c) => c.id)
  );
  const [selectedPeriods, setSelectedPeriods] = useState(() => periods.map((p) => p.id));
  const [crossPeriodCategory, setCrossPeriodCategory] = useState(activeCategoryId || 'RAPOR');
  const [selectedClassFilter, setSelectedClassFilter] = useState('ALL');
  const [studentTrendFilter, setStudentTrendFilter] = useState('ALL');
  const [selectedStudentNis, setSelectedStudentNis] = useState('');

  const timelinePoints = useMemo(() => {
    if (trendMode === 'within_semester') {
      const bucket = studentsByPeriod[activePeriodId] || {};
      return assessmentCategories
        .filter((c) => selectedCategories.includes(c.id))
        .map((cat) => {
          const rawStudents = bucket[cat.id] || [];
          const an = runFullAnalytics({
            students: rawStudents,
            classes,
            subjects,
            kktpMap,
            targetSekolah: Number(schoolProfile.targetSekolah) || 80,
          });
          return {
            key: cat.id,
            label: cat.kode,
            fullName: cat.nama,
            analytics: an,
          };
        });
    }
    return periods
      .filter((p) => selectedPeriods.includes(p.id))
      .map((per) => {
        const rawStudents = studentsByPeriod[per.id]?.[crossPeriodCategory] || [];
        const an = runFullAnalytics({
          students: rawStudents,
          classes,
          subjects,
          kktpMap,
          targetSekolah: Number(schoolProfile.targetSekolah) || 80,
        });
        return {
          key: per.id,
          label: `${per.tahunAjaran} (${per.semester})`,
          fullName: `TA ${per.tahunAjaran} Semester ${per.semester}`,
          analytics: an,
        };
      });
  }, [
    trendMode,
    activePeriodId,
    studentsByPeriod,
    assessmentCategories,
    selectedCategories,
    periods,
    selectedPeriods,
    crossPeriodCategory,
    classes,
    subjects,
    kktpMap,
    schoolProfile.targetSekolah,
  ]);

  const klasikalTrendChart = useMemo(
    () =>
      timelinePoints.map((pt) => ({
        titik: pt.label,
        RataSekolah: pt.analytics.rataKlasikalSekolah,
        Ketuntasan: pt.analytics.rataKetuntasanSekolah,
        Target: Number(schoolProfile.targetSekolah) || 80,
      })),
    [timelinePoints, schoolProfile.targetSekolah]
  );

  const studentMatrixRows = useMemo(() => {
    const mapByNis = new Map();
    timelinePoints.forEach((pt, idx) => {
      pt.analytics.students.forEach((st) => {
        if (!mapByNis.has(st.nis)) {
          mapByNis.set(st.nis, {
            nis: st.nis,
            nama: st.nama,
            kelas: st.kelas,
            points: Array(timelinePoints.length).fill(null),
            detailsByPoint: Array(timelinePoints.length).fill(null),
          });
        }
        const entry = mapByNis.get(st.nis);
        entry.kelas = st.kelas;
        entry.points[idx] = st.rataRata;
        entry.detailsByPoint[idx] = st;
      });
    });

    return Array.from(mapByNis.values())
      .filter((row) => selectedClassFilter === 'ALL' || row.kelas === selectedClassFilter)
      .map((row) => {
        const valid = row.points.filter((v) => typeof v === 'number');
        const delta =
          valid.length >= 2 ? Number((valid[valid.length - 1] - valid[0]).toFixed(2)) : 0;
        return { ...row, delta };
      })
      .filter((row) => {
        if (studentTrendFilter === 'NAIK') return row.delta > 0;
        if (studentTrendFilter === 'TURUN') return row.delta < 0;
        return true;
      });
  }, [timelinePoints, selectedClassFilter, studentTrendFilter]);

  const activeIndividualStudent = useMemo(
    () =>
      studentMatrixRows.find((s) => s.nis === selectedStudentNis) || studentMatrixRows[0] || null,
    [studentMatrixRows, selectedStudentNis]
  );

  const individualChartData = useMemo(() => {
    if (!activeIndividualStudent) return [];
    return timelinePoints.map((pt, idx) => ({
      titik: pt.label,
      NilaiMurid: activeIndividualStudent.points[idx] ?? 0,
      RataSekolah: pt.analytics.rataKlasikalSekolah,
    }));
  }, [activeIndividualStudent, timelinePoints]);

  const toggleSelection = (list, setList, id) => {
    if (list.includes(id)) {
      if (list.length <= 1) return;
      setList(list.filter((item) => item !== id));
    } else {
      setList([...list, id]);
    }
  };

  return (
    <div className="space-y-6">
      <div className="no-print bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">
              Analisis Tren & Pertumbuhan Nilai
            </h2>
            <p className="text-xs text-slate-500">
              Bandingkan perkembangan capaian murid dan klasikal sekolah lintas penilaian maupun
              lintas semester.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setTrendMode('within_semester')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold ${
                trendMode === 'within_semester'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 text-slate-700'
              }`}
            >
              Lintas Penilaian (1 Semester)
            </button>
            <button
              type="button"
              onClick={() => setTrendMode('cross_semester')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold ${
                trendMode === 'cross_semester'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 text-slate-700'
              }`}
            >
              Lintas Semester / Tahun Ajaran
            </button>
          </div>
        </div>

        {trendMode === 'within_semester' ? (
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
            <span className="text-xs font-bold text-slate-600 mr-1">Titik Penilaian:</span>
            {assessmentCategories.map((cat) => {
              const checked = selectedCategories.includes(cat.id);
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => toggleSelection(selectedCategories, setSelectedCategories, cat.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                    checked
                      ? 'bg-indigo-50 border-indigo-400 text-indigo-800'
                      : 'bg-white border-slate-200 text-slate-500'
                  }`}
                >
                  {checked ? '✓ ' : '+ '}
                  {cat.kode}
                </button>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-slate-600">Semester:</span>
              {periods.map((per) => {
                const checked = selectedPeriods.includes(per.id);
                return (
                  <button
                    key={per.id}
                    type="button"
                    onClick={() => toggleSelection(selectedPeriods, setSelectedPeriods, per.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                      checked
                        ? 'bg-indigo-50 border-indigo-400 text-indigo-800'
                        : 'bg-white border-slate-200 text-slate-500'
                    }`}
                  >
                    {checked ? '✓ ' : '+ '}
                    {per.tahunAjaran} ({per.semester})
                  </button>
                );
              })}
            </div>
            <select
              value={crossPeriodCategory}
              onChange={(e) => setCrossPeriodCategory(e.target.value)}
              className="px-3 py-1.5 text-xs font-bold bg-slate-100 border border-slate-300 rounded-xl"
            >
              {assessmentCategories.map((c) => (
                <option key={c.id} value={c.id}>
                  Acuan: {c.nama}
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100">
          {[
            { id: 'klasikal_mapel', label: '1. Tren Klasikal & Per Mapel' },
            { id: 'matriks_kelas', label: '2. Matriks Tren Murid Per Kelas' },
            { id: 'profil_murid', label: '3. Grafik Individual Murid' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveSubTab(tab.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold ${
                (activeSubTab || 'klasikal_mapel') === tab.id
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* VIEW 1: TREN KLASIKAL & PER MAPEL */}
      {(activeSubTab === 'klasikal_mapel' || !activeSubTab) && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs">
            <h3 className="text-sm font-bold text-slate-800 mb-4">
              Grafik Pertumbuhan Rata-Rata Nilai & Ketuntasan Klasikal Sekolah
            </h3>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={klasikalTrendChart}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="titik" tick={{ fontSize: 12 }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <ReferenceLine
                    y={Number(schoolProfile.targetSekolah) || 80}
                    stroke="#ef4444"
                    strokeDasharray="4 4"
                  />
                  <Line
                    type="monotone"
                    dataKey="RataSekolah"
                    name="Rata-Rata Sekolah"
                    stroke={theme.chartPrimary}
                    strokeWidth={3}
                    dot={{ r: 5 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="Ketuntasan"
                    name="% Ketuntasan KKTP"
                    stroke="#10b981"
                    strokeWidth={2.5}
                    dot={{ r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-800">
                Perbandingan Rata-Rata Per Mata Pelajaran Antar Titik Evaluasi
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-50 border-b border-slate-200 font-bold uppercase text-slate-600">
                  <tr>
                    <th className="py-3 px-4">Mata Pelajaran</th>
                    {timelinePoints.map((pt) => (
                      <th key={pt.key} className="py-3 px-3 text-center">
                        {pt.label}
                      </th>
                    ))}
                    <th className="py-3 px-4 text-center bg-slate-100">Selisih (Δ)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {subjects.map((subj) => {
                    const avgs = timelinePoints.map((pt) => {
                      const found = pt.analytics.subjectAnalytics.find(
                        (s) => s.kodeMapel === subj.kodeMapel
                      );
                      return found ? found.rataRata : 0;
                    });
                    const delta =
                      avgs.length >= 2 ? Number((avgs[avgs.length - 1] - avgs[0]).toFixed(2)) : 0;
                    return (
                      <tr key={subj.kodeMapel}>
                        <td className="py-2.5 px-4 font-bold text-slate-900">{subj.namaMapel}</td>
                        {avgs.map((val, idx) => (
                          <td key={idx} className="py-2.5 px-3 text-center font-semibold">
                            {val}
                          </td>
                        ))}
                        <td className="py-2.5 px-4 text-center bg-slate-50/70">
                          <span
                            className={`px-2 py-0.5 rounded-full font-extrabold ${
                              delta > 0
                                ? 'bg-emerald-100 text-emerald-800'
                                : delta < 0
                                ? 'bg-rose-100 text-rose-800'
                                : 'bg-slate-200 text-slate-700'
                            }`}
                          >
                            {delta > 0 ? `+${delta}` : delta}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 2: MATRIKS TREN PERKEMBANGAN MURID PER KELAS */}
      {activeSubTab === 'matriks_kelas' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-sm font-bold text-slate-800">
              Matriks Pertumbuhan Rata-Rata Nilai Murid
            </h3>
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={selectedClassFilter}
                onChange={(e) => setSelectedClassFilter(e.target.value)}
                className="px-3 py-1.5 text-xs font-bold bg-slate-100 border border-slate-300 rounded-xl"
              >
                <option value="ALL">Semua Kelas</option>
                {classes.map((c) => (
                  <option key={c.id} value={c.namaKelas}>
                    Kelas {c.namaKelas}
                  </option>
                ))}
              </select>

              <select
                value={studentTrendFilter}
                onChange={(e) => setStudentTrendFilter(e.target.value)}
                className="px-3 py-1.5 text-xs font-bold bg-slate-100 border border-slate-300 rounded-xl"
              >
                <option value="ALL">Semua Tren ({studentMatrixRows.length})</option>
                <option value="NAIK">Tren Meningkat (+)</option>
                <option value="TURUN">Tren Menurun (-)</option>
              </select>
            </div>
          </div>

          {studentMatrixRows.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-500">
              Belum ada data nilai murid untuk kombinasi periode/penilaian yang dipilih.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-50 border-b border-slate-200 font-bold uppercase text-slate-600">
                  <tr>
                    <th className="py-3 px-4">NIS</th>
                    <th className="py-3 px-4">Nama Murid</th>
                    <th className="py-3 px-3 text-center">Kelas</th>
                    {timelinePoints.map((pt) => (
                      <th key={pt.key} className="py-3 px-3 text-center">
                        {pt.label}
                      </th>
                    ))}
                    <th className="py-3 px-3 text-center bg-slate-100">Selisih (Δ)</th>
                    <th className="py-3 px-4 text-right">Detail</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {studentMatrixRows.map((row) => (
                    <tr key={row.nis} className="hover:bg-slate-50">
                      <td className="py-2.5 px-4 font-mono">{row.nis}</td>
                      <td className="py-2.5 px-4 font-bold text-slate-900">{row.nama}</td>
                      <td className="py-2.5 px-3 text-center font-semibold">{row.kelas}</td>
                      {row.points.map((val, idx) => (
                        <td key={idx} className="py-2.5 px-3 text-center font-bold">
                          {val !== null ? val : '-'}
                        </td>
                      ))}
                      <td className="py-2.5 px-3 text-center bg-slate-50/70">
                        <span
                          className={`px-2 py-0.5 rounded-full font-extrabold ${
                            row.delta > 0
                              ? 'bg-emerald-100 text-emerald-800'
                              : row.delta < 0
                              ? 'bg-rose-100 text-rose-800'
                              : 'bg-slate-200 text-slate-700'
                          }`}
                        >
                          {row.delta > 0 ? `+${row.delta}` : row.delta}
                        </span>
                      </td>
                      <td className="py-2.5 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedStudentNis(row.nis);
                            setActiveSubTab('profil_murid');
                          }}
                          className="px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold"
                        >
                          Grafik
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* VIEW 3: PROFIL GRAFIK INDIVIDUAL MURID */}
      {activeSubTab === 'profil_murid' && (
        <div className="space-y-6">
          <div className="no-print bg-white rounded-2xl border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <label className="text-xs font-bold text-slate-600">Pilih Murid (NIS):</label>
              <select
                value={activeIndividualStudent?.nis || ''}
                onChange={(e) => setSelectedStudentNis(e.target.value)}
                className="px-3 py-2 text-xs font-bold bg-slate-50 border border-slate-300 rounded-xl"
              >
                {studentMatrixRows.map((st) => (
                  <option key={st.nis} value={st.nis}>
                    {st.nis} — {st.nama} (Kelas {st.kelas})
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold"
            >
              <Printer className="w-4 h-4" />
              <span>Cetak Profil Tren Murid</span>
            </button>
          </div>

          {activeIndividualStudent ? (() => {
            const indClassObj = classes.find((c) => c.namaKelas === activeIndividualStudent.kelas);
            return (
              <div className="print-sheet space-y-6">
                <OfficialSchoolHeader
                  schoolProfile={schoolProfile}
                  reportTitle="LAPORAN TREN PERKEMBANGAN HASIL BELAJAR MURID"
                  reportSubtitle={`Peserta Didik: ${activeIndividualStudent.nama} (NIS: ${activeIndividualStudent.nis})`}
                  printOnly={true}
                />
                <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700">
                        Kelas {activeIndividualStudent.kelas}
                      </span>
                      <h3 className="text-xl font-extrabold text-slate-900 mt-1">
                        {activeIndividualStudent.nama}
                      </h3>
                      <p className="text-xs text-slate-500">NIS: {activeIndividualStudent.nis}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-slate-500">Pertumbuhan Keseluruhan</p>
                      <p
                        className={`text-2xl font-black ${
                          activeIndividualStudent.delta >= 0 ? 'text-emerald-600' : 'text-rose-600'
                        }`}
                      >
                        {activeIndividualStudent.delta >= 0
                          ? `+${activeIndividualStudent.delta}`
                          : activeIndividualStudent.delta}{' '}
                        poin
                      </p>
                    </div>
                  </div>

                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={individualChartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                        <XAxis dataKey="titik" tick={{ fontSize: 12 }} />
                        <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />
                        <Tooltip />
                        <Legend wrapperStyle={{ fontSize: 12 }} />
                        <Line
                          type="monotone"
                          dataKey="NilaiMurid"
                          name="Rata-Rata Murid"
                          stroke={theme.chartPrimary}
                          strokeWidth={3}
                          dot={{ r: 5 }}
                        />
                        <Line
                          type="monotone"
                          dataKey="RataSekolah"
                          name="Rata-Rata Sekolah"
                          stroke="#10b981"
                          strokeWidth={2}
                          strokeDasharray="4 4"
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
                  <div className="px-6 py-4 border-b border-slate-100">
                    <h4 className="text-sm font-bold text-slate-800">
                      Rincian Perkembangan Nilai Per Mata Pelajaran
                    </h4>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs text-left">
                      <thead className="bg-slate-50 border-b border-slate-200 font-bold uppercase text-slate-600">
                        <tr>
                          <th className="py-3 px-4">Mata Pelajaran</th>
                          {timelinePoints.map((pt) => (
                            <th key={pt.key} className="py-3 px-3 text-center">
                              {pt.label}
                            </th>
                          ))}
                          <th className="py-3 px-4 text-center bg-slate-100">Perubahan (Δ)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {subjects.map((subj) => {
                          const vals = activeIndividualStudent.detailsByPoint.map((det) =>
                            det ? Number(det.nilai?.[subj.kodeMapel] ?? 0) : null
                          );
                          const valid = vals.filter((v) => typeof v === 'number');
                          const diff =
                            valid.length >= 2
                              ? Number((valid[valid.length - 1] - valid[0]).toFixed(1))
                              : 0;
                          return (
                            <tr key={subj.kodeMapel}>
                              <td className="py-2.5 px-4 font-semibold text-slate-900">
                                {subj.namaMapel}
                              </td>
                              {vals.map((v, idx) => (
                                <td key={idx} className="py-2.5 px-3 text-center font-bold">
                                  {v !== null ? v : '-'}
                                </td>
                              ))}
                              <td className="py-2.5 px-4 text-center bg-slate-50/70">
                                <span
                                  className={`px-2 py-0.5 rounded-full font-extrabold ${
                                    diff > 0
                                      ? 'bg-emerald-100 text-emerald-800'
                                      : diff < 0
                                      ? 'bg-rose-100 text-rose-800'
                                      : 'bg-slate-200 text-slate-700'
                                  }`}
                                >
                                  {diff > 0 ? `+${diff}` : diff}
                                </span>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>

                <OfficialSignatureBlock
                  schoolProfile={schoolProfile}
                  rightRoleLabel={`Wali Kelas ${activeIndividualStudent.kelas}`}
                  rightPersonName={indClassObj?.waliKelasNama || ''}
                  rightPersonNip={indClassObj?.waliKelasNip || ''}
                  printOnly={true}
                />
              </div>
            );
          })() : (
            <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-xs text-slate-500">
              Belum ada data murid yang dapat ditampilkan grafiknya.
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// MODULE 3: WALI KELAS (IMPORT LEGGER, INPUT NILAI & CETAK RAPOR CAPAIAN)
// ============================================================================
function WaliKelasView({
  activeSubTab,
  setActiveSubTab,
  schoolProfile,
  activePeriod,
  activeCategory,
  classes,
  masterStudents = [],
  onSyncMasterStudents,
  subjects,
  kktpMap,
  students,
  analytics,
  onUpdateStudents,
  authSession,
  showToast,
}) {
  const assignedClasses = useMemo(() => {
    if (!authSession || authSession.role !== 'wali_kelas') return classes;
    const matched = classes.filter(
      (c) =>
        (authSession.id && c.waliKelasAccountId === authSession.id) ||
        (c.waliKelasNama && c.waliKelasNama.toLowerCase() === authSession.nama?.toLowerCase())
    );
    return matched.length > 0 ? matched : classes;
  }, [classes, authSession]);

  const [selectedClass, setSelectedClass] = useState(assignedClasses[0]?.namaKelas || 'ALL');
  const [selectedStudentNis, setSelectedStudentNis] = useState('');
  const [printOrientation, setPrintOrientation] = useState('portrait');
  const [pasteCsvText, setPasteCsvText] = useState('');
  const [showImportBox, setShowImportBox] = useState(false);
  const [editingStudentNis, setEditingStudentNis] = useState(null);
  const [editStudentForm, setEditStudentForm] = useState({ nis: '', nisn: '', nama: '', jk: 'L', kelas: '7A' });

  const [newStudent, setNewStudent] = useState({
    nis: '',
    nisn: '',
    nama: '',
    jk: 'L',
    kelas: assignedClasses[0]?.namaKelas || '7A',
    tingkat: assignedClasses[0]?.tingkat || '7',
  });

  useEffect(() => {
    if (assignedClasses.length > 0) {
      const stillValid = assignedClasses.some((c) => c.namaKelas === selectedClass);
      if (!stillValid || selectedClass === 'ALL') {
        setSelectedClass(assignedClasses[0].namaKelas);
        setNewStudent((prev) => ({
          ...prev,
          kelas: assignedClasses[0].namaKelas,
          tingkat: assignedClasses[0].tingkat,
        }));
      }
    }
  }, [assignedClasses, selectedClass]);

  const filteredStudents = useMemo(() => {
    const allowedSet = new Set(assignedClasses.map((c) => c.namaKelas));
    if (selectedClass === 'ALL') {
      if (authSession?.role === 'wali_kelas' && allowedSet.size > 0) {
        return analytics.students.filter((s) => allowedSet.has(s.kelas));
      }
      return analytics.students;
    }
    return analytics.students.filter((s) => s.kelas === selectedClass);
  }, [analytics.students, selectedClass, assignedClasses, authSession]);

  const activeRaporStudent = useMemo(
    () =>
      filteredStudents.find((s) => s.nis === selectedStudentNis) || filteredStudents[0] || null,
    [filteredStudents, selectedStudentNis]
  );

  const activeClassObj = useMemo(
    () => classes.find((c) => c.namaKelas === (activeRaporStudent?.kelas || selectedClass)),
    [classes, activeRaporStudent, selectedClass]
  );

  const raporOverallComparison = useMemo(() => {
    if (!activeRaporStudent || subjects.length === 0) {
      return { avgKelas: 0, avgTingkat: 0 };
    }
    let sumKelas = 0;
    let countKelas = 0;
    let sumTingkat = 0;
    let countTingkat = 0;

    subjects.forEach((subj) => {
      const stat = analytics.subjectAnalytics.find((a) => a.kodeMapel === subj.kodeMapel);
      const kelasStat = stat?.perKelasStats?.find((k) => k.kelas === activeRaporStudent.kelas);
      const tingkatStat = stat?.perTingkatStats?.find(
        (t) => t.tingkat === activeRaporStudent.tingkat
      );
      if (kelasStat && kelasStat.jumlahSiswa > 0) {
        sumKelas += kelasStat.rataRata;
        countKelas += 1;
      }
      if (tingkatStat && tingkatStat.jumlahSiswa > 0) {
        sumTingkat += tingkatStat.rataRata;
        countTingkat += 1;
      }
    });

    return {
      avgKelas: countKelas > 0 ? Number((sumKelas / countKelas).toFixed(2)) : 0,
      avgTingkat: countTingkat > 0 ? Number((sumTingkat / countTingkat).toFixed(2)) : 0,
    };
  }, [activeRaporStudent, subjects, analytics.subjectAnalytics]);

  const handleScoreCellChange = (nis, kodeMapel, rawVal) => {
    const val = rawVal === '' ? '' : Math.max(0, Math.min(100, Number(rawVal)));
    const nextList = students.map((st) =>
      st.nis === nis
        ? {
            ...st,
            nilai: {
              ...(st.nilai || {}),
              [kodeMapel]: val,
            },
          }
        : st
    );
    onUpdateStudents(nextList);
  };

  const handleAddSingleStudent = (e) => {
    e.preventDefault();
    if (!newStudent.nis.trim() || !newStudent.nama.trim()) {
      showToast('NIS dan Nama Murid wajib diisi.', 'error');
      return;
    }
    if (students.some((s) => String(s.nis) === newStudent.nis.trim())) {
      showToast(`NIS ${newStudent.nis.trim()} sudah terdaftar pada kategori ini.`, 'error');
      return;
    }
    const clsObj = classes.find((c) => c.namaKelas === newStudent.kelas);
    const defaultScores = {};
    subjects.forEach((s) => {
      defaultScores[s.kodeMapel] = 0;
    });

    const created = {
      nis: newStudent.nis.trim(),
      nisn: newStudent.nisn.trim(),
      nama: newStudent.nama.trim(),
      jk: newStudent.jk,
      kelas: newStudent.kelas || '7A',
      tingkat: clsObj?.tingkat || newStudent.tingkat || '7',
      nilai: defaultScores,
    };

    onUpdateStudents([...students, created]);
    setNewStudent({ ...newStudent, nis: '', nisn: '', nama: '' });
    showToast(`Murid ${created.nama} ditambahkan.`);
  };

  const handleDeleteStudent = (nis) => {
    onUpdateStudents(students.filter((s) => s.nis !== nis));
    showToast('Data murid dihapus dari legger.');
  };

  const handleStartEditStudent = (st) => {
    setEditingStudentNis(st.nis);
    setEditStudentForm({
      nis: st.nis,
      nisn: st.nisn || '',
      nama: st.nama,
      jk: st.jk || 'L',
      kelas: st.kelas,
    });
  };

  const handleSaveEditStudent = (oldNis) => {
    const cleanNis = editStudentForm.nis.trim();
    const cleanNama = editStudentForm.nama.trim();
    if (!cleanNis || !cleanNama) {
      showToast('NIS dan Nama Murid tidak boleh kosong.', 'error');
      return;
    }
    if (cleanNis !== oldNis && students.some((s) => String(s.nis) === cleanNis)) {
      showToast(`NIS ${cleanNis} sudah digunakan murid lain.`, 'error');
      return;
    }
    const clsObj = classes.find((c) => c.namaKelas === editStudentForm.kelas);
    const nextList = students.map((st) =>
      st.nis === oldNis
        ? {
            ...st,
            nis: cleanNis,
            nisn: editStudentForm.nisn.trim(),
            nama: cleanNama,
            jk: editStudentForm.jk,
            kelas: editStudentForm.kelas,
            tingkat: clsObj?.tingkat || st.tingkat || '7',
          }
        : st
    );
    onUpdateStudents(nextList);
    setEditingStudentNis(null);
    showToast(`Biodata murid ${cleanNama} berhasil diperbarui.`);
  };

  const handleDownloadCsvTemplate = () => {
    const headers = ['NIS', 'NISN', 'NAMA', 'JK', 'KELAS', ...subjects.map((s) => s.kodeMapel)];
    const sampleRow = [
      '2026001',
      '0091234567',
      'Contoh Nama Murid',
      'L',
      selectedClass !== 'ALL' ? selectedClass : classes[0]?.namaKelas || '7A',
      ...subjects.map(() => '85'),
    ];
    const csvContent = [headers.join(','), sampleRow.join(',')].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Template_Legger_${activeCategory?.kode || 'NILAI'}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Template CSV Legger berhasil diunduh.');
  };

  const parseCsvOrTsvText = (rawText) => {
    const lines = rawText
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length < 2) {
      showToast('File atau teks minimal berisi 1 baris header dan 1 baris data murid.', 'error');
      return;
    }

    const delimiter = lines[0].includes('\t') ? '\t' : lines[0].includes(';') ? ';' : ',';
    const headers = lines[0].split(delimiter).map((h) => h.trim().toUpperCase());

    const nisIdx = headers.findIndex((h) => h === 'NIS');
    const nisnIdx = headers.findIndex((h) => h === 'NISN');
    const namaIdx = headers.findIndex((h) => h === 'NAMA' || h === 'NAMA MURID' || h === 'NAMA SISWA');
    const jkIdx = headers.findIndex((h) => h === 'JK' || h === 'L/P');
    const kelasIdx = headers.findIndex((h) => h === 'KELAS');

    if (nisIdx === -1 || namaIdx === -1) {
      showToast('Header CSV wajib memiliki kolom NIS dan NAMA.', 'error');
      return;
    }

    const mergedMap = new Map(students.map((st) => [String(st.nis), st]));
    let importedCount = 0;

    for (let i = 1; i < lines.length; i++) {
      const cols = lines[i].split(delimiter).map((c) => c.trim());
      const nis = cols[nisIdx];
      const nama = cols[namaIdx];
      if (!nis || !nama) continue;

      const kelasVal =
        (kelasIdx !== -1 && cols[kelasIdx]) ||
        (selectedClass !== 'ALL' ? selectedClass : classes[0]?.namaKelas || '7A');
      const clsObj = classes.find((c) => c.namaKelas.toUpperCase() === kelasVal.toUpperCase());

      const nilaiObj = { ...(mergedMap.get(String(nis))?.nilai || {}) };
      subjects.forEach((subj) => {
        const colIdx = headers.findIndex((h) => h === subj.kodeMapel.toUpperCase());
        if (colIdx !== -1 && cols[colIdx] !== undefined && cols[colIdx] !== '') {
          const parsedNum = Number(cols[colIdx].replace(',', '.'));
          if (!Number.isNaN(parsedNum)) {
            nilaiObj[subj.kodeMapel] = Math.max(0, Math.min(100, parsedNum));
          }
        }
      });

      mergedMap.set(String(nis), {
        nis: String(nis),
        nisn: nisnIdx !== -1 ? cols[nisnIdx] || '' : '',
        nama,
        jk: jkIdx !== -1 && cols[jkIdx]?.toUpperCase().startsWith('P') ? 'P' : 'L',
        kelas: kelasVal.toUpperCase(),
        tingkat: clsObj?.tingkat || String(kelasVal).replace(/\D/g, '') || '7',
        nilai: nilaiObj,
      });
      importedCount += 1;
    }

    onUpdateStudents(Array.from(mergedMap.values()));
    setPasteCsvText('');
    setShowImportBox(false);
    showToast(`Berhasil mengimpor ${importedCount} data murid ke legger ${activeCategory?.nama}.`);
  };

  const handleCsvFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      parseCsvOrTsvText(String(evt.target?.result || ''));
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="space-y-6">
      {/* Header & Sub-Tab Controls */}
      <div className="no-print bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-extrabold text-slate-900">
            Workspace Wali Kelas — {activeCategory?.nama}
          </h2>
          <p className="text-xs text-slate-500">
            Kelola legger nilai kelas, impor CSV dari Excel, dan cetak Rapor Capaian Belajar Murid.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
            className="px-3 py-2 text-xs font-bold bg-slate-100 border border-slate-300 rounded-xl"
          >
            {assignedClasses.length !== 1 && (
              <option value="ALL">Semua Kelas ({analytics.students.length} Murid)</option>
            )}
            {assignedClasses.map((c) => (
              <option key={c.id} value={c.namaKelas}>
                Kelas {c.namaKelas}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => setActiveSubTab('legger')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold ${
              (activeSubTab || 'legger') === 'legger'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            1. Import & Input Legger
          </button>

          <button
            type="button"
            onClick={() => setActiveSubTab('rapor')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold ${
              activeSubTab === 'rapor'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            2. Cetak Rapor Capaian
          </button>

          <button
            type="button"
            onClick={() => setActiveSubTab('sertifikat')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold ${
              activeSubTab === 'sertifikat'
                ? 'bg-amber-600 text-white shadow-xs'
                : 'bg-amber-50 text-amber-900 border border-amber-200 hover:bg-amber-100'
            }`}
          >
            3. Cetak Sertifikat Prestasi
          </button>
        </div>
      </div>

      {/* TAB 1: IMPORT & INPUT LEGGER KELAS */}
      {(activeSubTab === 'legger' || !activeSubTab) && (
        <div className="space-y-5">
          {/* Toolbar Import CSV & Tambah Murid */}
          <div className="no-print bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {masterStudents.length > 0 && (
                  <button
                    type="button"
                    onClick={() =>
                      onSyncMasterStudents && onSyncMasterStudents([activeCategory.id])
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-extrabold shadow-2xs"
                  >
                    <Users className="w-4 h-4" />
                    <span>Tarik dari Master Siswa ({masterStudents.length})</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleDownloadCsvTemplate}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-bold"
                >
                  <Download className="w-4 h-4" />
                  <span>Unduh Template CSV</span>
                </button>

                <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer">
                  <Upload className="w-4 h-4" />
                  <span>Upload File CSV</span>
                  <input type="file" accept=".csv,.txt" onChange={handleCsvFileUpload} className="hidden" />
                </label>

                <button
                  type="button"
                  onClick={() => setShowImportBox((v) => !v)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold"
                >
                  <FileSpreadsheet className="w-4 h-4" />
                  <span>{showImportBox ? 'Tutup Paste Excel' : 'Paste Langsung dari Excel'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold"
                >
                  <Printer className="w-4 h-4" />
                  <span>Cetak Legger Kelas</span>
                </button>
              </div>

              <span className="text-xs font-bold text-slate-500">
                Total Ditampilkan: {filteredStudents.length} Murid
              </span>
            </div>

            {showImportBox && (
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                <p className="text-xs font-bold text-slate-700">
                  Salin (Copy) tabel dari Excel/Spreadsheet beserta baris header (NIS, NAMA, KELAS,{' '}
                  {subjects.map((s) => s.kodeMapel).join(', ')}) lalu tempel di bawah ini:
                </p>
                <textarea
                  rows={5}
                  value={pasteCsvText}
                  onChange={(e) => setPasteCsvText(e.target.value)}
                  placeholder="NIS	NISN	NAMA	JK	KELAS	PAI	PPKN	BIND	MTK..."
                  className="w-full p-3 text-xs font-mono bg-white border border-slate-300 rounded-xl"
                />
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => parseCsvOrTsvText(pasteCsvText)}
                    className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold"
                  >
                    Proses & Simpan ke Legger
                  </button>
                </div>
              </div>
            )}

            {/* Form Tambah 1 Murid Manual */}
            <form
              onSubmit={handleAddSingleStudent}
              className="grid grid-cols-2 sm:grid-cols-6 gap-2.5 pt-3 border-t border-slate-100"
            >
              <input
                type="text"
                placeholder="NIS *"
                value={newStudent.nis}
                onChange={(e) => setNewStudent({ ...newStudent, nis: e.target.value })}
                className="px-3 py-2 text-xs border border-slate-300 rounded-lg"
              />
              <input
                type="text"
                placeholder="NISN"
                value={newStudent.nisn}
                onChange={(e) => setNewStudent({ ...newStudent, nisn: e.target.value })}
                className="px-3 py-2 text-xs border border-slate-300 rounded-lg"
              />
              <input
                type="text"
                placeholder="Nama Lengkap Murid *"
                value={newStudent.nama}
                onChange={(e) => setNewStudent({ ...newStudent, nama: e.target.value })}
                className="col-span-2 sm:col-span-1 px-3 py-2 text-xs border border-slate-300 rounded-lg"
              />
              <select
                value={newStudent.jk}
                onChange={(e) => setNewStudent({ ...newStudent, jk: e.target.value })}
                className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg"
              >
                <option value="L">Laki-laki (L)</option>
                <option value="P">Perempuan (P)</option>
              </select>
              {classes.length > 0 ? (
                <select
                  value={newStudent.kelas}
                  onChange={(e) => setNewStudent({ ...newStudent, kelas: e.target.value })}
                  className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg"
                >
                  {classes.map((c) => (
                    <option key={c.id} value={c.namaKelas}>
                      Kelas {c.namaKelas}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type="text"
                  placeholder="Kelas (7A)"
                  value={newStudent.kelas}
                  onChange={(e) => setNewStudent({ ...newStudent, kelas: e.target.value.toUpperCase() })}
                  className="px-3 py-2 text-xs border border-slate-300 rounded-lg"
                />
              )}
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Tambah Murid</span>
              </button>
            </form>
          </div>

          {/* Tabel Legger Interaktif */}
          <div className="print-sheet bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden p-0 print:p-4">
            <OfficialSchoolHeader
              schoolProfile={schoolProfile}
              reportTitle={`LEGGER NILAI ${selectedClass !== 'ALL' ? `KELAS ${selectedClass}` : 'SEMUA KELAS'}`}
              reportSubtitle={`${activeCategory?.nama} • Tahun Ajaran ${activePeriod.tahunAjaran} Semester ${activePeriod.semester}`}
              printOnly={true}
            />
            {filteredStudents.length === 0 ? (
              <div className="p-10 text-center text-xs text-slate-500">
                Belum ada data murid pada kategori <strong>{activeCategory?.nama}</strong>. Silakan
                unggah CSV legger atau tambahkan murid secara manual.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-50 border-b border-slate-200 font-bold uppercase text-slate-600">
                    <tr>
                      <th className="py-3 px-3 sticky left-0 bg-slate-50 z-10">NIS</th>
                      <th className="py-3 px-3 min-w-[160px]">Nama Murid</th>
                      <th className="py-3 px-2 text-center">Kls</th>
                      {subjects.map((subj) => (
                        <th key={subj.kodeMapel} className="py-3 px-2 text-center">
                          {subj.kodeMapel}
                        </th>
                      ))}
                      <th className="py-3 px-3 text-center bg-indigo-50/70 text-indigo-900">Rata2</th>
                      <th className="py-3 px-2 text-center bg-amber-50/70 text-amber-900">Rank Kls</th>
                      <th className="py-3 px-2 text-center">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredStudents.map((st) => {
                      const isEditing = editingStudentNis === st.nis;
                      return (
                        <tr key={st.nis} className="hover:bg-slate-50/80">
                          <td className="py-2 px-3 font-mono sticky left-0 bg-white">
                            {isEditing ? (
                              <input
                                type="text"
                                value={editStudentForm.nis}
                                onChange={(e) => setEditStudentForm({ ...editStudentForm, nis: e.target.value })}
                                className="w-24 px-2 py-1 border border-slate-300 rounded font-mono"
                              />
                            ) : (
                              st.nis
                            )}
                          </td>
                          <td className="py-2 px-3 font-bold text-slate-900">
                            {isEditing ? (
                              <div className="flex flex-col gap-1">
                                <input
                                  type="text"
                                  value={editStudentForm.nama}
                                  onChange={(e) => setEditStudentForm({ ...editStudentForm, nama: e.target.value })}
                                  className="w-full px-2 py-1 border border-slate-300 rounded font-bold"
                                  placeholder="Nama Murid"
                                />
                                <div className="flex gap-1">
                                  <input
                                    type="text"
                                    value={editStudentForm.nisn}
                                    onChange={(e) => setEditStudentForm({ ...editStudentForm, nisn: e.target.value })}
                                    className="w-28 px-2 py-0.5 border border-slate-300 rounded text-[11px] font-mono"
                                    placeholder="NISN"
                                  />
                                  <select
                                    value={editStudentForm.jk}
                                    onChange={(e) => setEditStudentForm({ ...editStudentForm, jk: e.target.value })}
                                    className="px-1.5 py-0.5 border border-slate-300 rounded text-[11px]"
                                  >
                                    <option value="L">L</option>
                                    <option value="P">P</option>
                                  </select>
                                </div>
                              </div>
                            ) : (
                              st.nama
                            )}
                          </td>
                          <td className="py-2 px-2 text-center font-semibold">
                            {isEditing ? (
                              classes.length > 0 ? (
                                <select
                                  value={editStudentForm.kelas}
                                  onChange={(e) => setEditStudentForm({ ...editStudentForm, kelas: e.target.value })}
                                  className="px-2 py-1 border border-slate-300 rounded font-bold"
                                >
                                  {classes.map((c) => (
                                    <option key={c.id} value={c.namaKelas}>
                                      {c.namaKelas}
                                    </option>
                                  ))}
                                </select>
                              ) : (
                                <input
                                  type="text"
                                  value={editStudentForm.kelas}
                                  onChange={(e) =>
                                    setEditStudentForm({ ...editStudentForm, kelas: e.target.value.toUpperCase() })
                                  }
                                  className="w-16 px-2 py-1 border border-slate-300 rounded text-center uppercase"
                                />
                              )
                            ) : (
                              st.kelas
                            )}
                          </td>
                          {subjects.map((subj) => {
                            const val = st.nilai?.[subj.kodeMapel] ?? '';
                            const kktp = Number(kktpMap?.[st.tingkat]?.[subj.kodeMapel] ?? 75);
                            const isBelow = val !== '' && Number(val) < kktp;
                            return (
                              <td key={subj.kodeMapel} className="py-1.5 px-1.5 text-center">
                                <input
                                  type="number"
                                  min="0"
                                  max="100"
                                  value={val}
                                  onChange={(e) =>
                                    handleScoreCellChange(st.nis, subj.kodeMapel, e.target.value)
                                  }
                                  className={`w-14 text-center py-1 px-1 rounded border font-bold ${
                                    isBelow
                                      ? 'border-rose-300 bg-rose-50 text-rose-700'
                                      : 'border-slate-200 bg-white text-slate-800'
                                  }`}
                                />
                              </td>
                            );
                          })}
                          <td className="py-2 px-3 text-center font-extrabold text-indigo-700 bg-indigo-50/40">
                            {st.rataRata}
                          </td>
                          <td className="py-2 px-2 text-center font-extrabold text-amber-700 bg-amber-50/40">
                            #{st.peringkatRataKelas}
                          </td>
                          <td className="py-2 px-2 text-center whitespace-nowrap">
                            {isEditing ? (
                              <div className="inline-flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => handleSaveEditStudent(st.nis)}
                                  className="p-1 text-emerald-600 hover:bg-emerald-50 rounded"
                                  title="Simpan Biodata"
                                >
                                  <Check className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setEditingStudentNis(null)}
                                  className="p-1 text-slate-500 hover:bg-slate-100 rounded"
                                  title="Batal"
                                >
                                  <X className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            ) : (
                              <div className="inline-flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => handleStartEditStudent(st)}
                                  className="p-1 text-indigo-600 hover:bg-indigo-50 rounded"
                                  title="Edit Biodata Murid"
                                >
                                  <Edit3 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteStudent(st.nis)}
                                  className="p-1 text-rose-600 hover:bg-rose-50 rounded"
                                  title="Hapus Murid"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
            <OfficialSignatureBlock
              schoolProfile={schoolProfile}
              rightRoleLabel={
                selectedClass !== 'ALL' ? `Wali Kelas ${selectedClass}` : 'Wali Kelas / Koordinator'
              }
              rightPersonName={
                selectedClass !== 'ALL'
                  ? classes.find((c) => c.namaKelas === selectedClass)?.waliKelasNama ||
                    authSession?.nama ||
                    ''
                  : authSession?.nama || ''
              }
              rightPersonNip={
                selectedClass !== 'ALL'
                  ? classes.find((c) => c.namaKelas === selectedClass)?.waliKelasNip ||
                    authSession?.nip ||
                    ''
                  : authSession?.nip || ''
              }
              printOnly={true}
            />
          </div>
        </div>
      )}

      {/* TAB 2: CETAK RAPOR CAPAIAN BELAJAR MURID */}
      {activeSubTab === 'rapor' && (
        <div className="space-y-5">
          <style>{`
            @media print {
              @page { size: A4 ${printOrientation}; margin: ${printOrientation === 'landscape' ? '10mm 12mm' : '12mm 14mm'}; }
            }
          `}</style>
          <div className="no-print bg-white rounded-2xl border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2">
                <label className="text-xs font-bold text-slate-600">Pilih Murid:</label>
                <select
                  value={activeRaporStudent?.nis || ''}
                  onChange={(e) => setSelectedStudentNis(e.target.value)}
                  className="px-3 py-2 text-xs font-bold bg-slate-50 border border-slate-300 rounded-xl"
                >
                  {filteredStudents.map((st) => (
                    <option key={st.nis} value={st.nis}>
                      {st.nis} — {st.nama} (Kelas {st.kelas})
                    </option>
                  ))}
                </select>
              </div>

              {/* Pilihan Orientasi Kertas Cetak: Portrait / Landscape */}
              <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
                <span className="text-[11px] font-bold text-slate-500 px-2">Orientasi:</span>
                <button
                  type="button"
                  onClick={() => setPrintOrientation('portrait')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                    printOrientation === 'portrait'
                      ? 'bg-indigo-600 text-white shadow-2xs'
                      : 'text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  Portrait
                </button>
                <button
                  type="button"
                  onClick={() => setPrintOrientation('landscape')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                    printOrientation === 'landscape'
                      ? 'bg-indigo-600 text-white shadow-2xs'
                      : 'text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  Landscape
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold"
            >
              <Printer className="w-4 h-4" />
              <span>
                Cetak Rapor Capaian ({printOrientation === 'landscape' ? 'Landscape' : 'Portrait'})
              </span>
            </button>
          </div>

          {activeRaporStudent ? (
            <div className="print-sheet bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-2xs space-y-6">
              {/* Kop Surat Resmi Sekolah dengan Logo Pemda & Sekolah */}
              <OfficialSchoolHeader
                schoolProfile={schoolProfile}
                reportTitle="LAPORAN ANALISIS CAPAIAN HASIL BELAJAR MURID"
                reportSubtitle={`${activeCategory?.nama} • Tahun Ajaran ${activePeriod.tahunAjaran} Semester ${activePeriod.semester}`}
                printOnly={false}
              />

              {/* Identitas Murid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs bg-slate-50 p-4 rounded-xl border border-slate-200">
                <div>
                  <p>
                    <span className="text-slate-500 inline-block w-28">Nama Murid</span>:{' '}
                    <strong>{activeRaporStudent.nama}</strong>
                  </p>
                  <p className="mt-1">
                    <span className="text-slate-500 inline-block w-28">NIS / NISN</span>:{' '}
                    <strong>
                      {activeRaporStudent.nis} / {activeRaporStudent.nisn || '-'}
                    </strong>
                  </p>
                </div>
                <div>
                  <p>
                    <span className="text-slate-500 inline-block w-28">Kelas / Tingkat</span>:{' '}
                    <strong>
                      {activeRaporStudent.kelas} (Tingkat {activeRaporStudent.tingkat})
                    </strong>
                  </p>
                  <p className="mt-1">
                    <span className="text-slate-500 inline-block w-28">Peringkat</span>:{' '}
                    <strong>
                      #{activeRaporStudent.peringkatRataKelas} di Kelas | #
                      {activeRaporStudent.peringkatRataTingkatan} Paralel Tingkat
                    </strong>
                  </p>
                </div>
              </div>

              {/* Tabel Nilai Rapor */}
              <div className="overflow-x-auto">
                <table className="w-full text-xs border-collapse border border-slate-300">
                  <thead>
                    <tr className="bg-slate-100 text-slate-800 font-bold">
                      <th className="border border-slate-300 py-2 px-2.5 text-center w-9">No</th>
                      <th className="border border-slate-300 py-2 px-3 text-left">Mata Pelajaran</th>
                      <th className="border border-slate-300 py-2 px-2 text-center w-14">KKTP</th>
                      <th className="border border-slate-300 py-2 px-2 text-center w-14">Nilai</th>
                      <th className="border border-slate-300 py-2 px-2 text-center w-16 bg-emerald-50/70 text-emerald-900">
                        Rata Kls
                      </th>
                      <th className="border border-slate-300 py-2 px-2 text-center w-16 bg-sky-50/70 text-sky-900">
                        Rata Tkt
                      </th>
                      <th className="border border-slate-300 py-2 px-2.5 text-center w-24">
                        Keterangan
                      </th>
                      <th className="border border-slate-300 py-2 px-2 text-center w-16">Rank Kls</th>
                      <th className="border border-slate-300 py-2 px-2 text-center w-16">Rank Tkt</th>
                    </tr>
                  </thead>
                  <tbody>
                    {subjects.map((subj, idx) => {
                      const nilai = Number(activeRaporStudent.nilai?.[subj.kodeMapel] ?? 0);
                      const stat = analytics.subjectAnalytics.find(
                        (a) => a.kodeMapel === subj.kodeMapel
                      );
                      const kelasStat = stat?.perKelasStats?.find(
                        (k) => k.kelas === activeRaporStudent.kelas
                      );
                      const tingkatStat = stat?.perTingkatStats?.find(
                        (t) => t.tingkat === activeRaporStudent.tingkat
                      );
                      const kktp = Number(
                        kktpMap?.[activeRaporStudent.tingkat]?.[subj.kodeMapel] ?? 75
                      );
                      const tuntas = nilai >= kktp;
                      return (
                        <tr key={subj.kodeMapel}>
                          <td className="border border-slate-300 py-2 px-2.5 text-center">{idx + 1}</td>
                          <td className="border border-slate-300 py-2 px-3 font-medium">
                            {subj.namaMapel}
                          </td>
                          <td className="border border-slate-300 py-2 px-2 text-center">{kktp}</td>
                          <td className="border border-slate-300 py-2 px-2 text-center font-bold">
                            {nilai}
                          </td>
                          <td className="border border-slate-300 py-2 px-2 text-center font-semibold text-emerald-800 bg-emerald-50/30">
                            {kelasStat?.rataRata ?? '-'}
                          </td>
                          <td className="border border-slate-300 py-2 px-2 text-center font-semibold text-sky-800 bg-sky-50/30">
                            {tingkatStat?.rataRata ?? '-'}
                          </td>
                          <td className="border border-slate-300 py-2 px-2.5 text-center font-semibold">
                            {tuntas ? 'Tuntas' : 'Belum Tuntas'}
                          </td>
                          <td className="border border-slate-300 py-2 px-2 text-center">
                            #{activeRaporStudent.peringkatMapelKelas?.[subj.kodeMapel]}
                          </td>
                          <td className="border border-slate-300 py-2 px-2 text-center">
                            #{activeRaporStudent.peringkatMapelTingkatan?.[subj.kodeMapel]}
                          </td>
                        </tr>
                      );
                    })}
                    <tr className="bg-slate-100 font-extrabold">
                      <td colSpan={3} className="border border-slate-300 py-2.5 px-3 text-right">
                        Rata-Rata Nilai Seluruh Mata Pelajaran
                      </td>
                      <td className="border border-slate-300 py-2.5 px-2 text-center text-indigo-700">
                        {activeRaporStudent.rataRata}
                      </td>
                      <td className="border border-slate-300 py-2.5 px-2 text-center text-emerald-800">
                        {raporOverallComparison.avgKelas}
                      </td>
                      <td className="border border-slate-300 py-2.5 px-2 text-center text-sky-800">
                        {raporOverallComparison.avgTingkat}
                      </td>
                      <td colSpan={3} className="border border-slate-300 py-2.5 px-2.5 text-left">
                        Tuntas {activeRaporStudent.jumlahTuntasMapel}/{subjects.length} Mapel (Total:{' '}
                        {activeRaporStudent.totalNilai})
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Grafik Capaian Belajar Murid vs Rata-Rata Kelas, Paralel Tingkat & KKTP pada Rapor Cetak */}
              <PrintSubjectComparisonChart
                title={`GRAFIK CAPAIAN NILAI MURID VS RATA-RATA KELAS ${activeRaporStudent.kelas} & PARALEL TINGKAT ${activeRaporStudent.tingkat}`}
                primaryLabel="Nilai Murid"
                items={subjects.map((subj) => {
                  const stat = analytics.subjectAnalytics.find((a) => a.kodeMapel === subj.kodeMapel);
                  const kelasStat = stat?.perKelasStats?.find(
                    (k) => k.kelas === activeRaporStudent.kelas
                  );
                  const tingkatStat = stat?.perTingkatStats?.find(
                    (t) => t.tingkat === activeRaporStudent.tingkat
                  );
                  return {
                    label: subj.kodeMapel,
                    nilai: Number(activeRaporStudent.nilai?.[subj.kodeMapel] ?? 0),
                    rataKelas: kelasStat?.rataRata ?? 0,
                    rataTingkat: tingkatStat?.rataRata ?? 0,
                    kktp: Number(kktpMap?.[activeRaporStudent.tingkat]?.[subj.kodeMapel] ?? 75),
                  };
                })}
              />

              {/* Tanda Tangan Wali Kelas & Kepala Sekolah */}
              <OfficialSignatureBlock
                schoolProfile={schoolProfile}
                rightRoleLabel={`Wali Kelas ${activeRaporStudent.kelas}`}
                rightPersonName={activeClassObj?.waliKelasNama || ''}
                rightPersonNip={activeClassObj?.waliKelasNip || ''}
                printOnly={false}
              />
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-xs text-slate-500">
              Belum ada data murid untuk dicetak rapornya.
            </div>
          )}
        </div>
      )}

      {/* TAB 3: CETAK SERTIFIKAT APRESIASI HASIL BELAJAR (KELAS, ROMBEL/TINGKAT, SEKOLAH) */}
      {activeSubTab === 'sertifikat' && (
        <SertifikatPrestasiView
          schoolProfile={schoolProfile}
          activePeriod={activePeriod}
          activeCategory={activeCategory}
          classes={assignedClasses}
          allClasses={classes}
          subjects={subjects}
          analytics={analytics}
          defaultClass={selectedClass !== 'ALL' ? selectedClass : assignedClasses[0]?.namaKelas || 'ALL'}
        />
      )}
    </div>
  );
}

// ============================================================================
// KOMPONEN BARCODE VERIFIKASI SVG & CETAK SERTIFIKAT APRESIASI HASIL BELAJAR
// ============================================================================
function VerificationBarcodeSvg({ codeText = 'SIM-AHBM-2026' }) {
  const bars = useMemo(() => {
    const clean = String(codeText || 'SIM-AHBM');
    const widths = [];
    for (let i = 0; i < clean.length; i++) {
      const code = clean.charCodeAt(i);
      widths.push((code % 3) + 1, ((code >> 2) % 2) + 1, ((code >> 4) % 3) + 1);
    }
    return widths.slice(0, 46);
  }, [codeText]);

  let cursorX = 4;
  return (
    <div className="inline-flex flex-col items-center">
      <svg width="156" height="36" viewBox="0 0 156 36" className="block">
        <rect x="0" y="0" width="156" height="36" fill="#ffffff" />
        {bars.map((w, idx) => {
          const x = cursorX;
          cursorX += w + 1.5;
          if (x > 150) return null;
          return (
            <rect
              key={idx}
              x={x}
              y={3}
              width={w}
              height={28}
              fill={idx % 2 === 0 ? '#0f172a' : '#334155'}
            />
          );
        })}
      </svg>
      <span className="text-[8.5pt] font-mono font-bold tracking-wider text-slate-700 mt-0.5">
        {codeText}
      </span>
    </div>
  );
}

function SertifikatPrestasiView({
  schoolProfile,
  activePeriod,
  activeCategory,
  classes = [],
  allClasses = [],
  subjects = [],
  analytics,
  defaultClass = 'ALL',
}) {
  const [scope, setScope] = useState('KELAS'); // KELAS | TINGKAT | SEKOLAH
  const [selectedClass, setSelectedClass] = useState(
    defaultClass !== 'ALL' ? defaultClass : classes[0]?.namaKelas || 'ALL'
  );
  const [selectedTingkat, setSelectedTingkat] = useState('7');
  const [rankLimit, setRankLimit] = useState('3'); // 3 | 5 | 10 | ALL | SINGLE
  const [singleStudentNis, setSingleStudentNis] = useState('');
  const [designStyle, setDesignStyle] = useState('AUTO'); // AUTO | EMERALD | ROYAL | GOLD

  const availableTingkats = useMemo(() => {
    const setTkt = new Set(allClasses.map((c) => String(c.tingkat)));
    return setTkt.size > 0 ? Array.from(setTkt).sort() : ['7', '8', '9'];
  }, [allClasses]);

  const activeDesignTheme = useMemo(() => {
    const resolved =
      designStyle !== 'AUTO'
        ? designStyle
        : scope === 'KELAS'
        ? 'EMERALD'
        : scope === 'TINGKAT'
        ? 'ROYAL'
        : 'GOLD';

    if (resolved === 'EMERALD') {
      return {
        id: 'EMERALD',
        outerBorder: 'border-emerald-800',
        innerBorder: 'border-emerald-500',
        bgGradient: 'bg-gradient-to-br from-emerald-50/60 via-white to-teal-50/50',
        badgeBg: 'bg-emerald-800 text-white',
        accentText: 'text-emerald-900',
        nameUnderline: 'border-emerald-700',
        cardBg: 'bg-emerald-50/90 border-emerald-300',
        scopeTitle: 'SERTIFIKAT PENGHARGAAN PRESTASI KELAS',
      };
    }
    if (resolved === 'ROYAL') {
      return {
        id: 'ROYAL',
        outerBorder: 'border-indigo-900',
        innerBorder: 'border-sky-500',
        bgGradient: 'bg-gradient-to-br from-indigo-50/60 via-white to-sky-50/60',
        badgeBg: 'bg-indigo-900 text-white',
        accentText: 'text-indigo-950',
        nameUnderline: 'border-indigo-700',
        cardBg: 'bg-indigo-50/90 border-indigo-300',
        scopeTitle: 'SERTIFIKAT PENGHARGAAN PRESTASI PARALEL TINGKATAN',
      };
    }
    return {
      id: 'GOLD',
      outerBorder: 'border-amber-800',
      innerBorder: 'border-amber-500',
      bgGradient: 'bg-gradient-to-br from-amber-50/70 via-white to-yellow-50/60',
      badgeBg: 'bg-amber-800 text-amber-50',
      accentText: 'text-amber-950',
      nameUnderline: 'border-amber-700',
      cardBg: 'bg-amber-50/95 border-amber-400',
      scopeTitle: 'SERTIFIKAT PENGHARGAAN PRESTASI UTAMA SEKOLAH',
    };
  }, [designStyle, scope]);

  const scopedStudents = useMemo(() => {
    let list = [...analytics.students];
    if (scope === 'KELAS') {
      if (selectedClass !== 'ALL') {
        list = list.filter((s) => s.kelas === selectedClass);
      }
      list.sort((a, b) => Number(a.peringkatRataKelas) - Number(b.peringkatRataKelas));
    } else if (scope === 'TINGKAT') {
      list = list.filter((s) => String(s.tingkat) === String(selectedTingkat));
      list.sort((a, b) => Number(a.peringkatRataTingkatan) - Number(b.peringkatRataTingkatan));
    } else {
      list.sort((a, b) => Number(a.peringkatRataSekolah) - Number(b.peringkatRataSekolah));
    }
    return list;
  }, [analytics.students, scope, selectedClass, selectedTingkat]);

  const certificatesToRender = useMemo(() => {
    if (rankLimit === 'SINGLE') {
      const found = scopedStudents.find((s) => String(s.nis) === String(singleStudentNis));
      return found ? [found] : scopedStudents.slice(0, 1);
    }
    if (rankLimit === 'ALL') return scopedStudents;
    const maxRank = Number(rankLimit) || 3;
    return scopedStudents.filter((st) => {
      const r =
        scope === 'KELAS'
          ? Number(st.peringkatRataKelas)
          : scope === 'TINGKAT'
          ? Number(st.peringkatRataTingkatan)
          : Number(st.peringkatRataSekolah);
      return r >= 1 && r <= maxRank;
    });
  }, [scopedStudents, rankLimit, singleStudentNis, scope]);

  const getPredikatApresiasi = (avg) => {
    const num = Number(avg) || 0;
    if (num >= 90) return 'Sangat Memuaskan (Cum Laude)';
    if (num >= 83) return 'Sangat Baik';
    if (num >= 75) return 'Baik';
    return 'Cukup';
  };

  return (
    <div className="space-y-6">
      <style>{`
        @media print {
          @page { size: A4 landscape; margin: 8mm 10mm; }
          .cert-page {
            page-break-after: always;
            break-after: page;
            box-shadow: none !important;
            margin: 0 !important;
            width: 100% !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          .cert-page:last-child {
            page-break-after: auto;
            break-after: auto;
          }
        }
      `}</style>

      {/* Panel Kontrol Filter Sertifikat */}
      <div className="no-print bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-extrabold text-slate-900">
              Cetak Sertifikat Apresiasi Hasil Belajar Murid
            </h3>
            <p className="text-xs text-slate-500">
              Terbitkan sertifikat penghargaan resmi berdasarkan peringkat pada lingkup{' '}
              <strong>Kelas</strong>, <strong>Tingkatan Paralel</strong>, atau{' '}
              <strong>Satu Sekolah</strong> lengkap dengan Nomor Sertifikat, Barcode, TTD & Stempel.
            </p>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            disabled={certificatesToRender.length === 0}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 disabled:opacity-50 text-white text-xs font-extrabold shadow-xs cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Cetak {certificatesToRender.length} Sertifikat (A4 Landscape)</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-3 border-t border-slate-100">
          {/* 1. Lingkup Peringkat */}
          <div>
            <label className="block text-[11px] font-bold text-slate-600 mb-1">
              1. Lingkup Peringkat
            </label>
            <select
              value={scope}
              onChange={(e) => setScope(e.target.value)}
              className="w-full px-3 py-2 text-xs font-bold bg-slate-50 border border-slate-300 rounded-xl"
            >
              <option value="KELAS">Lingkup 1 Kelas / Rombel</option>
              <option value="TINGKAT">Lingkup 1 Tingkatan Paralel</option>
              <option value="SEKOLAH">Lingkup 1 Sekolah (Umum)</option>
            </select>
          </div>

          {/* 2. Filter Kelas / Tingkat */}
          {scope === 'KELAS' && (
            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">
                2. Pilih Kelas / Rombel
              </label>
              <select
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="w-full px-3 py-2 text-xs font-bold bg-slate-50 border border-slate-300 rounded-xl"
              >
                {classes.length > 1 && <option value="ALL">Semua Kelas Ampuan</option>}
                {classes.map((c) => (
                  <option key={c.id} value={c.namaKelas}>
                    Kelas {c.namaKelas}
                  </option>
                ))}
              </select>
            </div>
          )}

          {scope === 'TINGKAT' && (
            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">
                2. Pilih Tingkatan Kelas
              </label>
              <select
                value={selectedTingkat}
                onChange={(e) => setSelectedTingkat(e.target.value)}
                className="w-full px-3 py-2 text-xs font-bold bg-slate-50 border border-slate-300 rounded-xl"
              >
                {availableTingkats.map((t) => (
                  <option key={t} value={t}>
                    Tingkat {t} (Paralel)
                  </option>
                ))}
              </select>
            </div>
          )}

          {scope === 'SEKOLAH' && (
            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">
                2. Cakupan Peserta
              </label>
              <div className="px-3 py-2 text-xs font-bold bg-amber-50 text-amber-900 border border-amber-200 rounded-xl">
                Seluruh Murid ({analytics.students.length} Siswa)
              </div>
            </div>
          )}

          {/* 3. Batas Peringkat Apresiasi */}
          <div>
            <label className="block text-[11px] font-bold text-slate-600 mb-1">
              3. Filter Peringkat / Murid
            </label>
            <select
              value={rankLimit}
              onChange={(e) => setRankLimit(e.target.value)}
              className="w-full px-3 py-2 text-xs font-bold bg-slate-50 border border-slate-300 rounded-xl"
            >
              <option value="3">Peringkat 1 – 3 Terbaik</option>
              <option value="5">Peringkat 1 – 5 Terbaik</option>
              <option value="10">Peringkat 1 – 10 Terbaik</option>
              <option value="ALL">Semua Murid ({scopedStudents.length})</option>
              <option value="SINGLE">Pilih 1 Murid Tertentu</option>
            </select>
          </div>

          {/* 4. Pilih Murid jika SINGLE */}
          {rankLimit === 'SINGLE' ? (
            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">
                4. Nama Murid
              </label>
              <select
                value={singleStudentNis || scopedStudents[0]?.nis || ''}
                onChange={(e) => setSingleStudentNis(e.target.value)}
                className="w-full px-3 py-2 text-xs font-bold bg-slate-50 border border-slate-300 rounded-xl"
              >
                {scopedStudents.map((st) => (
                  <option key={st.nis} value={st.nis}>
                    {st.nama} ({st.kelas})
                  </option>
                ))}
              </select>
            </div>
          ) : (
            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">
                4. Total Sertifikat Siap Cetak
              </label>
              <div className="px-3 py-2 text-xs font-extrabold bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-xl">
                {certificatesToRender.length} Lembar Sertifikat
              </div>
            </div>
          )}

          {/* 5. Tema & Layout Sertifikat */}
          <div>
            <label className="block text-[11px] font-bold text-slate-600 mb-1">
              5. Tema & Layout Sertifikat
            </label>
            <select
              value={designStyle}
              onChange={(e) => setDesignStyle(e.target.value)}
              className="w-full px-3 py-2 text-xs font-bold bg-slate-50 border border-slate-300 rounded-xl"
            >
              <option value="AUTO">Otomatis Sesuai Jenjang</option>
              <option value="EMERALD">Hijau Zamrud (Kelas)</option>
              <option value="ROYAL">Biru Royal (Paralel Tingkat)</option>
              <option value="GOLD">Emas Prestige (Sekolah)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Preview & Lembaran Cetak Sertifikat */}
      {certificatesToRender.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-xs text-slate-500">
          Belum ada data nilai murid untuk diterbitkan sertifikat pada filter yang dipilih.
        </div>
      ) : (
        <div className="space-y-8">
          {certificatesToRender.map((st, idx) => {
            const rankNum =
              scope === 'KELAS'
                ? st.peringkatRataKelas
                : scope === 'TINGKAT'
                ? st.peringkatRataTingkatan
                : st.peringkatRataSekolah;

            const totalScopeCount =
              scope === 'KELAS'
                ? st.totalSiswaKelas
                : scope === 'TINGKAT'
                ? st.totalSiswaTingkatan
                : st.totalSiswaSekolah;

            const scopeDescription =
              scope === 'KELAS'
                ? `Lingkup Kelas ${st.kelas}`
                : scope === 'TINGKAT'
                ? `Lingkup Paralel Tingkat ${st.tingkat}`
                : 'Lingkup Satu Sekolah';

            const certNumber = `${
              schoolProfile.nomorSertifikatPrefix || '421.3/SERT-AHBM'
            }/${activeCategory?.kode || 'NILAI'}/${String(idx + 1).padStart(3, '0')}/${st.nis}`;

            const barcodeCode = `${st.nis}-${activeCategory?.kode || 'AHBM'}-R${rankNum}`;

            return (
              <div
                key={`${st.nis}-${scope}`}
                className={`cert-page ${activeDesignTheme.bgGradient} rounded-2xl border-4 ${activeDesignTheme.outerBorder} p-2.5 shadow-md`}
              >
                <div
                  className={`border-2 ${activeDesignTheme.innerBorder} rounded-xl px-6 py-5 sm:px-10 sm:py-7 flex flex-col justify-between min-h-[540px] relative`}
                >
                  {/* Header Kop Sekolah */}
                  <div className="flex items-center justify-between gap-4 border-b-2 border-slate-800 pb-3">
                    <div className="w-16 h-16 flex items-center justify-center shrink-0">
                      {schoolProfile.logoPemdaUrl ? (
                        <img
                          src={schoolProfile.logoPemdaUrl}
                          alt="Logo Pemda"
                          className="max-h-16 w-auto object-contain"
                        />
                      ) : (
                        <div className="w-14 h-14 rounded-full border border-dashed border-slate-400 flex items-center justify-center text-[9px] text-slate-400 text-center">
                          Logo Pemda
                        </div>
                      )}
                    </div>

                    <div className="text-center flex-1">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-700">
                        {schoolProfile.namaPemda || 'PEMERINTAH KABUPATEN / KOTA'}
                      </p>
                      <p className="text-xs font-extrabold uppercase text-slate-800">
                        {schoolProfile.namaDinas || 'DINAS PENDIDIKAN'}
                      </p>
                      <h4 className="text-lg sm:text-xl font-black uppercase text-slate-950 tracking-tight">
                        {schoolProfile.namaSekolah || 'NAMA SEKOLAH'}
                      </h4>
                      <p className="text-[10px] text-slate-600">
                        NPSN: {schoolProfile.npsn || '-'} • Telp: {schoolProfile.noTelp || '-'} •
                        Email: {schoolProfile.email || '-'}
                      </p>
                    </div>

                    <div className="w-16 h-16 flex items-center justify-center shrink-0">
                      {schoolProfile.logoSekolahUrl ? (
                        <img
                          src={schoolProfile.logoSekolahUrl}
                          alt="Logo Sekolah"
                          className="max-h-16 w-auto object-contain"
                        />
                      ) : (
                        <div className="w-14 h-14 rounded-full border border-dashed border-slate-400 flex items-center justify-center text-[9px] text-slate-400 text-center">
                          Logo Sekolah
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Judul Sertifikat & Nomor */}
                  <div className="text-center my-4 space-y-1">
                    <span
                      className={`inline-block px-4 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest ${activeDesignTheme.badgeBg}`}
                    >
                      {activeDesignTheme.scopeTitle}
                    </span>
                    <h2
                      className={`text-2xl sm:text-3xl font-black tracking-wide uppercase ${activeDesignTheme.accentText}`}
                    >
                      SERTIFIKAT HASIL BELAJAR
                    </h2>
                    <p className="text-xs font-mono font-bold text-slate-700">
                      Nomor: {certNumber}
                    </p>
                  </div>

                  {/* Isi Penghargaan */}
                  <div className="text-center space-y-3 my-2">
                    <p className="text-xs sm:text-sm text-slate-700">
                      Diberikan sebagai bentuk apresiasi atas ketekunan dan capaian proses belajar
                      kepada:
                    </p>

                    <div className="inline-block px-8 pb-1 border-b-2 border-dashed border-slate-400">
                      <p
                        className={`text-xl sm:text-2xl font-black uppercase tracking-wide ${activeDesignTheme.accentText}`}
                      >
                        {st.nama}
                      </p>
                    </div>

                    <p className="text-xs font-semibold text-slate-700">
                      NIS: <span className="font-mono font-bold">{st.nis}</span> • NISN:{' '}
                      <span className="font-mono font-bold">{st.nisn || '-'}</span> • Kelas:{' '}
                      <span className="font-bold">{st.kelas}</span> (Tingkat {st.tingkat})
                    </p>

                    <p className="text-xs sm:text-sm text-slate-800 max-w-2xl mx-auto leading-relaxed">
                      Atas keberhasilannya meraih capaian akademik pada evaluasi{' '}
                      <strong>{activeCategory?.nama}</strong> Tahun Pelajaran{' '}
                      <strong>{activePeriod.tahunAjaran}</strong> Semester{' '}
                      <strong>{activePeriod.semester}</strong> dengan rincian capaian sebagai
                      berikut:
                    </p>

                    {/* Kotak Metrik Capaian Sesuai Layout Lingkup */}
                    <div className="grid grid-cols-3 gap-3 max-w-2xl mx-auto pt-1">
                      <div className={`p-3 rounded-xl border ${activeDesignTheme.cardBg}`}>
                        <p className="text-[10px] font-bold uppercase text-slate-600">
                          Peringkat ({scopeDescription})
                        </p>
                        <p className={`text-xl font-black mt-0.5 ${activeDesignTheme.accentText}`}>
                          Peringkat #{rankNum}
                        </p>
                        <p className="text-[10px] text-slate-600">
                          dari {totalScopeCount} Peserta Didik
                        </p>
                      </div>

                      <div className={`p-3 rounded-xl border ${activeDesignTheme.cardBg}`}>
                        <p className="text-[10px] font-bold uppercase text-slate-600">
                          Rata-Rata Nilai
                        </p>
                        <p className={`text-xl font-black mt-0.5 ${activeDesignTheme.accentText}`}>
                          {st.rataRata}
                        </p>
                        <p className="text-[10px] text-slate-600">
                          Tuntas {st.jumlahTuntasMapel}/{subjects.length} Mapel
                        </p>
                      </div>

                      <div className={`p-3 rounded-xl border ${activeDesignTheme.cardBg}`}>
                        <p className="text-[10px] font-bold uppercase text-slate-600">
                          Predikat Apresiasi
                        </p>
                        <p className={`text-sm font-black mt-1.5 ${activeDesignTheme.accentText}`}>
                          {getPredikatApresiasi(st.rataRata)}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Footer: Barcode Verifikasi (Kiri) & Pengesahan Kepala Sekolah + Stempel (Kanan) */}
                  <div className="flex items-end justify-between gap-6 pt-5 mt-3 border-t border-slate-200">
                    <div className="text-left space-y-1">
                      <VerificationBarcodeSvg codeText={barcodeCode} />
                      <p className="text-[9.5px] text-slate-500">
                        Dokumen sah diterbitkan oleh SIM-AHBM{' '}
                        {schoolProfile.namaSekolah || 'Sekolah'}
                      </p>
                    </div>

                    <div className="text-center text-xs text-slate-900 relative min-w-[240px]">
                      <p>
                        {schoolProfile.tempatCetak || 'Tempat Cetak'},{' '}
                        {schoolProfile.tanggalCetak || 'Tanggal Cetak'}
                      </p>
                      <p className="font-bold">Kepala Sekolah,</p>

                      {/* Area Tanda Tangan & Stempel Tumpang Tindih */}
                      <div className="relative h-20 flex items-center justify-center my-1">
                        {schoolProfile.stempelSekolahUrl && (
                          <img
                            src={schoolProfile.stempelSekolahUrl}
                            alt="Stempel Sekolah"
                            className="h-20 w-auto object-contain opacity-85 -ml-16 pointer-events-none select-none"
                          />
                        )}
                        {schoolProfile.ttdKepalaSekolahUrl && (
                          <img
                            src={schoolProfile.ttdKepalaSekolahUrl}
                            alt="Tanda Tangan Kepala Sekolah"
                            className="h-16 w-auto object-contain relative z-10"
                          />
                        )}
                      </div>

                      <p className="font-extrabold underline">
                        {schoolProfile.kepalaSekolahNama ||
                          '...........................................'}
                      </p>
                      <p>NIP. {schoolProfile.kepalaSekolahNip || '-'}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// MODULE 4: GURU MATA PELAJARAN (INPUT NILAI PER MAPEL & ANALISIS MUTU KKTP)
// ============================================================================
function GuruMapelView({
  schoolProfile,
  activePeriod,
  activeCategory,
  classes,
  subjects,
  teacherMappings = [],
  kktpMap,
  students,
  analytics,
  onUpdateStudents,
  authSession,
  showToast,
}) {
  const myMappings = useMemo(() => {
    if (!authSession || authSession.role !== 'guru') return teacherMappings;
    return teacherMappings.filter(
      (m) =>
        (authSession.id && m.teacherAccountId === authSession.id) ||
        (m.teacherName && m.teacherName.toLowerCase() === authSession.nama?.toLowerCase())
    );
  }, [teacherMappings, authSession]);

  const availableSubjects = useMemo(() => {
    if (myMappings.length === 0) return subjects;
    const allowedCodes = new Set(myMappings.map((m) => m.subjectCode));
    const filtered = subjects.filter((s) => allowedCodes.has(s.kodeMapel));
    return filtered.length > 0 ? filtered : subjects;
  }, [subjects, myMappings]);

  const [selectedSubjectCode, setSelectedSubjectCode] = useState(
    availableSubjects[0]?.kodeMapel || 'MTK'
  );
  const [selectedClassFilter, setSelectedClassFilter] = useState('ALL');

  useEffect(() => {
    if (
      availableSubjects.length > 0 &&
      !availableSubjects.some((s) => s.kodeMapel === selectedSubjectCode)
    ) {
      setSelectedSubjectCode(availableSubjects[0].kodeMapel);
    }
  }, [availableSubjects, selectedSubjectCode]);

  const availableClasses = useMemo(() => {
    if (myMappings.length === 0) return classes;
    const allowedClassNames = new Set(
      myMappings
        .filter((m) => m.subjectCode === selectedSubjectCode)
        .map((m) => m.className)
    );
    const filtered = classes.filter((c) => allowedClassNames.has(c.namaKelas));
    return filtered.length > 0 ? filtered : classes;
  }, [classes, myMappings, selectedSubjectCode]);

  useEffect(() => {
    if (
      selectedClassFilter !== 'ALL' &&
      availableClasses.length > 0 &&
      !availableClasses.some((c) => c.namaKelas === selectedClassFilter)
    ) {
      setSelectedClassFilter(availableClasses[0].namaKelas);
    }
  }, [availableClasses, selectedClassFilter]);

  const currentSubjectObj = useMemo(
    () => availableSubjects.find((s) => s.kodeMapel === selectedSubjectCode) || availableSubjects[0],
    [availableSubjects, selectedSubjectCode]
  );

  const currentSubjectAnalytic = useMemo(
    () =>
      analytics.subjectAnalytics.find((a) => a.kodeMapel === selectedSubjectCode) ||
      analytics.subjectAnalytics[0],
    [analytics.subjectAnalytics, selectedSubjectCode]
  );

  const classFilteredStudents = useMemo(() => {
    const allowedSet = new Set(availableClasses.map((c) => c.namaKelas));
    if (selectedClassFilter === 'ALL') {
      if (myMappings.length > 0 && allowedSet.size > 0) {
        return analytics.students.filter((st) => allowedSet.has(st.kelas));
      }
      return analytics.students;
    }
    return analytics.students.filter((st) => st.kelas === selectedClassFilter);
  }, [analytics.students, selectedClassFilter, availableClasses, myMappings]);

  const activeKktp = useMemo(() => {
    if (selectedClassFilter !== 'ALL') {
      const clsObj = availableClasses.find((c) => c.namaKelas === selectedClassFilter);
      const tkt = clsObj?.tingkat || '7';
      return Number(kktpMap?.[tkt]?.[selectedSubjectCode] ?? 75);
    }
    return currentSubjectAnalytic?.kktp ?? 75;
  }, [selectedClassFilter, availableClasses, kktpMap, selectedSubjectCode, currentSubjectAnalytic]);

  const activeStats = useMemo(() => {
    if (selectedClassFilter === 'ALL' && myMappings.length === 0 && currentSubjectAnalytic) {
      return currentSubjectAnalytic;
    }
    const scores = classFilteredStudents
      .map((st) => Number(st.nilai?.[selectedSubjectCode]))
      .filter((v) => !Number.isNaN(v));
    return calculateSubjectStats(scores, activeKktp);
  }, [
    selectedClassFilter,
    myMappings.length,
    currentSubjectAnalytic,
    classFilteredStudents,
    selectedSubjectCode,
    activeKktp,
  ]);

  const chartDataPerKelas = useMemo(() => {
    const statsList = currentSubjectAnalytic?.perKelasStats || [];
    if (myMappings.length === 0) {
      return statsList.map((k) => ({
        kelas: k.kelas,
        RataRata: k.rataRata,
        Ketuntasan: k.persenKetuntasan,
      }));
    }
    const allowedSet = new Set(availableClasses.map((c) => c.namaKelas));
    return statsList
      .filter((k) => allowedSet.has(k.kelas))
      .map((k) => ({
        kelas: k.kelas,
        RataRata: k.rataRata,
        Ketuntasan: k.persenKetuntasan,
      }));
  }, [currentSubjectAnalytic, myMappings.length, availableClasses]);

  const handleScoreUpdate = (nis, rawVal) => {
    const val = rawVal === '' ? '' : Math.max(0, Math.min(100, Number(rawVal)));
    const nextList = students.map((st) =>
      st.nis === nis
        ? {
            ...st,
            nilai: {
              ...(st.nilai || {}),
              [selectedSubjectCode]: val,
            },
          }
        : st
    );
    onUpdateStudents(nextList);
  };

  const activeTeacherSigner = useMemo(() => {
    if (authSession?.role === 'guru') {
      return { nama: authSession.nama || '', nip: authSession.nip || '-' };
    }
    const mappedForSelection =
      selectedClassFilter !== 'ALL'
        ? teacherMappings.find(
            (m) => m.subjectCode === selectedSubjectCode && m.className === selectedClassFilter
          )
        : teacherMappings.find((m) => m.subjectCode === selectedSubjectCode);
    if (mappedForSelection) {
      return {
        nama: mappedForSelection.teacherName || '',
        nip: mappedForSelection.teacherNip || '-',
      };
    }
    return {
      nama: currentSubjectObj?.guruNama || '',
      nip: currentSubjectObj?.guruNip || '-',
    };
  }, [authSession, selectedClassFilter, selectedSubjectCode, teacherMappings, currentSubjectObj]);

  return (
    <div className="print-sheet space-y-6">
      {/* ================================================================== */}
      {/* DOKUMEN LAPORAN CETAK RESMI GURU MATA PELAJARAN (PRINT ONLY)       */}
      {/* ================================================================== */}
      <div className="hidden print:block space-y-4 text-slate-950">
        <OfficialSchoolHeader
          schoolProfile={schoolProfile}
          reportTitle={`LAPORAN ANALISIS CAPAIAN MUTU MATA PELAJARAN ${
            currentSubjectObj?.namaMapel?.toUpperCase() || ''
          }`}
          reportSubtitle={`${activeCategory?.nama} • Tahun Ajaran ${activePeriod.tahunAjaran} Semester ${activePeriod.semester}`}
          printOnly={false}
        />

        {/* Tabel Identitas Mata Pelajaran & Guru Pengampu */}
        <table className="w-full text-xs border-collapse border border-slate-800">
          <tbody>
            <tr>
              <td className="border border-slate-800 px-3 py-1.5 font-bold bg-slate-100 w-40">
                Mata Pelajaran
              </td>
              <td className="border border-slate-800 px-3 py-1.5 font-extrabold">
                {currentSubjectObj?.namaMapel} ({currentSubjectObj?.kodeMapel})
              </td>
              <td className="border border-slate-800 px-3 py-1.5 font-bold bg-slate-100 w-40">
                Kelas / Rombel
              </td>
              <td className="border border-slate-800 px-3 py-1.5 font-bold">
                {selectedClassFilter === 'ALL'
                  ? 'Semua Kelas Ampuan'
                  : `Kelas ${selectedClassFilter}`}
              </td>
            </tr>
            <tr>
              <td className="border border-slate-800 px-3 py-1.5 font-bold bg-slate-100">
                Guru Pengampu
              </td>
              <td className="border border-slate-800 px-3 py-1.5 font-semibold">
                {activeTeacherSigner.nama || '-'} (NIP. {activeTeacherSigner.nip || '-'})
              </td>
              <td className="border border-slate-800 px-3 py-1.5 font-bold bg-slate-100">
                KKTP / Target Sekolah
              </td>
              <td className="border border-slate-800 px-3 py-1.5 font-bold">
                KKTP: {activeKktp} | Target Sekolah: {schoolProfile.targetSekolah}
              </td>
            </tr>
          </tbody>
        </table>

        {/* Tabel Ringkasan Statistik Mutu Pembelajaran */}
        <table className="official-print-table">
          <thead>
            <tr>
              <th className="text-center">Jumlah Murid</th>
              <th className="text-center">Rata-Rata Nilai</th>
              <th className="text-center">Nilai Tertinggi</th>
              <th className="text-center">Nilai Terendah</th>
              <th className="text-center">Simpangan Baku</th>
              <th className="text-center">Tuntas KKTP</th>
              <th className="text-center">Remedial</th>
              <th className="text-center">% Ketuntasan</th>
            </tr>
          </thead>
          <tbody>
            <tr className="font-bold">
              <td className="text-center">{activeStats.jumlahSiswa}</td>
              <td className="text-center">{activeStats.rataRata}</td>
              <td className="text-center">{activeStats.tertinggi}</td>
              <td className="text-center">{activeStats.terendah}</td>
              <td className="text-center">{activeStats.simpanganBaku}</td>
              <td className="text-center">{activeStats.jumlahTuntas} Murid</td>
              <td className="text-center">{activeStats.jumlahBelumTuntas} Murid</td>
              <td className="text-center">{activeStats.persenKetuntasan}%</td>
            </tr>
          </tbody>
        </table>

        {/* Diagram Distribusi Predikat Nilai & Grafik Perbandingan Antar-Kelas */}
        <PrintDistributionBar
          title={`DIAGRAM DISTRIBUSI KETUNTASAN & PREDIKAT NILAI (${currentSubjectObj?.kodeMapel || ''})`}
          segments={[
            {
              label: 'Sangat Baik (≥90)',
              count: classFilteredStudents.filter((s) => Number(s.nilai?.[selectedSubjectCode] ?? 0) >= 90).length,
              color: '#047857',
            },
            {
              label: 'Baik (80–89)',
              count: classFilteredStudents.filter((s) => {
                const v = Number(s.nilai?.[selectedSubjectCode] ?? 0);
                return v >= 80 && v < 90;
              }).length,
              color: '#1d4ed8',
            },
            {
              label: `Tuntas KKTP (${activeKktp}–79)`,
              count: classFilteredStudents.filter((s) => {
                const v = Number(s.nilai?.[selectedSubjectCode] ?? 0);
                return v >= activeKktp && v < 80;
              }).length,
              color: '#d97706',
            },
            {
              label: `Remedial (<${activeKktp})`,
              count: classFilteredStudents.filter((s) => Number(s.nilai?.[selectedSubjectCode] ?? 0) < activeKktp).length,
              color: '#be123c',
            },
          ]}
        />

        {chartDataPerKelas.length > 1 && (
          <PrintSubjectComparisonChart
            title={`GRAFIK PERBANDINGAN RATA-RATA ${currentSubjectObj?.namaMapel?.toUpperCase() || ''} ANTAR-KELAS`}
            items={chartDataPerKelas.map((k) => ({
              label: k.kelas,
              nilai: k.RataRata,
              kktp: activeKktp,
            }))}
          />
        )}

        {/* Tabel Rincian Capaian Murid */}
        <table className="official-print-table">
          <thead>
            <tr>
              <th className="text-center w-9">No</th>
              <th className="text-center w-22">NIS</th>
              <th className="text-left">Nama Peserta Didik</th>
              <th className="text-center w-14">Kelas</th>
              <th className="text-center w-14">KKTP</th>
              <th className="text-center w-14">Nilai</th>
              <th className="text-center w-24">Keterangan</th>
              <th className="text-center w-20">Rank Kls</th>
              <th className="text-center w-20">Rank Tkt</th>
            </tr>
          </thead>
          <tbody>
            {classFilteredStudents.map((st, idx) => {
              const val = Number(st.nilai?.[selectedSubjectCode] ?? 0);
              const tuntas = val >= activeKktp;
              return (
                <tr key={st.nis}>
                  <td className="text-center">{idx + 1}</td>
                  <td className="text-center font-mono">{st.nis}</td>
                  <td className="font-medium">{st.nama}</td>
                  <td className="text-center">{st.kelas}</td>
                  <td className="text-center">{activeKktp}</td>
                  <td className="text-center font-bold">{val}</td>
                  <td className="text-center font-semibold">
                    {tuntas ? 'Tuntas' : 'Remedial'}
                  </td>
                  <td className="text-center">#{st.peringkatMapelKelas?.[selectedSubjectCode]}</td>
                  <td className="text-center">
                    #{st.peringkatMapelTingkatan?.[selectedSubjectCode]}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        <OfficialSignatureBlock
          schoolProfile={schoolProfile}
          rightRoleLabel={`Guru Mata Pelajaran ${currentSubjectObj?.kodeMapel || ''}`}
          rightPersonName={activeTeacherSigner.nama}
          rightPersonNip={activeTeacherSigner.nip}
          printOnly={false}
        />
      </div>

      {/* ================================================================== */}
      {/* TAMPILAN INTERAKTIF LAYAR WEB (DISEMBUNYIKAN SAAT DICETAK)         */}
      {/* ================================================================== */}
      <div className="no-print space-y-6">
        {/* Filter Mapel & Kelas */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">
              Analisis Mutu & Input Nilai Guru Mata Pelajaran
            </h2>
            <p className="text-xs text-slate-500">
              Pengampu:{' '}
              <strong>
                {authSession?.role === 'guru'
                  ? authSession.nama
                  : currentSubjectObj?.guruNama || 'Belum Diatur'}
              </strong>{' '}
              • Kategori: <strong>{activeCategory?.nama}</strong> ({activePeriod.tahunAjaran}{' '}
              {activePeriod.semester})
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <select
              value={selectedSubjectCode}
              onChange={(e) => setSelectedSubjectCode(e.target.value)}
              className="px-3.5 py-2 text-xs font-extrabold bg-indigo-50 text-indigo-900 border border-indigo-200 rounded-xl"
            >
              {availableSubjects.map((s) => (
                <option key={s.kodeMapel} value={s.kodeMapel}>
                  {s.kodeMapel} — {s.namaMapel}
                </option>
              ))}
            </select>

            <select
              value={selectedClassFilter}
              onChange={(e) => setSelectedClassFilter(e.target.value)}
              className="px-3.5 py-2 text-xs font-bold bg-slate-100 text-slate-800 border border-slate-300 rounded-xl"
            >
              <option value="ALL">
                {myMappings.length > 0
                  ? `Semua Kelas Ampuan (${availableClasses.length} Kelas)`
                  : 'Semua Kelas (Klasikal Sekolah)'}
              </option>
              {availableClasses.map((c) => (
                <option key={c.id} value={c.namaKelas}>
                  Kelas {c.namaKelas}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => {
                showToast('Perubahan nilai otomatis tersimpan.');
                window.print();
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold"
            >
              <Printer className="w-4 h-4" />
              <span>Cetak Analisis</span>
            </button>
          </div>
        </div>

        {/* Statistik Mutu Pembelajaran Mapel */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
            <p className="text-xs text-slate-500">Rata-Rata Mapel</p>
            <p className="text-2xl font-extrabold text-indigo-700 mt-1">{activeStats.rataRata}</p>
            <p className="text-[11px] text-slate-400 mt-0.5">
              KKTP: {activeKktp} • Target: {schoolProfile.targetSekolah}
            </p>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
            <p className="text-xs text-slate-500">Ketuntasan KKTP</p>
            <p className="text-2xl font-extrabold text-emerald-600 mt-1">
              {activeStats.persenKetuntasan}%
            </p>
            <p className="text-[11px] text-slate-400 mt-0.5">
              {activeStats.jumlahTuntas} dari {activeStats.jumlahSiswa} murid
            </p>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
            <p className="text-xs text-slate-500">Nilai Tertinggi / Terendah</p>
            <p className="text-2xl font-extrabold text-slate-900 mt-1">
              {activeStats.tertinggi}{' '}
              <span className="text-sm font-normal text-slate-400">/ {activeStats.terendah}</span>
            </p>
            <p className="text-[11px] text-slate-400 mt-0.5">Rentang capaian kelas</p>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
            <p className="text-xs text-slate-500">Simpangan Baku (SD)</p>
            <p className="text-2xl font-extrabold text-amber-600 mt-1">
              {activeStats.simpanganBaku}
            </p>
            <p className="text-[11px] text-slate-400 mt-0.5">Sebaran homogenitas nilai</p>
          </div>
          <div className="col-span-2 lg:col-span-1 bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
            <p className="text-xs text-slate-500">Predikat Mutu</p>
            <p className="text-sm font-extrabold text-slate-900 mt-1.5">
              {currentSubjectAnalytic?.mutuKategori || '-'}
            </p>
            <p className="text-[11px] text-rose-600 mt-0.5">
              {activeStats.jumlahBelumTuntas} murid perlu remedial
            </p>
          </div>
        </div>

        {/* Grafik Perbandingan Antar-Kelas */}
        {chartDataPerKelas.length > 0 && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs">
            <h3 className="text-sm font-bold text-slate-800 mb-4">
              Perbandingan Rata-Rata & Ketuntasan {currentSubjectObj?.namaMapel} Antar-Kelas
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartDataPerKelas}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="kelas" tick={{ fontSize: 12 }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Bar
                    dataKey="RataRata"
                    name="Rata-Rata Nilai"
                    fill="#4f46e5"
                    radius={[4, 4, 0, 0]}
                  />
                  <Bar
                    dataKey="Ketuntasan"
                    name="% Ketuntasan"
                    fill="#10b981"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Tabel Input & Evaluasi Nilai Murid per Mapel */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-800">
              Daftar Nilai & Ketuntasan Murid — {currentSubjectObj?.namaMapel}
            </h3>
            <span className="text-xs text-slate-500">KKTP Acuan: {activeKktp}</span>
          </div>

          {classFilteredStudents.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-500">
              Belum ada data murid pada filter kelas/kategori penilaian ini.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-50 border-b border-slate-200 font-bold uppercase text-slate-600">
                  <tr>
                    <th className="py-3 px-4">No</th>
                    <th className="py-3 px-4">NIS</th>
                    <th className="py-3 px-4">Nama Murid</th>
                    <th className="py-3 px-3 text-center">Kelas</th>
                    <th className="py-3 px-4 text-center">Input Nilai</th>
                    <th className="py-3 px-4 text-center">Status KKTP</th>
                    <th className="py-3 px-4 text-center">Rank Mapel (Kelas)</th>
                    <th className="py-3 px-4 text-center">Rank Mapel (Tingkat)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {classFilteredStudents.map((st, idx) => {
                    const val = st.nilai?.[selectedSubjectCode] ?? '';
                    const numVal = Number(val);
                    const tuntas = val !== '' && !Number.isNaN(numVal) && numVal >= activeKktp;
                    return (
                      <tr key={st.nis} className="hover:bg-slate-50">
                        <td className="py-2.5 px-4 text-slate-500">{idx + 1}</td>
                        <td className="py-2.5 px-4 font-mono">{st.nis}</td>
                        <td className="py-2.5 px-4 font-bold text-slate-900">{st.nama}</td>
                        <td className="py-2.5 px-3 text-center font-semibold">{st.kelas}</td>
                        <td className="py-2 px-4 text-center">
                          <input
                            type="number"
                            min="0"
                            max="100"
                            value={val}
                            onChange={(e) => handleScoreUpdate(st.nis, e.target.value)}
                            className="w-20 text-center py-1.5 px-2 font-extrabold border border-slate-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
                          />
                        </td>
                        <td className="py-2.5 px-4 text-center">
                          <span
                            className={`px-2.5 py-0.5 rounded-full font-bold ${
                              tuntas
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-rose-100 text-rose-800'
                            }`}
                          >
                            {tuntas ? 'Tuntas' : 'Remedial'}
                          </span>
                        </td>
                        <td className="py-2.5 px-4 text-center font-bold text-indigo-700">
                          #{st.peringkatMapelKelas?.[selectedSubjectCode]}
                        </td>
                        <td className="py-2.5 px-4 text-center font-bold text-amber-700">
                          #{st.peringkatMapelTingkatan?.[selectedSubjectCode]}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// MODULE 5: KEPALA SEKOLAH (SUPERVISI MUTU KLASIKAL & DETAIL REKAP SISWA)
// ============================================================================
function KepalaSekolahView({
  activeSubTab,
  setActiveSubTab,
  schoolProfile,
  activePeriod,
  activeCategory,
  classes,
  subjects,
  analytics,
}) {
  const [classFilter, setClassFilter] = useState('ALL');
  const [searchStudent, setSearchStudent] = useState('');

  const filteredStudents = useMemo(() => {
    return analytics.students
      .filter((st) => classFilter === 'ALL' || st.kelas === classFilter)
      .filter((st) => {
        const q = searchStudent.trim().toLowerCase();
        if (!q) return true;
        return (
          st.nama.toLowerCase().includes(q) ||
          String(st.nis).toLowerCase().includes(q)
        );
      })
      .sort((a, b) => b.rataRata - a.rataRata);
  }, [analytics.students, classFilter, searchStudent]);

  const chartSubjects = useMemo(
    () =>
      analytics.subjectAnalytics.map((item) => ({
        mapel: item.kodeMapel,
        RataRata: item.rataRata,
        Ketuntasan: item.persenKetuntasan,
        Target: Number(schoolProfile.targetSekolah) || 80,
      })),
    [analytics.subjectAnalytics, schoolProfile.targetSekolah]
  );

  return (
    <div className="print-sheet space-y-6">
      {/* ================================================================== */}
      {/* DOKUMEN LAPORAN CETAK RESMI KEPALA SEKOLAH (PRINT ONLY)            */}
      {/* ================================================================== */}
      <div className="hidden print:block space-y-4 text-slate-950">
        <OfficialSchoolHeader
          schoolProfile={schoolProfile}
          reportTitle="LAPORAN SUPERVISI MUTU PEMBELAJARAN & CAPAIAN HASIL BELAJAR SEKOLAH"
          reportSubtitle={`${activeCategory?.nama} • Tahun Ajaran ${activePeriod.tahunAjaran} Semester ${activePeriod.semester}`}
          printOnly={false}
        />

        {/* Ringkasan Eksekutif Sekolah */}
        <table className="w-full text-xs border-collapse border border-slate-800">
          <tbody>
            <tr>
              <td className="border border-slate-800 px-3 py-1.5 font-bold bg-slate-100 w-48">
                Rata-Rata Klasikal Sekolah
              </td>
              <td className="border border-slate-800 px-3 py-1.5 font-extrabold">
                {analytics.rataKlasikalSekolah} (Target Sekolah: {schoolProfile.targetSekolah})
              </td>
              <td className="border border-slate-800 px-3 py-1.5 font-bold bg-slate-100 w-48">
                Rata-Rata Ketuntasan KKTP
              </td>
              <td className="border border-slate-800 px-3 py-1.5 font-extrabold">
                {analytics.rataKetuntasanSekolah}%
              </td>
            </tr>
            <tr>
              <td className="border border-slate-800 px-3 py-1.5 font-bold bg-slate-100">
                Jumlah Rombel & Murid
              </td>
              <td className="border border-slate-800 px-3 py-1.5">
                {classes.length} Rombel / {analytics.students.length} Peserta Didik
              </td>
              <td className="border border-slate-800 px-3 py-1.5 font-bold bg-slate-100">
                Mapel Melampaui Target
              </td>
              <td className="border border-slate-800 px-3 py-1.5 font-bold">
                {
                  analytics.subjectAnalytics.filter(
                    (s) => s.rataRata >= (Number(schoolProfile.targetSekolah) || 80)
                  ).length
                }{' '}
                dari {subjects.length} Mata Pelajaran
              </td>
            </tr>
          </tbody>
        </table>

        {/* Tabel Supervisi Mutu Per Mata Pelajaran */}
        <div>
          <p className="text-xs font-extrabold uppercase mb-1.5">
            A. Rekapitulasi Capaian Mutu Pembelajaran Per Mata Pelajaran
          </p>
          <table className="official-print-table">
            <thead>
              <tr>
                <th className="text-center w-9">No</th>
                <th className="text-center w-16">Kode</th>
                <th className="text-left">Mata Pelajaran</th>
                <th className="text-center w-14">KKTP</th>
                <th className="text-center w-16">Rata-Rata</th>
                <th className="text-center w-18">Max / Min</th>
                <th className="text-center w-14">SD</th>
                <th className="text-center w-18">% Tuntas</th>
                <th className="text-center w-36">Predikat Mutu</th>
              </tr>
            </thead>
            <tbody>
              {analytics.subjectAnalytics.map((item, idx) => (
                <tr key={item.kodeMapel}>
                  <td className="text-center">{idx + 1}</td>
                  <td className="text-center font-mono font-bold">{item.kodeMapel}</td>
                  <td className="font-medium">{item.namaMapel}</td>
                  <td className="text-center">{item.kktp}</td>
                  <td className="text-center font-bold">{item.rataRata}</td>
                  <td className="text-center">
                    {item.tertinggi} / {item.terendah}
                  </td>
                  <td className="text-center">{item.simpanganBaku}</td>
                  <td className="text-center font-bold">{item.persenKetuntasan}%</td>
                  <td className="text-center font-semibold">{item.mutuKategori}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Diagram Capaian Rata-Rata Mata Pelajaran vs Target Sekolah */}
        <PrintSubjectComparisonChart
          title="GRAFIK CAPAIAN RATA-RATA MATA PELAJARAN TERHADAP KKTP & TARGET SEKOLAH"
          items={analytics.subjectAnalytics.map((item) => ({
            label: item.kodeMapel,
            nilai: item.rataRata,
            kktp: item.kktp,
          }))}
        />

        {/* Tabel Peringkat 15 Besar / Rekap Peserta Didik */}
        {filteredStudents.length > 0 && (
          <div>
            <p className="text-xs font-extrabold uppercase mb-1.5 mt-3">
              B. Daftar Peringkat Capaian Peserta Didik (
              {classFilter === 'ALL' ? 'Semua Kelas' : `Kelas ${classFilter}`})
            </p>
            <table className="official-print-table">
              <thead>
                <tr>
                  <th className="text-center w-9">No</th>
                  <th className="text-center w-22">NIS</th>
                  <th className="text-left">Nama Peserta Didik</th>
                  <th className="text-center w-14">Kelas</th>
                  <th className="text-center w-18">Total</th>
                  <th className="text-center w-18">Rata-Rata</th>
                  <th className="text-center w-20">Tuntas</th>
                  <th className="text-center w-18">Rank Kls</th>
                  <th className="text-center w-18">Rank Tkt</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((st, idx) => (
                  <tr key={st.nis}>
                    <td className="text-center">{idx + 1}</td>
                    <td className="text-center font-mono">{st.nis}</td>
                    <td className="font-medium">{st.nama}</td>
                    <td className="text-center">{st.kelas}</td>
                    <td className="text-center">{st.totalNilai}</td>
                    <td className="text-center font-bold">{st.rataRata}</td>
                    <td className="text-center">
                      {st.jumlahTuntasMapel}/{subjects.length}
                    </td>
                    <td className="text-center">#{st.peringkatRataKelas}</td>
                    <td className="text-center">#{st.peringkatRataTingkatan}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <OfficialSignatureBlock schoolProfile={schoolProfile} printOnly={false} />
      </div>

      {/* ================================================================== */}
      {/* TAMPILAN INTERAKTIF LAYAR WEB (DISEMBUNYIKAN SAAT DICETAK)         */}
      {/* ================================================================== */}
      <div className="no-print space-y-6">
        {/* Header Supervisi Kepala Sekolah */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">
              Dashboard Supervisi Kepala Sekolah — {activeCategory?.nama}
            </h2>
            <p className="text-xs text-slate-500">
              Evaluasi capaian mutu klasikal 1 sekolah, ketuntasan KKTP per mapel, dan pemeringkatan
              seluruh peserta didik.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveSubTab('mutu_klasikal')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold ${
                (activeSubTab || 'mutu_klasikal') === 'mutu_klasikal'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              1. Mutu Mapel & Klasikal
            </button>

            <button
              type="button"
              onClick={() => setActiveSubTab('rekap_siswa')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold ${
                activeSubTab === 'rekap_siswa'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              2. Detail Rekap Nilai Siswa
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold"
            >
              <Printer className="w-4 h-4" />
              <span>Cetak Laporan</span>
            </button>
          </div>
        </div>

        {/* Ringkasan KPI Sekolah */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
            <p className="text-xs text-slate-500">Rata-Rata Klasikal Sekolah</p>
            <p className="text-2xl font-extrabold text-indigo-700 mt-1">
              {analytics.rataKlasikalSekolah}
            </p>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Target Sekolah: {schoolProfile.targetSekolah}
            </p>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
            <p className="text-xs text-slate-500">Rata-Rata Ketuntasan KKTP</p>
            <p className="text-2xl font-extrabold text-emerald-600 mt-1">
              {analytics.rataKetuntasanSekolah}%
            </p>
            <p className="text-[11px] text-slate-400 mt-0.5">Seluruh mata pelajaran aktif</p>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
            <p className="text-xs text-slate-500">Total Peserta Didik</p>
            <p className="text-2xl font-extrabold text-slate-900 mt-1">
              {analytics.students.length}
            </p>
            <p className="text-[11px] text-slate-400 mt-0.5">{classes.length} Rombongan Belajar</p>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
            <p className="text-xs text-slate-500">Mapel Melampaui Target</p>
            <p className="text-2xl font-extrabold text-amber-600 mt-1">
              {
                analytics.subjectAnalytics.filter(
                  (s) => s.rataRata >= (Number(schoolProfile.targetSekolah) || 80)
                ).length
              }{' '}
              <span className="text-sm font-normal text-slate-400">/ {subjects.length}</span>
            </p>
            <p className="text-[11px] text-slate-400 mt-0.5">Periode {activePeriod.tahunAjaran}</p>
          </div>
        </div>

        {/* TAB 1: MUTU MAPEL & KLASIKAL */}
        {(activeSubTab === 'mutu_klasikal' || !activeSubTab) && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs">
              <h3 className="text-sm font-bold text-slate-800 mb-4">
                Grafik Capaian Mutu Pembelajaran Seluruh Mata Pelajaran
              </h3>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartSubjects}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="mapel" tick={{ fontSize: 11 }} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Legend wrapperStyle={{ fontSize: 12 }} />
                    <ReferenceLine
                      y={Number(schoolProfile.targetSekolah) || 80}
                      stroke="#ef4444"
                      strokeDasharray="4 4"
                    />
                    <Bar
                      dataKey="RataRata"
                      name="Rata-Rata Nilai"
                      fill="#4f46e5"
                      radius={[4, 4, 0, 0]}
                    />
                    <Bar
                      dataKey="Ketuntasan"
                      name="% Ketuntasan KKTP"
                      fill="#10b981"
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-100">
                <h3 className="text-sm font-bold text-slate-800">
                  Rekapitulasi Mutu Pembelajaran Guru Per Mata Pelajaran
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-50 border-b border-slate-200 font-bold uppercase text-slate-600">
                    <tr>
                      <th className="py-3 px-4">Kode</th>
                      <th className="py-3 px-4">Mata Pelajaran</th>
                      <th className="py-3 px-4">Guru Pengampu</th>
                      <th className="py-3 px-3 text-center">KKTP</th>
                      <th className="py-3 px-3 text-center">Rata2</th>
                      <th className="py-3 px-3 text-center">Max / Min</th>
                      <th className="py-3 px-3 text-center">Tuntas</th>
                      <th className="py-3 px-4 text-center">Kategori Mutu</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {analytics.subjectAnalytics.map((item) => (
                      <tr key={item.kodeMapel} className="hover:bg-slate-50">
                        <td className="py-3 px-4 font-mono font-bold text-indigo-700">
                          {item.kodeMapel}
                        </td>
                        <td className="py-3 px-4 font-bold text-slate-900">{item.namaMapel}</td>
                        <td className="py-3 px-4 text-slate-600">{item.guruNama || '-'}</td>
                        <td className="py-3 px-3 text-center">{item.kktp}</td>
                        <td className="py-3 px-3 text-center font-extrabold text-slate-900">
                          {item.rataRata}
                        </td>
                        <td className="py-3 px-3 text-center">
                          {item.tertinggi} / {item.terendah}
                        </td>
                        <td className="py-3 px-3 text-center font-bold text-emerald-700">
                          {item.persenKetuntasan}%
                        </td>
                        <td className="py-3 px-4 text-center">
                          <span
                            className={`px-2.5 py-0.5 rounded-full font-bold ${
                              item.mutuKategori === 'Melampaui Target Sekolah'
                                ? 'bg-emerald-100 text-emerald-800'
                                : item.mutuKategori.includes('Tuntas')
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-rose-100 text-rose-800'
                            }`}
                          >
                            {item.mutuKategori}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: DETAIL REKAP NILAI & PERINGKAT SISWA */}
        {activeSubTab === 'rekap_siswa' && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-sm font-bold text-slate-800">
                Peringkat & Rekap Nilai Seluruh Peserta Didik
              </h3>
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  value={searchStudent}
                  onChange={(e) => setSearchStudent(e.target.value)}
                  placeholder="Cari NIS atau nama..."
                  className="px-3 py-1.5 text-xs bg-slate-50 border border-slate-300 rounded-xl"
                />
                <select
                  value={classFilter}
                  onChange={(e) => setClassFilter(e.target.value)}
                  className="px-3 py-1.5 text-xs font-bold bg-slate-100 border border-slate-300 rounded-xl"
                >
                  <option value="ALL">Semua Kelas</option>
                  {classes.map((c) => (
                    <option key={c.id} value={c.namaKelas}>
                      Kelas {c.namaKelas}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {filteredStudents.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-500">
                Belum ada data nilai peserta didik pada kategori penilaian ini.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-50 border-b border-slate-200 font-bold uppercase text-slate-600">
                    <tr>
                      <th className="py-3 px-4">NIS</th>
                      <th className="py-3 px-4">Nama Murid</th>
                      <th className="py-3 px-3 text-center">Kelas</th>
                      <th className="py-3 px-3 text-center">Total Nilai</th>
                      <th className="py-3 px-3 text-center">Rata-Rata</th>
                      <th className="py-3 px-3 text-center">Tuntas Mapel</th>
                      <th className="py-3 px-3 text-center">Rank Kelas</th>
                      <th className="py-3 px-3 text-center">Rank Tingkat</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredStudents.map((st) => (
                      <tr key={st.nis} className="hover:bg-slate-50">
                        <td className="py-2.5 px-4 font-mono">{st.nis}</td>
                        <td className="py-2.5 px-4 font-bold text-slate-900">{st.nama}</td>
                        <td className="py-2.5 px-3 text-center font-semibold">{st.kelas}</td>
                        <td className="py-2.5 px-3 text-center">{st.totalNilai}</td>
                        <td className="py-2.5 px-3 text-center font-extrabold text-indigo-700">
                          {st.rataRata}
                        </td>
                        <td className="py-2.5 px-3 text-center">
                          {st.jumlahTuntasMapel} / {subjects.length}
                        </td>
                        <td className="py-2.5 px-3 text-center font-bold text-emerald-700">
                          #{st.peringkatRataKelas}
                        </td>
                        <td className="py-2.5 px-3 text-center font-bold text-amber-700">
                          #{st.peringkatRataTingkatan}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}