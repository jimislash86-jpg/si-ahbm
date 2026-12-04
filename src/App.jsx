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

  // 2. Peringkat rata-rata semua mapel pada kelas dan tingkatan kelas
  const rankRataKelas = {};
  Object.entries(byKelas).forEach(([kls, list]) => {
    rankRataKelas[kls] = computeCompetitionRank(list, (s) => s.rataRata);
  });

  const rankRataTingkat = {};
  Object.entries(byTingkat).forEach(([tkt, list]) => {
    rankRataTingkat[tkt] = computeCompetitionRank(list, (s) => s.rataRata);
  });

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
        {toast && (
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
          .no-print { display: none !important; }
          .print-only { display: block !important; }
          body { background: white !important; }
          .print-sheet { box-shadow: none !important; border: none !important; padding: 0 !important; margin: 0 !important; }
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
              studentsByCategory={studentsByPeriod[activePeriodId] || {}}
              onSyncMasterStudents={handleSyncMasterStudentsToCategories}
              subjects={subjects}
              teacherMappings={teacherMappings}
              kktpMap={kktpMap}
              onSavePeriodData={persistPeriodData}
              accounts={accounts}
              onSaveAccounts={persistAccounts}
              showToast={showToast}
              onResetAllDummyData={handleResetAllDummyData}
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
// PORTAL UTAMA & HALAMAN LOGIN 4 PERAN (GURU, WALI KELAS, KEPSEK, ADMIN)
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
  authSession = null,
  onGoToWorkspace,
  theme = LAYOUT_THEMES.indigo,
}) {
  const [nisInput, setNisInput] = useState('');

  const handleSubmitNis = (e) => {
    e.preventDefault();
    onSearchNis(nisInput.trim());
  };

  return (
    <div className="space-y-8">
      {/* Hero Banner Identitas Sekolah dengan Kontras Tinggi & Nyaman Dibaca */}
      <div className={`${theme.heroGradient} text-white rounded-3xl p-6 sm:p-10 shadow-xl border border-slate-700/60 relative overflow-hidden`}>
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800/90 border border-slate-600 text-amber-300 text-xs font-bold">
              <School className="w-3.5 h-3.5 shrink-0" />
              <span>
                Tahun Ajaran {activePeriod.tahunAjaran} • Semester {activePeriod.semester} •{' '}
                {activeCategory?.nama}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight text-white">
              {schoolProfile.namaSekolah || 'SIM-AHBM Sekolah'}
            </h1>
            <p className="text-xs sm:text-sm font-semibold text-slate-200 leading-relaxed">
              {schoolProfile.namaPemda || 'Pemerintah Daerah'} •{' '}
              {schoolProfile.namaDinas || 'Dinas Pendidikan'}
              {schoolProfile.npsn ? ` • NPSN: ${schoolProfile.npsn}` : ''}
            </p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Sistem Informasi Manajemen Analisis Hasil Belajar Murid terpadu untuk monitoring mutu
              pembelajaran, capaian KKTP, dan pemeringkatan hasil belajar lintas event penilaian.
            </p>
          </div>

          {/* Ringkasan Statistik Sekolah */}
          <div className="grid grid-cols-2 gap-3 shrink-0 lg:w-80">
            <div className="bg-slate-900/75 border border-slate-700 rounded-2xl p-4">
              <p className="text-[11px] text-slate-300 font-bold">Total Peserta Didik</p>
              <p className="text-2xl font-black text-white mt-1">{analytics.students.length}</p>
              <p className="text-[11px] text-slate-400 mt-0.5">{classes.length} Rombel Aktif</p>
            </div>
            <div className="bg-slate-900/75 border border-slate-700 rounded-2xl p-4">
              <p className="text-[11px] text-slate-300 font-bold">Mapel Aktif</p>
              <p className="text-2xl font-black text-white mt-1">{activeSubjectsCount}</p>
              <p className="text-[11px] text-slate-400 mt-0.5">Kapasitas 12 Slot</p>
            </div>
            <div className="bg-slate-900/75 border border-slate-700 rounded-2xl p-4">
              <p className="text-[11px] text-slate-300 font-bold">Rata-Rata Sekolah</p>
              <p className="text-2xl font-black mt-1 text-emerald-400">
                {analytics.rataKlasikalSekolah}
              </p>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Target: {schoolProfile.targetSekolah}
              </p>
            </div>
            <div className="bg-slate-900/75 border border-slate-700 rounded-2xl p-4">
              <p className="text-[11px] text-slate-300 font-bold">Ketuntasan KKTP</p>
              <p className="text-2xl font-black mt-1 text-amber-400">
                {analytics.rataKetuntasanSekolah}%
              </p>
              <p className="text-[11px] text-slate-400 mt-0.5">{activeCategory?.kode}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bagian 1: Layanan Publik Murid / Orang Tua (Tanpa Login) */}
      <div className="bg-white rounded-3xl border-2 border-slate-200 p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-900 border border-emerald-300">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Layanan Publik Murid & Orang Tua</span>
            </span>
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
              Cek Rapor Capaian Belajar Murid ({activeCategory?.nama})
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Masukkan <strong>NIS</strong> atau <strong>NISN</strong> murid untuk melihat rincian
              nilai, ketuntasan KKTP, serta peringkat kelas & tingkatan paralel tanpa perlu login.
            </p>
          </div>

          <form onSubmit={handleSubmitNis} className="flex flex-col sm:flex-row gap-2.5 w-full md:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={nisInput}
                onChange={(e) => setNisInput(e.target.value)}
                placeholder="Ketik NIS atau NISN..."
                className="w-full pl-10 pr-4 py-3 text-sm text-slate-900 bg-white border-2 border-slate-300 rounded-xl focus:outline-hidden focus:border-indigo-600"
              />
            </div>
            <button
              type="submit"
              className={`px-5 py-3 rounded-xl ${theme.primaryBg} ${theme.primaryHover} text-white text-sm font-bold shadow-sm transition-colors shrink-0 cursor-pointer`}
            >
              Lihat Capaian
            </button>
          </form>
        </div>
      </div>

      {/* Bagian 2: Portal Login PTK & Manajemen (4 Peran Sesuai Flowchart) */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 bg-white px-5 py-4 rounded-2xl border border-slate-200">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">
              Portal Masuk PTK & Manajemen Sekolah
            </h2>
            <p className="text-xs text-slate-600">
              Pilih peran Anda untuk masuk ke ruang kerja pengelolaan nilai dan analisis mutu
              pembelajaran.
            </p>
          </div>
          {authSession && (
            <button
              type="button"
              onClick={onGoToWorkspace}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs"
            >
              <UserCheck className="w-4 h-4" />
              <span>Lanjutkan ke Dashboard ({authSession.nama})</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {LOGIN_ROLES_META.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenRoleLogin(item.id)}
                className="text-left group bg-white rounded-2xl border-2 border-slate-200 hover:border-slate-800 p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-5 cursor-pointer"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className={`p-3 rounded-xl border ${item.badgeClass}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-extrabold text-slate-500 group-hover:text-slate-900 transition-colors">
                      Masuk →
                    </span>
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{item.subtitle}</p>
                  </div>
                </div>

                <div
                  className={`w-full py-2.5 px-4 rounded-xl text-xs font-extrabold text-center transition-colors ${item.btnClass}`}
                >
                  Masuk sebagai {item.shortTitle}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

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
      return {
        mapel: subj.kodeMapel,
        namaMapel: subj.namaMapel,
        NilaiMurid: Number(foundStudent.nilai?.[subj.kodeMapel] ?? 0),
        KKTP: stat?.kktp ?? 75,
        RataSekolah: stat?.rataRata ?? 0,
      };
    });
  }, [foundStudent, subjects, analytics.subjectAnalytics]);

  return (
    <div className="space-y-6">
      {/* Search Card */}
      <div className="bg-white rounded-2xl shadow-2xs border border-slate-200 p-6 md:p-8 max-w-3xl mx-auto">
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
      {foundStudent && foundStudent !== 'NOT_FOUND' && (
        <div className="space-y-6">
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
                  NIS: <span className="font-mono font-semibold text-slate-700">{foundStudent.nis}</span>{' '}
                  • NISN:{' '}
                  <span className="font-mono font-semibold text-slate-700">
                    {foundStudent.nisn || '-'}
                  </span>{' '}
                  • Jenis Kelamin: {foundStudent.jk === 'L' ? 'Laki-laki' : 'Perempuan'}
                </p>
              </div>
              <button
                onClick={() => window.print()}
                className="no-print inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold self-start md:self-auto"
              >
                <Printer className="w-4 h-4" />
                <span>Cetak Ringkasan Capaian</span>
              </button>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-5">
              <div className="p-4 rounded-xl bg-indigo-50/70 border border-indigo-100">
                <p className="text-xs font-medium text-indigo-700">Rata-Rata Nilai</p>
                <p className="text-2xl font-extrabold text-indigo-950 mt-1">
                  {foundStudent.rataRata}
                </p>
                <p className="text-[11px] text-indigo-600 mt-0.5">
                  Total Skor: {foundStudent.totalNilai}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-100">
                <p className="text-xs font-medium text-emerald-700">Peringkat di Kelas</p>
                <p className="text-2xl font-extrabold text-emerald-950 mt-1">
                  #{foundStudent.peringkatRataKelas}{' '}
                  <span className="text-sm font-normal text-emerald-700">
                    / {foundStudent.totalSiswaKelas}
                  </span>
                </p>
                <p className="text-[11px] text-emerald-600 mt-0.5">Kelas {foundStudent.kelas}</p>
              </div>

              <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-100">
                <p className="text-xs font-medium text-amber-800">Peringkat Tingkatan</p>
                <p className="text-2xl font-extrabold text-amber-950 mt-1">
                  #{foundStudent.peringkatRataTingkatan}{' '}
                  <span className="text-sm font-normal text-amber-700">
                    / {foundStudent.totalSiswaTingkatan}
                  </span>
                </p>
                <p className="text-[11px] text-amber-700 mt-0.5">
                  Seluruh Tingkat {foundStudent.tingkat}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <p className="text-xs font-medium text-slate-600">Ketuntasan KKTP</p>
                <p className="text-2xl font-extrabold text-slate-900 mt-1">
                  {foundStudent.jumlahTuntasMapel}{' '}
                  <span className="text-sm font-normal text-slate-500">/ {subjects.length} Mapel</span>
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  {foundStudent.jumlahBelumTuntasMapel === 0
                    ? 'Tuntas Seluruh Mata Pelajaran'
                    : `${foundStudent.jumlahBelumTuntasMapel} Mapel Perlu Penguatan`}
                </p>
              </div>
            </div>
          </div>

          {/* Chart Comparison */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs p-6">
            <h4 className="text-sm font-bold text-slate-800 mb-4">
              Grafik Capaian Nilai Murid vs KKTP & Rata-Rata Sekolah
            </h4>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 10, right: 16, left: -10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="mapel" tick={{ fontSize: 11 }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Bar dataKey="NilaiMurid" name="Nilai Murid" fill="#4f46e5" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="KKTP" name="KKTP" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                  <Bar
                    dataKey="RataSekolah"
                    name="Rata-Rata Sekolah"
                    fill="#10b981"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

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
                    <th className="py-3 px-4 text-center">KKTP</th>
                    <th className="py-3 px-4 text-center">Nilai</th>
                    <th className="py-3 px-4 text-center">Status</th>
                    <th className="py-3 px-4 text-center">Rank Kelas</th>
                    <th className="py-3 px-4 text-center">Rank Tingkat</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {subjects.map((subj, idx) => {
                    const nilai = Number(foundStudent.nilai?.[subj.kodeMapel] ?? 0);
                    const stat = analytics.subjectAnalytics.find(
                      (a) => a.kodeMapel === subj.kodeMapel
                    );
                    const kktp = stat?.kktp ?? 75;
                    const tuntas = nilai >= kktp;
                    return (
                      <tr key={subj.kodeMapel} className="hover:bg-slate-50/70">
                        <td className="py-3 px-4 text-slate-500">{idx + 1}</td>
                        <td className="py-3 px-4 font-semibold text-slate-800">
                          {subj.namaMapel}
                        </td>
                        <td className="py-3 px-4 text-center text-slate-600">{kktp}</td>
                        <td className="py-3 px-4 text-center font-extrabold text-slate-900">
                          {nilai}
                        </td>
                        <td className="py-3 px-4 text-center">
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
                        <td className="py-3 px-4 text-center font-semibold text-indigo-700">
                          #{foundStudent.peringkatMapelKelas?.[subj.kodeMapel]}
                        </td>
                        <td className="py-3 px-4 text-center font-semibold text-amber-700">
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
      )}
    </div>
  );
}

// ============================================================================
// MODULE 2: ADMINISTRATOR (MASTER DATA & ROOT AKADEMIK)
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
  studentsByCategory = {},
  onSyncMasterStudents,
  subjects,
  teacherMappings,
  kktpMap,
  onSavePeriodData,
  accounts,
  onSaveAccounts,
  showToast,
  onResetAllDummyData,
}) {
  const [profileForm, setProfileForm] = useState(schoolProfile);
  useEffect(() => setProfileForm(schoolProfile), [schoolProfile]);

  const [newPeriod, setNewPeriod] = useState({ tahunAjaran: '2027/2028', semester: 'Ganjil' });
  const [newCategory, setNewCategory] = useState({
    kode: '',
    nama: '',
    deskripsi: '',
  });
  const [newClass, setNewClass] = useState({
    tingkat: '7',
    namaKelas: '',
    waliKelasAccountId: '',
    waliKelasNama: '',
    waliKelasNip: '',
  });
  const [newMapping, setNewMapping] = useState({
    teacherAccountId: '',
    subjectCode: '',
    selectedClasses: [],
  });
  const [newAccount, setNewAccount] = useState({
    username: '',
    password: '',
    nama: '',
    nip: '',
    role: 'guru',
    keterangan: '',
  });
  const [editingPeriodId, setEditingPeriodId] = useState(null);
  const [editPeriodForm, setEditPeriodForm] = useState({ tahunAjaran: '', semester: 'Ganjil' });
  const [editingCategoryId, setEditingCategoryId] = useState(null);
  const [editCategoryForm, setEditCategoryForm] = useState({ kode: '', nama: '', deskripsi: '' });
  const [editingClassId, setEditingClassId] = useState(null);
  const [editClassForm, setEditClassForm] = useState({ tingkat: '7', namaKelas: '', waliKelasAccountId: '' });
  const [editingMappingId, setEditingMappingId] = useState(null);
  const [editMappingForm, setEditMappingForm] = useState({ teacherAccountId: '', subjectCode: '', className: '' });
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
  const [masterClassFilter, setMasterClassFilter] = useState('ALL');
  const [masterSearchQuery, setMasterSearchQuery] = useState('');
  const [showMasterPasteBox, setShowMasterPasteBox] = useState(false);
  const [masterPasteText, setMasterPasteText] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  const guruAccounts = useMemo(
    () => accounts.filter((a) => a.role === 'guru'),
    [accounts]
  );

  const waliKelasAccounts = useMemo(
    () => accounts.filter((a) => a.role === 'wali_kelas'),
    [accounts]
  );

  const activeSubjectsList = useMemo(
    () => subjects.filter((s) => s.aktif !== false),
    [subjects]
  );

  const subTabs = [
    { id: 'identitas', label: '1. Identitas & Kop Sekolah' },
    { id: 'akademik', label: '2. Akademik & Multi-Penilaian' },
    { id: 'kelas', label: '3. Data Kelas & Wali Kelas' },
    { id: 'siswa', label: '4. Data Master Siswa' },
    { id: 'mapel', label: '5. Mapel & Mapping Guru-Kelas' },
    { id: 'kktp', label: '6. Data KKTP & Target' },
    { id: 'akun', label: '7. Data Akun & Password' },
  ];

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

  const handleAddMasterStudent = (e) => {
    e.preventDefault();
    const cleanNis = newMasterStudent.nis.trim();
    const cleanNama = newMasterStudent.nama.trim();
    if (!cleanNis || !cleanNama) {
      showToast('NIS dan Nama Lengkap Siswa wajib diisi.', 'error');
      return;
    }
    if (masterStudents.some((s) => String(s.nis) === cleanNis)) {
      showToast(`NIS ${cleanNis} sudah terdaftar pada Master Data Siswa.`, 'error');
      return;
    }
    const clsObj = classes.find((c) => c.namaKelas === newMasterStudent.kelas);
    const created = {
      nis: cleanNis,
      nisn: newMasterStudent.nisn.trim(),
      nama: cleanNama,
      jk: newMasterStudent.jk,
      kelas: (newMasterStudent.kelas || '7A').toUpperCase(),
      tingkat: clsObj?.tingkat || String(newMasterStudent.kelas || '7').replace(/\D/g, '') || '7',
    };
    const nextList = [...masterStudents, created];
    onSavePeriodData({ masterStudents: nextList });
    setNewMasterStudent((prev) => ({ ...prev, nis: '', nisn: '', nama: '' }));
    showToast(`Siswa ${created.nama} ditambahkan ke Master Data.`);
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
    const cleanNis = editMasterForm.nis.trim();
    const cleanNama = editMasterForm.nama.trim();
    if (!cleanNis || !cleanNama) {
      showToast('NIS dan Nama Siswa wajib diisi.', 'error');
      return;
    }
    if (cleanNis !== oldNis && masterStudents.some((s) => String(s.nis) === cleanNis)) {
      showToast(`NIS ${cleanNis} sudah dipakai siswa lain.`, 'error');
      return;
    }
    const clsObj = classes.find((c) => c.namaKelas === editMasterForm.kelas);
    const nextMaster = masterStudents.map((st) =>
      st.nis === oldNis
        ? {
            ...st,
            nis: cleanNis,
            nisn: editMasterForm.nisn.trim(),
            nama: cleanNama,
            jk: editMasterForm.jk,
            kelas: editMasterForm.kelas.toUpperCase(),
            tingkat: clsObj?.tingkat || st.tingkat || '7',
          }
        : st
    );

    // Ikut perbarui biodata siswa di seluruh kategori penilaian yang sudah ada
    const nextBucket = { ...studentsByCategory };
    Object.keys(nextBucket).forEach((catId) => {
      nextBucket[catId] = (nextBucket[catId] || []).map((st) =>
        st.nis === oldNis
          ? {
              ...st,
              nis: cleanNis,
              nisn: editMasterForm.nisn.trim(),
              nama: cleanNama,
              jk: editMasterForm.jk,
              kelas: editMasterForm.kelas.toUpperCase(),
              tingkat: clsObj?.tingkat || st.tingkat || '7',
            }
          : st
      );
    });

    onSavePeriodData({
      masterStudents: nextMaster,
      studentsByCategory: nextBucket,
    });
    setEditingMasterNis(null);
    showToast(`Data siswa ${cleanNama} berhasil diperbarui.`);
  };

  const handleDeleteMasterStudent = (nis) => {
    const nextMaster = masterStudents.filter((s) => s.nis !== nis);
    onSavePeriodData({ masterStudents: nextMaster });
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
    a.download = `Template_Master_Siswa_${activePeriodId}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Template CSV Master Data Siswa berhasil diunduh.');
  };

  const handleImportMasterStudentText = (rawText) => {
    const lines = rawText
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length < 2) {
      showToast('File/teks minimal berisi 1 baris header dan 1 baris data siswa.', 'error');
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
      showToast('Header CSV wajib memuat kolom NIS dan NAMA.', 'error');
      return;
    }

    const mergedMap = new Map(masterStudents.map((s) => [String(s.nis), s]));
    let count = 0;
    for (let i = 1; i < lines.length; i++) {
      const cols = lines[i].split(delimiter).map((c) => c.trim());
      const nis = cols[nisIdx];
      const nama = cols[namaIdx];
      if (!nis || !nama) continue;
      const kelasVal =
        (kelasIdx !== -1 && cols[kelasIdx]) ||
        (masterClassFilter !== 'ALL' ? masterClassFilter : classes[0]?.namaKelas || '7A');
      const clsObj = classes.find((c) => c.namaKelas.toUpperCase() === kelasVal.toUpperCase());

      mergedMap.set(String(nis), {
        nis: String(nis),
        nisn: nisnIdx !== -1 ? cols[nisnIdx] || '' : '',
        nama,
        jk: jkIdx !== -1 && cols[jkIdx]?.toUpperCase().startsWith('P') ? 'P' : 'L',
        kelas: kelasVal.toUpperCase(),
        tingkat: clsObj?.tingkat || String(kelasVal).replace(/\D/g, '') || '7',
      });
      count += 1;
    }

    const nextMaster = Array.from(mergedMap.values());
    onSavePeriodData({ masterStudents: nextMaster });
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

  const handleSaveIdentity = (e) => {
    e.preventDefault();
    onSaveProfile(profileForm);
    showToast('Identitas sekolah, kepala sekolah & pengaturan cetak tersimpan.');
  };

  const handleAddPeriod = () => {
    if (!newPeriod.tahunAjaran.trim()) return;
    const id = `${newPeriod.tahunAjaran.replace('/', '_')}_${newPeriod.semester.toLowerCase()}`;
    if (periods.some((p) => p.id === id)) {
      showToast('Tahun ajaran & semester tersebut sudah ada.', 'error');
      return;
    }
    const updated = [...periods, { id, ...newPeriod, aktif: false }];
    onSavePeriods(updated);
    setActivePeriodId(id);
    showToast(`Periode TA ${newPeriod.tahunAjaran} (${newPeriod.semester}) berhasil ditambahkan.`);
  };

  const handleStartEditPeriod = (p) => {
    setEditingPeriodId(p.id);
    setEditPeriodForm({ tahunAjaran: p.tahunAjaran, semester: p.semester });
  };

  const handleSaveEditPeriod = (oldId) => {
    if (!editPeriodForm.tahunAjaran.trim()) {
      showToast('Tahun ajaran tidak boleh kosong.', 'error');
      return;
    }
    const updated = periods.map((p) =>
      p.id === oldId
        ? { ...p, tahunAjaran: editPeriodForm.tahunAjaran.trim(), semester: editPeriodForm.semester }
        : p
    );
    onSavePeriods(updated);
    setEditingPeriodId(null);
    showToast('Data periode akademik berhasil diperbarui.');
  };

  const handleDeletePeriod = (id) => {
    if (periods.length <= 1) {
      showToast('Minimal harus tersisa 1 periode akademik aktif.', 'error');
      return;
    }
    const updated = periods.filter((p) => p.id !== id);
    onSavePeriods(updated);
    if (activePeriodId === id && updated[0]) {
      setActivePeriodId(updated[0].id);
    }
    showToast('Periode akademik dihapus.');
  };

  const handleAddCategory = () => {
    const cleanCode = newCategory.kode.trim().toUpperCase().replace(/[^A-Z0-9_]/g, '');
    if (!cleanCode || !newCategory.nama.trim()) {
      showToast('Isi Kode dan Nama Kategori Penilaian terlebih dahulu.', 'error');
      return;
    }
    if (assessmentCategories.some((c) => c.id === cleanCode)) {
      showToast(`Kode kategori "${cleanCode}" sudah terdaftar.`, 'error');
      return;
    }
    const nextList = [
      ...assessmentCategories,
      {
        id: cleanCode,
        kode: cleanCode,
        nama: newCategory.nama.trim(),
        deskripsi: newCategory.deskripsi.trim() || 'Kategori evaluasi belajar semester',
        aktif: true,
      },
    ];
    onSavePeriodData({ assessmentCategories: nextList });
    setActiveCategoryId(cleanCode);
    setNewCategory({ kode: '', nama: '', deskripsi: '' });
    showToast(`Kategori penilaian "${newCategory.nama.trim()}" berhasil ditambahkan.`);
  };

  const handleStartEditCategory = (cat) => {
    setEditingCategoryId(cat.id);
    setEditCategoryForm({
      kode: cat.kode,
      nama: cat.nama,
      deskripsi: cat.deskripsi || '',
    });
  };

  const handleSaveEditCategory = (catId) => {
    if (!editCategoryForm.nama.trim()) {
      showToast('Nama kategori penilaian wajib diisi.', 'error');
      return;
    }
    const nextList = assessmentCategories.map((c) =>
      c.id === catId
        ? {
            ...c,
            nama: editCategoryForm.nama.trim(),
            deskripsi: editCategoryForm.deskripsi.trim(),
          }
        : c
    );
    onSavePeriodData({ assessmentCategories: nextList });
    setEditingCategoryId(null);
    showToast('Kategori penilaian berhasil diperbarui.');
  };

  const handleToggleCategoryActive = (catId) => {
    const target = assessmentCategories.find((c) => c.id === catId);
    const activeCount = assessmentCategories.filter((c) => c.aktif !== false).length;
    if (target && target.aktif !== false && activeCount <= 1) {
      showToast('Minimal harus ada 1 kategori penilaian yang aktif.', 'error');
      return;
    }
    const nextList = assessmentCategories.map((c) =>
      c.id === catId ? { ...c, aktif: c.aktif === false ? true : false } : c
    );
    onSavePeriodData({ assessmentCategories: nextList });
  };

  const handleDeleteCategory = (catId) => {
    if (assessmentCategories.length <= 1) {
      showToast('Minimal harus tersisa 1 kategori penilaian.', 'error');
      return;
    }
    const nextList = assessmentCategories.filter((c) => c.id !== catId);
    onSavePeriodData({ assessmentCategories: nextList });
    if (activeCategoryId === catId && nextList[0]) {
      setActiveCategoryId(nextList[0].id);
    }
    showToast('Kategori penilaian dihapus.');
  };

  const handleAddClass = () => {
    if (!newClass.namaKelas.trim()) {
      showToast('Nama kelas wajib diisi (contoh: 7A).', 'error');
      return;
    }
    const id = newClass.namaKelas.trim().toUpperCase();
    if (classes.some((c) => c.id === id)) {
      showToast(`Kelas ${id} sudah terdaftar.`, 'error');
      return;
    }
    const selectedWali = waliKelasAccounts.find((a) => a.id === newClass.waliKelasAccountId);
    const updated = [
      ...classes,
      {
        tingkat: newClass.tingkat,
        id,
        namaKelas: id,
        waliKelasAccountId: selectedWali?.id || '',
        waliKelasNama: selectedWali?.nama || '',
        waliKelasNip: selectedWali?.nip || '',
      },
    ];
    onSavePeriodData({ classes: updated });
    setNewClass({
      tingkat: '7',
      namaKelas: '',
      waliKelasAccountId: '',
      waliKelasNama: '',
      waliKelasNip: '',
    });
    showToast(`Kelas ${id} & mapping wali kelas berhasil disimpan.`);
  };

  const handleUpdateClassWali = (classId, accountId) => {
    const selectedWali = waliKelasAccounts.find((a) => a.id === accountId);
    const updated = classes.map((c) =>
      c.id === classId
        ? {
            ...c,
            waliKelasAccountId: selectedWali?.id || '',
            waliKelasNama: selectedWali?.nama || '',
            waliKelasNip: selectedWali?.nip || '',
          }
        : c
    );
    onSavePeriodData({ classes: updated });
    showToast('Mapping Wali Kelas diperbarui dari data akun.');
  };

  const handleDeleteClass = (id) => {
    onSavePeriodData({ classes: classes.filter((c) => c.id !== id) });
    showToast('Kelas dihapus.');
  };

  const handleStartEditClass = (cls) => {
    setEditingClassId(cls.id);
    setEditClassForm({
      tingkat: cls.tingkat,
      namaKelas: cls.namaKelas,
      waliKelasAccountId: cls.waliKelasAccountId || '',
    });
  };

  const handleSaveEditClass = (oldId) => {
    const cleanName = editClassForm.namaKelas.trim().toUpperCase();
    if (!cleanName) {
      showToast('Nama kelas wajib diisi.', 'error');
      return;
    }
    if (cleanName !== oldId && classes.some((c) => c.id === cleanName)) {
      showToast(`Kelas ${cleanName} sudah terdaftar.`, 'error');
      return;
    }
    const selectedWali = waliKelasAccounts.find((a) => a.id === editClassForm.waliKelasAccountId);
    const updated = classes.map((c) =>
      c.id === oldId
        ? {
            ...c,
            id: cleanName,
            namaKelas: cleanName,
            tingkat: editClassForm.tingkat,
            waliKelasAccountId: selectedWali?.id || '',
            waliKelasNama: selectedWali?.nama || '',
            waliKelasNip: selectedWali?.nip || '',
          }
        : c
    );
    onSavePeriodData({ classes: updated });
    setEditingClassId(null);
    showToast(`Data kelas ${cleanName} berhasil diperbarui.`);
  };

  const handleToggleMappingClass = (namaKelas) => {
    setNewMapping((prev) => ({
      ...prev,
      selectedClasses: prev.selectedClasses.includes(namaKelas)
        ? prev.selectedClasses.filter((c) => c !== namaKelas)
        : [...prev.selectedClasses, namaKelas],
    }));
  };

  const handleAddTeacherMapping = () => {
    if (!newMapping.teacherAccountId) {
      showToast('Pilih Guru Mata Pelajaran dari daftar akun role Guru.', 'error');
      return;
    }
    if (!newMapping.subjectCode) {
      showToast('Pilih Mata Pelajaran terlebih dahulu.', 'error');
      return;
    }
    if (newMapping.selectedClasses.length === 0) {
      showToast('Pilih minimal satu Kelas ajar dari data kelas.', 'error');
      return;
    }

    const teacherAcc = guruAccounts.find((a) => a.id === newMapping.teacherAccountId);
    if (!teacherAcc) {
      showToast('Data akun guru tidak ditemukan.', 'error');
      return;
    }

    const nextMappings = [...teacherMappings];
    let addedCount = 0;

    newMapping.selectedClasses.forEach((clsName) => {
      const exists = nextMappings.some(
        (m) =>
          m.teacherAccountId === teacherAcc.id &&
          m.subjectCode === newMapping.subjectCode &&
          m.className === clsName
      );
      if (!exists) {
        nextMappings.push({
          id: `map-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          teacherAccountId: teacherAcc.id,
          teacherName: teacherAcc.nama,
          teacherNip: teacherAcc.nip || '-',
          subjectCode: newMapping.subjectCode,
          className: clsName,
        });
        addedCount += 1;
      }
    });

    // Sinkronkan juga ringkasan nama guru pengampu pada master mata pelajaran
    const updatedSubjects = subjects.map((s) => {
      if (s.kodeMapel !== newMapping.subjectCode) return s;
      const teachersForSubj = Array.from(
        new Set(
          nextMappings
            .filter((m) => m.subjectCode === s.kodeMapel)
            .map((m) => m.teacherName)
        )
      );
      return {
        ...s,
        guruNama: teachersForSubj.join(', '),
        guruNip: teachersForSubj.length === 1 ? teacherAcc.nip || '' : s.guruNip,
      };
    });

    onSavePeriodData({
      teacherMappings: nextMappings,
      subjects: updatedSubjects,
    });
    setNewMapping((prev) => ({ ...prev, selectedClasses: [] }));
    showToast(
      addedCount > 0
        ? `Berhasil memetakan ${teacherAcc.nama} pada ${addedCount} kelas.`
        : 'Mapping guru, mapel, dan kelas tersebut sudah terdaftar.'
    );
  };

  const handleDeleteTeacherMapping = (mappingId) => {
    const nextMappings = teacherMappings.filter((m) => m.id !== mappingId);
    const updatedSubjects = subjects.map((s) => {
      const teachersForSubj = Array.from(
        new Set(
          nextMappings
            .filter((m) => m.subjectCode === s.kodeMapel)
            .map((m) => m.teacherName)
        )
      );
      return {
        ...s,
        guruNama: teachersForSubj.join(', '),
      };
    });
    onSavePeriodData({
      teacherMappings: nextMappings,
      subjects: updatedSubjects,
    });
    showToast('Mapping guru & kelas dihapus.');
  };

  const handleStartEditMapping = (m) => {
    setEditingMappingId(m.id);
    setEditMappingForm({
      teacherAccountId: m.teacherAccountId,
      subjectCode: m.subjectCode,
      className: m.className,
    });
  };

  const handleSaveEditMapping = (mappingId) => {
    const teacherAcc = guruAccounts.find((a) => a.id === editMappingForm.teacherAccountId);
    if (!teacherAcc || !editMappingForm.subjectCode || !editMappingForm.className) {
      showToast('Lengkapi guru, mata pelajaran, dan kelas ajar.', 'error');
      return;
    }
    const nextMappings = teacherMappings.map((m) =>
      m.id === mappingId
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
    const updatedSubjects = subjects.map((s) => {
      const teachersForSubj = Array.from(
        new Set(
          nextMappings
            .filter((m) => m.subjectCode === s.kodeMapel)
            .map((m) => m.teacherName)
        )
      );
      return {
        ...s,
        guruNama: teachersForSubj.join(', '),
      };
    });
    onSavePeriodData({
      teacherMappings: nextMappings,
      subjects: updatedSubjects,
    });
    setEditingMappingId(null);
    showToast('Mapping guru, mata pelajaran, dan kelas berhasil diperbarui.');
  };

  const handleSubjectChange = (idx, field, value) => {
    const updated = subjects.map((s, i) => (i === idx ? { ...s, [field]: value } : s));
    onSavePeriodData({ subjects: updated });
  };

  const handleApplySubjectPreset = (activeLimit) => {
    const updated = subjects.map((s, i) => ({
      ...s,
      aktif: i < activeLimit,
    }));
    onSavePeriodData({ subjects: updated });
    showToast(`${activeLimit} mata pelajaran diaktifkan, sisanya dijadikan slot cadangan.`);
  };

  const handleKktpChange = (tingkat, kodeMapel, val) => {
    const num = Math.max(0, Math.min(100, Number(val) || 0));
    const updated = {
      ...kktpMap,
      [tingkat]: {
        ...(kktpMap[tingkat] || {}),
        [kodeMapel]: num,
      },
    };
    onSavePeriodData({ kktpMap: updated });
  };

  const handleAddAccount = () => {
    if (!newAccount.nama.trim() || !newAccount.username.trim() || !newAccount.password.trim()) {
      showToast('Nama, Username, dan Password wajib diisi.', 'error');
      return;
    }
    const cleanUsername = newAccount.username.trim().toLowerCase();
    if (accounts.some((a) => (a.username || '').toLowerCase() === cleanUsername && a.role === newAccount.role)) {
      showToast('Username tersebut sudah terdaftar pada peran yang sama.', 'error');
      return;
    }
    const updated = [
      ...accounts,
      {
        ...newAccount,
        username: cleanUsername,
        id: `acc-${Date.now()}`,
      },
    ];
    onSaveAccounts(updated);
    setNewAccount({ username: '', password: '', nama: '', nip: '', role: 'guru', keterangan: '' });
    showToast('Akun pengguna berhasil ditambahkan.');
  };

  const handleUpdateAccountField = (id, field, value) => {
    const updated = accounts.map((a) => (a.id === id ? { ...a, [field]: value } : a));
    onSaveAccounts(updated);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">
              Panel Input Data Sekolah — Administrator
            </h2>
            <p className="text-xs text-slate-500">
              Mengelola seluruh master data sesuai alur flowchart SIM-AHBM untuk periode aktif.
            </p>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Kosongkan Data Lama</span>
              </button>
            ) : (
              <div className="flex items-center gap-1.5 bg-rose-50 border border-rose-300 px-3 py-1.5 rounded-xl">
                <span className="text-xs font-bold text-rose-800">Hapus semua data?</span>
                <button
                  type="button"
                  onClick={() => {
                    onResetAllDummyData();
                    setConfirmReset(false);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-rose-600 text-white text-xs font-bold"
                >
                  Ya, Reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-2 py-1 rounded-lg bg-white text-slate-700 text-xs font-bold border border-slate-200"
                >
                  Batal
                </button>
              </div>
            )}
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
                {accounts.map((acc) => (
                  <tr key={acc.id} className="hover:bg-slate-50">
                    <td className="py-2.5 px-4 font-bold uppercase text-indigo-700">
                      {acc.role.replace('_', ' ')}
                    </td>
                    <td className="py-2.5 px-4">
                      <input
                        type="text"
                        value={acc.nama}
                        onChange={(e) => handleUpdateAccountField(acc.id, 'nama', e.target.value)}
                        className="w-full px-2.5 py-1 border border-slate-200 rounded font-semibold"
                      />
                    </td>
                    <td className="py-2.5 px-4">
                      <input
                        type="text"
                        value={acc.nip || ''}
                        onChange={(e) => handleUpdateAccountField(acc.id, 'nip', e.target.value)}
                        className="w-32 px-2.5 py-1 border border-slate-200 rounded font-mono"
                      />
                    </td>
                    <td className="py-2.5 px-4">
                      <input
                        type="text"
                        value={acc.username}
                        onChange={(e) =>
                          handleUpdateAccountField(acc.id, 'username', e.target.value.toLowerCase())
                        }
                        className="w-32 px-2.5 py-1 border border-slate-200 rounded font-mono"
                      />
                    </td>
                    <td className="py-2.5 px-4">
                      <input
                        type="text"
                        value={acc.password}
                        onChange={(e) => handleUpdateAccountField(acc.id, 'password', e.target.value)}
                        className="w-32 px-2.5 py-1 border border-slate-200 rounded font-mono"
                      />
                    </td>
                    <td className="py-2.5 px-4 text-right">
                      {!acc.id.startsWith('acc-admin') && (
                        <button
                          type="button"
                          onClick={() => onSaveAccounts(accounts.filter((a) => a.id !== acc.id))}
                          className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg"
                          title="Hapus Akun"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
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

          {activeIndividualStudent ? (
            <div className="print-sheet space-y-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100 mb-4">
                  <div>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700">
                      Kelas {activeIndividualStudent.kelas} • NIS: {activeIndividualStudent.nis}
                    </span>
                    <h3 className="text-xl font-extrabold text-slate-900 mt-1">
                      {activeIndividualStudent.nama}
                    </h3>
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
            </div>
          ) : (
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
        </div>
      </div>

      {/* TAB 1: IMPORT & INPUT LEGGER KELAS */}
      {(activeSubTab === 'legger' || !activeSubTab) && (
        <div className="space-y-5">
          {/* Toolbar Import CSV & Tambah Murid */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs space-y-4">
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
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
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
          </div>
        </div>
      )}

      {/* TAB 2: CETAK RAPOR CAPAIAN BELAJAR MURID */}
      {activeSubTab === 'rapor' && (
        <div className="space-y-5">
          <div className="no-print bg-white rounded-2xl border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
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

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold"
            >
              <Printer className="w-4 h-4" />
              <span>Cetak Rapor Capaian Murid</span>
            </button>
          </div>

          {activeRaporStudent ? (
            <div className="print-sheet bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-2xs space-y-6">
              {/* Kop Surat Resmi Sekolah */}
              <div className="text-center border-b-2 border-slate-900 pb-4">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  {schoolProfile.namaPemda || 'PEMERINTAH DAERAH'}
                </p>
                <p className="text-sm font-extrabold uppercase text-slate-800">
                  {schoolProfile.namaDinas || 'DINAS PENDIDIKAN'}
                </p>
                <h3 className="text-xl font-black uppercase text-slate-950 mt-0.5">
                  {schoolProfile.namaSekolah || 'NAMA SEKOLAH'}
                </h3>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  NPSN: {schoolProfile.npsn || '-'} • Telp: {schoolProfile.noTelp || '-'} • Email:{' '}
                  {schoolProfile.email || '-'}
                </p>
              </div>

              <div className="text-center">
                <h4 className="text-base font-extrabold uppercase underline">
                  LAPORAN ANALISIS CAPAIAN HASIL BELAJAR MURID
                </h4>
                <p className="text-xs font-semibold text-slate-600 mt-0.5">
                  {activeCategory?.nama} • Tahun Ajaran {activePeriod.tahunAjaran} Semester{' '}
                  {activePeriod.semester}
                </p>
              </div>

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
              <table className="w-full text-xs border-collapse border border-slate-300">
                <thead>
                  <tr className="bg-slate-100 text-slate-800 font-bold">
                    <th className="border border-slate-300 py-2 px-3 text-center w-10">No</th>
                    <th className="border border-slate-300 py-2 px-3 text-left">Mata Pelajaran</th>
                    <th className="border border-slate-300 py-2 px-3 text-center w-16">KKTP</th>
                    <th className="border border-slate-300 py-2 px-3 text-center w-16">Nilai</th>
                    <th className="border border-slate-300 py-2 px-3 text-center w-28">Keterangan</th>
                    <th className="border border-slate-300 py-2 px-3 text-center w-20">Rank Kls</th>
                    <th className="border border-slate-300 py-2 px-3 text-center w-20">Rank Tkt</th>
                  </tr>
                </thead>
                <tbody>
                  {subjects.map((subj, idx) => {
                    const nilai = Number(activeRaporStudent.nilai?.[subj.kodeMapel] ?? 0);
                    const kktp = Number(
                      kktpMap?.[activeRaporStudent.tingkat]?.[subj.kodeMapel] ?? 75
                    );
                    const tuntas = nilai >= kktp;
                    return (
                      <tr key={subj.kodeMapel}>
                        <td className="border border-slate-300 py-2 px-3 text-center">{idx + 1}</td>
                        <td className="border border-slate-300 py-2 px-3 font-medium">
                          {subj.namaMapel}
                        </td>
                        <td className="border border-slate-300 py-2 px-3 text-center">{kktp}</td>
                        <td className="border border-slate-300 py-2 px-3 text-center font-bold">
                          {nilai}
                        </td>
                        <td className="border border-slate-300 py-2 px-3 text-center font-semibold">
                          {tuntas ? 'Tuntas' : 'Belum Tuntas'}
                        </td>
                        <td className="border border-slate-300 py-2 px-3 text-center">
                          #{activeRaporStudent.peringkatMapelKelas?.[subj.kodeMapel]}
                        </td>
                        <td className="border border-slate-300 py-2 px-3 text-center">
                          #{activeRaporStudent.peringkatMapelTingkatan?.[subj.kodeMapel]}
                        </td>
                      </tr>
                    );
                  })}
                  <tr className="bg-slate-50 font-extrabold">
                    <td colSpan={3} className="border border-slate-300 py-2 px-3 text-right">
                      Total Nilai & Rata-Rata Keseluruhan
                    </td>
                    <td className="border border-slate-300 py-2 px-3 text-center">
                      {activeRaporStudent.rataRata}
                    </td>
                    <td colSpan={3} className="border border-slate-300 py-2 px-3 text-center">
                      Total Skor: {activeRaporStudent.totalNilai}
                    </td>
                  </tr>
                </tbody>
              </table>

              {/* Tanda Tangan Wali Kelas & Kepala Sekolah */}
              <div className="grid grid-cols-2 gap-8 pt-6 text-xs">
                <div className="text-center">
                  <p>Mengetahui,</p>
                  <p className="font-bold">Kepala Sekolah</p>
                  <div className="h-16" />
                  <p className="font-extrabold underline">
                    {schoolProfile.kepalaSekolahNama || '....................................'}
                  </p>
                  <p>NIP. {schoolProfile.kepalaSekolahNip || '-'}</p>
                </div>
                <div className="text-center">
                  <p>
                    {schoolProfile.tempatCetak || 'Tempat'},{' '}
                    {schoolProfile.tanggalCetak || 'Tanggal Cetak'}
                  </p>
                  <p className="font-bold">Wali Kelas {activeRaporStudent.kelas}</p>
                  <div className="h-16" />
                  <p className="font-extrabold underline">
                    {activeClassObj?.waliKelasNama || '....................................'}
                  </p>
                  <p>NIP. {activeClassObj?.waliKelasNip || '-'}</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-xs text-slate-500">
              Belum ada data murid untuk dicetak rapornya.
            </div>
          )}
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

  return (
    <div className="space-y-6">
      {/* Filter Mapel & Kelas */}
      <div className="no-print bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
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
                <Bar dataKey="RataRata" name="Rata-Rata Nilai" fill="#4f46e5" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Ketuntasan" name="% Ketuntasan" fill="#10b981" radius={[4, 4, 0, 0]} />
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
    <div className="space-y-6">
      {/* Header Supervisi Kepala Sekolah */}
      <div className="no-print bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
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
          <p className="text-2xl font-extrabold text-slate-900 mt-1">{analytics.students.length}</p>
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
                  <Bar dataKey="RataRata" name="Rata-Rata Nilai" fill="#4f46e5" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="Ketuntasan" name="% Ketuntasan KKTP" fill="#10b981" radius={[4, 4, 0, 0]} />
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
  );
}