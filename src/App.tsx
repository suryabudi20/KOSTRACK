/* eslint-disable @typescript-eslint/ban-ts-comment, react-hooks/set-state-in-effect */
// @ts-nocheck -- this file is plain JavaScript without type annotations; remove once types are added
import React, { useState, useEffect, useMemo, useCallback, useRef } from "react";
import {
  AlertTriangle,
  Archive,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BedDouble,
  Bell,
  BellRing,
  Building2,
  CalendarClock,
  Check,
  CheckCheck,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  Clock,
  Copy,
  CreditCard,
  DoorClosed,
  DoorOpen,
  Download,
  FileBarChart,
  Home,
  Landmark,
  LayoutDashboard,
  LayoutGrid,
  Loader2,
  Lock,
  LogOut,
  Mail,
  MapPin,
  Megaphone,
  Menu,
  MessageCircle,
  MessageSquareWarning,
  Pencil,
  Phone,
  Play,
  Plus,
  Printer,
  QrCode,
  Receipt,
  RefreshCw,
  RotateCcw,
  Rows3,
  Search,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Trash2,
  UserRound,
  Users,
  Wallet,
  Wrench,
  X,
  XCircle,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

/* ============================================================================
 * 1. CONSTANTS, BRAND ASSETS & FORMATTING HELPERS
 * ========================================================================== */

const STORAGE_KEY_V1 = "kostrack_state_v1";
const STORAGE_KEY_V2 = "kostrack_state_v2";
const SCHEMA_VERSION = 2;

const LOGO_URL =
  "https://customer-assets-4nw71qhi.emergentagent.net/job_3f85906f-1984-468e-9fe1-9bd54a8c509b/artifacts/d3cc8683f0d43b49_Screenshot%202026-11-30%20131632.png";

const ROOM_PHOTOS = {
  deluxe:
    "https://images.unsplash.com/photo-1757344454333-cc666252e596?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NDh8MHwxfHNlYXJjaHwzfHxtb2Rlcm4lMjBiZWRyb29tJTIwaW50ZXJpb3J8ZW58MHx8fHwxNzk2MDE5NzMxfDA&ixlib=rb-4.1.0&q=85",
  standard:
    "https://images.unsplash.com/photo-1720420021124-4e18564e070f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NDh8MHwxfHNlYXJjaHwyfHxtb2Rlcm4lMjBiZWRyb29tJTIwaW50ZXJpb3J8ZW58MHx8fHwxNzk2MDE5NzMxfDA&ixlib=rb-4.1.0&q=85",
  executive:
    "https://images.unsplash.com/photo-1696762932825-2737db830bbe?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NDh8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBiZWRyb29tJTIwaW50ZXJpb3J8ZW58MHx8fHwxNzk2MDE5NzMxfDA&ixlib=rb-4.1.0&q=85",
  location:
    "https://images.unsplash.com/photo-1696832204235-5676c7ee9105?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODd8MHwxfHNlYXJjaHw0fHxpbmRvbmVzaWElMjBjaXR5JTIwYnVpbGRpbmd8ZW58MHx8fHwxNzk2MDE5NzMxfDA&ixlib=rb-4.1.0&q=85",
};

const FACILITIES = [
  "AC",
  "Kipas angin",
  "Kasur",
  "Lemari",
  "Meja belajar",
  "Wi-Fi",
  "Kamar mandi dalam",
  "Kamar mandi luar",
  "Water heater",
  "Balkon",
  "Smart lock",
  "TV",
];

const ROOM_STATUS = {
  available: "Tersedia",
  occupied: "Terisi",
  maintenance: "Perbaikan",
};

const PAY_STATUS = {
  pending: "Menunggu",
  paid: "Lunas",
  failed: "Gagal",
  expired: "Kedaluwarsa",
  overdue: "Terlambat",
};

const COMPLAINT_STATUS = {
  open: "Dibuka",
  in_progress: "Diproses",
  resolved: "Selesai",
};

const TENANT_STATUS = {
  pending: "Belum menempati",
  active: "Aktif",
  moved_out: "Sudah keluar",
};

const CUSTOM_REQ_STATUS = {
  new: "Baru",
  contacted: "Dihubungi",
  approved: "Disetujui",
  rejected: "Ditolak",
};

const CATEGORY = {
  facilities: "Fasilitas kamar",
  electricity: "Listrik",
  water: "Air",
  internet: "Internet / Wi-Fi",
  cleaning: "Kebersihan",
  keys: "Kunci hilang / rusak",
  security: "Keamanan",
  other: "Lainnya",
};

const ANN_CATEGORY = {
  maintenance: "Pemeliharaan",
  electricity: "Listrik",
  cleaning: "Kebersihan",
  payment: "Pembayaran",
  general: "Informasi umum",
};

const METHOD = {
  qris: "QRIS",
  bca_va: "BCA Virtual Account",
  mandiri_va: "Mandiri Virtual Account",
  bni_va: "BNI Virtual Account",
  bri_va: "BRI Virtual Account",
  permata_va: "Permata Virtual Account",
  gopay: "GoPay",
  dana: "DANA",
  shopeepay: "ShopeePay",
};

const PAY_GROUPS = [
  { id: "qris", label: "QRIS (Rekomendasi)", badge: "Instan · Rp 0" },
  { id: "va", label: "Virtual Account (Transfer Bank)", badge: "Dicek otomatis" },
  { id: "ewallet", label: "E-Wallet / Dompet Digital", badge: "Konfirmasi instan" },
];

const PAY_METHODS_LIST = [
  { id: "qris", group: "qris", label: "QRIS", sub: "GoPay, OVO, DANA, ShopeePay, BCA, Livin', BRImo", fee: 0, expiryMinutes: 15, badge: "Tercepat", icon: QrCode },
  { id: "bca_va", group: "va", label: "BCA Virtual Account", sub: "m-BCA, KlikBCA, ATM BCA", fee: 0, expiryMinutes: 1440, color: "#0060AF", icon: Landmark },
  { id: "mandiri_va", group: "va", label: "Mandiri Virtual Account", sub: "Livin' by Mandiri, ATM Mandiri (Biller 70012)", fee: 0, expiryMinutes: 1440, billerCode: "70012", color: "#003D79", icon: Landmark },
  { id: "bni_va", group: "va", label: "BNI Virtual Account", sub: "BNI Mobile Banking, ATM BNI", fee: 0, expiryMinutes: 1440, color: "#005E6A", icon: Landmark },
  { id: "bri_va", group: "va", label: "BRI Virtual Account", sub: "BRImo, ATM BRI, Internet Banking", fee: 0, expiryMinutes: 1440, color: "#00529C", icon: Landmark },
  { id: "permata_va", group: "va", label: "Permata Virtual Account", sub: "PermataMobile X, ATM Permata & Prima", fee: 0, expiryMinutes: 1440, color: "#007A4D", icon: Landmark },
  { id: "gopay", group: "ewallet", label: "GoPay", sub: "Scan QR atau buka aplikasi Gojek / GoPay", fee: 0, expiryMinutes: 15, color: "#00AED6", icon: Smartphone },
  { id: "dana", group: "ewallet", label: "DANA", sub: "Bayar cepat dari saldo DANA Anda", fee: 0, expiryMinutes: 15, color: "#118EEA", icon: Smartphone },
  { id: "shopeepay", group: "ewallet", label: "ShopeePay", sub: "Scan atau lanjutkan ke aplikasi Shopee", fee: 0, expiryMinutes: 15, color: "#EE4D2D", icon: Smartphone },
];

const isQrMethod = (method) => method === "qris" || method === "gopay" || method === "dana" || method === "shopeepay";
const isVaMethod = (method) => String(method || "").endsWith("_va");
const getMethodMeta = (method) => PAY_METHODS_LIST.find((m) => m.id === method) || PAY_METHODS_LIST[0];

const SUB_KIND = {
  renew: "Perpanjangan",
  upgrade: "Upgrade",
  downgrade: "Downgrade",
  custom: "Custom",
};

const NOTIF_STATUS = {
  delivered: "Terkirim",
  sent: "Dikirim",
  read: "Dibaca",
  simulated: "Simulasi",
  failed: "Gagal",
  queued: "Antrean",
};

const CHANNEL = {
  in_app: "Dalam Aplikasi",
  whatsapp: "WhatsApp",
  email: "Email",
};

const cn = (...classes) => classes.filter(Boolean).join(" ");

const rupiah = (n) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Number(n || 0));

const rupiahShort = (n) => {
  const num = Number(n || 0);
  if (num >= 1_000_000) {
    return `Rp ${(num / 1_000_000).toLocaleString("id-ID", { maximumFractionDigits: 1 })} jt`;
  }
  if (num >= 1_000) return `Rp ${Math.round(num / 1_000)} rb`;
  return rupiah(num);
};

const pad2 = (n) => String(n).padStart(2, "0");
const toLocalIso = (d) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
const todayIso = () => toLocalIso(new Date());
const toPeriod = (d) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}`;
const shiftMonth = (baseDate, offset) => new Date(baseDate.getFullYear(), baseDate.getMonth() + offset, 1);

const addDaysIso = (isoDate, deltaDays) => {
  const [y, m, d] = isoDate.split("-").map(Number);
  return toLocalIso(new Date(y, m - 1, d + deltaDays));
};

const parseIso = (iso) => {
  if (!iso) return null;
  if (/^\d{4}-\d{2}-\d{2}$/.test(iso)) {
    const [y, m, d] = iso.split("-").map(Number);
    return new Date(y, m - 1, d);
  }
  const dt = new Date(iso);
  return Number.isNaN(dt.getTime()) ? null : dt;
};

const fmtDate = (iso) => {
  const d = parseIso(iso);
  if (!d) return "—";
  return new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short", year: "numeric" }).format(d);
};

const fmtDateTime = (iso) => {
  const d = parseIso(iso);
  if (!d) return "—";
  const datePart = new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short", year: "numeric" }).format(d);
  return `${datePart}, ${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
};

const periodLabel = (p) => {
  if (!p) return "—";
  const [y, m] = p.split("-").map(Number);
  return new Intl.DateTimeFormat("id-ID", { month: "long", year: "numeric" }).format(new Date(y, m - 1, 1));
};

const periodShort = (p) => {
  if (!p) return "—";
  const [y, m] = p.split("-").map(Number);
  return new Intl.DateTimeFormat("id-ID", { month: "short", year: "2-digit" }).format(new Date(y, m - 1, 1));
};

const daysBetween = (fromIso, toIso) => {
  const a = parseIso(fromIso);
  const b = parseIso(toIso);
  if (!a || !b) return 0;
  return Math.round((b.getTime() - a.getTime()) / 86_400_000);
};

const uid = (prefix = "id") => `${prefix}_${Math.random().toString(36).slice(2, 8)}${Date.now().toString(36).slice(-4)}`;

const makeRef = (prefix = "KT") => {
  const now = new Date();
  const ym = `${String(now.getFullYear()).slice(-2)}${pad2(now.getMonth() + 1)}`;
  const rand = Math.random().toString(36).slice(2, 10).toUpperCase();
  return `${prefix}-${ym}-${rand}`;
};

const makeVa = (method) => {
  const bankPrefix =
    {
      bca_va: "39012",
      mandiri_va: "89008",
      bni_va: "82770",
      bri_va: "10293",
      permata_va: "89451",
    }[method] || "88001";
  let tail = "";
  for (let i = 0; i < 11; i++) tail += Math.floor(Math.random() * 10);
  return `${bankPrefix}${tail}`;
};

const formatVaDisplay = (va = "") =>
  String(va)
    .replace(/\s+/g, "")
    .replace(/(\d{4})(?=\d)/g, "$1 ")
    .trim();

const getBankGuideTabs = (method, vaDisplay, amountText, billerCode) => {
  const bank = String(method || "").toLowerCase();
  if (bank === "bca_va") {
    return [
      { id: "mobile", label: "m-BCA", steps: ["Buka aplikasi BCA mobile lalu pilih m-BCA dan masukkan kode akses.", "Pilih menu m-Transfer → BCA Virtual Account.", `Masukkan nomor Virtual Account: ${vaDisplay}.`, `Pastikan nama merchant & total tagihan (${amountText}) sudah sesuai.`, "Masukkan PIN m-BCA. Transaksi langsung terverifikasi otomatis."] },
      { id: "atm", label: "ATM BCA", steps: ["Masukkan kartu ATM BCA & PIN Anda.", "Pilih Transaksi Lainnya → Transfer → Ke Rek BCA Virtual Account.", `Masukkan nomor ${vaDisplay} lalu tekan Benar.`, `Konfirmasi rincian dan nominal ${amountText}, lalu tekan Ya.`, "Simpan struk sebagai bukti pembayaran."] },
      { id: "ib", label: "KlikBCA", steps: ["Login ke KlikBCA Individual melalui browser.", "Pilih Transfer Dana → Transfer ke BCA Virtual Account.", `Masukkan nomor ${vaDisplay} lalu klik Lanjutkan.`, `Verifikasi nominal ${amountText}, masukkan respon KeyBCA Appli 1, lalu Kirim.`] },
    ];
  }
  if (bank === "mandiri_va") {
    return [
      { id: "mobile", label: "Livin' Mandiri", steps: ["Login ke aplikasi Livin' by Mandiri.", "Pilih menu Bayar → cari penyedia jasa KOSTRACK / kode " + (billerCode || "70012") + ".", `Masukkan Kode Pembayaran: ${vaDisplay}.`, `Periksa total tagihan (${amountText}), lalu ketuk Lanjut Bayar.`, "Masukkan PIN Livin'. Status akan berubah Lunas otomatis."] },
      { id: "atm", label: "ATM Mandiri", steps: ["Masukkan kartu ATM & PIN Mandiri.", "Pilih Bayar/Beli → Lainnya → Lainnya → Multi Payment.", `Masukkan Kode Perusahaan ${billerCode || "70012"} lalu tekan Benar.`, `Masukkan Kode Bayar ${vaDisplay}, pastikan nominal ${amountText}, lalu tekan 1 dan Ya.`] },
      { id: "ib", label: "Kopra / Web", steps: ["Buka portal Internet Banking Mandiri.", "Pilih menu Pembayaran → Multi Payment.", `Pilih rekening sumber, masukkan kode biller ${billerCode || "70012"} dan VA ${vaDisplay}.`, "Konfirmasi tagihan dan otorisasi dengan token."] },
    ];
  }
  if (bank === "bni_va") {
    return [
      { id: "mobile", label: "BNI Mobile", steps: ["Buka aplikasi BNI Mobile Banking / wondr by BNI.", "Pilih menu Transfer → Virtual Account Billing.", `Masukkan nomor VA ${vaDisplay} pada tab Input Baru.`, `Periksa tagihan (${amountText}), masukkan Password Transaksi, lalu Lanjut.`] },
      { id: "atm", label: "ATM BNI", steps: ["Masukkan kartu ATM BNI & PIN.", "Pilih Menu Lain → Transfer → Dari Rekening Tabungan → Ke Rekening BNI.", `Masukkan nomor Virtual Account ${vaDisplay}.`, `Pastikan nominal ${amountText} benar, tekan Ya untuk memproses.`] },
    ];
  }
  if (bank === "bri_va") {
    return [
      { id: "mobile", label: "BRImo", steps: ["Buka aplikasi BRImo lalu login.", "Pilih menu Pembayaran → BRIVA → Pembayaran Baru.", `Masukkan nomor BRIVA ${vaDisplay} lalu tekan Lanjutkan.`, `Cek nominal (${amountText}), masukkan PIN BRImo, selesai.`] },
      { id: "atm", label: "ATM BRI", steps: ["Masukkan kartu ATM BRI & PIN.", "Pilih Transaksi Lain → Pembayaran → Lainnya → BRIVA.", `Masukkan nomor BRIVA ${vaDisplay} lalu tekan Benar.`, `Konfirmasi nominal ${amountText} dan tekan Ya.`] },
    ];
  }
  return [
    { id: "mobile", label: "Mobile Banking", steps: ["Buka aplikasi PermataMobile X (atau mobile banking lain via jaringan Prima/ATM Bersama).", "Pilih menu Bayar Tagihan → Virtual Account.", `Masukkan nomor ${vaDisplay}.`, `Pastikan total tagihan ${amountText} sesuai, lalu konfirmasi dengan PIN.`] },
    { id: "atm", label: "ATM", steps: ["Pilih Transaksi Lainnya → Pembayaran → Pembayaran Lainnya → Virtual Account.", `Masukkan nomor ${vaDisplay} lalu pilih Benar.`, `Periksa tagihan ${amountText} lalu konfirmasi pembayaran.`] },
  ];
};

const greeting = () => {
  const h = new Date().getHours();
  return h < 11 ? "Selamat pagi" : h < 15 ? "Selamat siang" : h < 18 ? "Selamat sore" : "Selamat malam";
};

const initials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((x) => x[0]?.toUpperCase())
    .join("") || "KT";

const safeCopy = async (text, onToast, msg = "Berhasil disalin") => {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    onToast?.(msg, "success");
  } catch {
    onToast?.("Gagal menyalin ke clipboard", "error");
  }
};

/* ============================================================================
 * 2. OFFICIAL PLANS, SEED DATA (SCHEMA V2) & V1 -> V2 MIGRATION
 * ========================================================================== */

const DEFAULT_PLANS = [
  {
    id: "basic",
    name: "Basic",
    price: 29000,
    room_limit: 10,
    features: [
      "Maksimal 10 kamar (total semua cabang)",
      "Multi-cabang tanpa batas jumlah cabang",
      "Dasbor pemilik & portal penghuni",
      "Tagihan & pembayaran QRIS / VA",
      "Pengingat WhatsApp + email cadangan",
      "Laporan bulanan cetak PDF",
    ],
    recommended: false,
    active: true,
    sort: 1,
  },
  {
    id: "standard",
    name: "Standard",
    price: 49000,
    room_limit: 25,
    features: [
      "Maksimal 25 kamar (total semua cabang)",
      "Semua fitur paket Basic",
      "Perbandingan performa antar cabang",
      "Pengumuman tertarget per cabang",
      "Riwayat penghuni & log audit lengkap",
    ],
    recommended: true,
    active: true,
    sort: 2,
  },
  {
    id: "premium",
    name: "Premium",
    price: 79000,
    room_limit: 50,
    features: [
      "Maksimal 50 kamar (total semua cabang)",
      "Semua fitur paket Standard",
      "Laporan gabungan lintas cabang",
      "Prioritas dukungan WhatsApp",
      "Pendampingan migrasi data awal",
    ],
    recommended: false,
    active: true,
    sort: 3,
  },
];

function createDefaultReminderSettings() {
  return {
    enabled: true,
    days_before: [3, 1],
    on_due_date: true,
    days_after: [1, 3, 7],
    whatsapp_template: "kostrack_tagihan_v1",
    use_email_fallback: true,
    last_run_at: new Date(Date.now() - 4 * 3600_000).toISOString(),
  };
}

function createSampleV1State() {
  const now = new Date();
  const today = toLocalIso(now);
  const curPeriod = toPeriod(now);
  return {
    owner: {
      user_id: "user_owner_demo",
      role: "owner",
      full_name: "Budi Santoso",
      email: "budi.santoso@kostrack.id",
      phone: "081234567890",
      is_admin: true,
      has_property: true,
    },
    property: {
      id: "prop_1",
      owner_id: "user_owner_demo",
      name: "Kos Graha Asri Gubeng",
      address: "Jl. Airlangga No. 42, Gubeng",
      city: "Surabaya",
      phone: "081234567890",
      description: "Properti lama dari skema v1 (single property).",
      demo: true,
    },
    rooms: [
      { id: "v1_r101", number: "101", type: "Standar", floor: 1, rent: 1250000, facilities: ["AC", "Wi-Fi"], description: "Kamar lama v1", status: "occupied", photo_url: ROOM_PHOTOS.standard, demo: true },
      { id: "v1_r102", number: "102", type: "Standar", floor: 1, rent: 1250000, facilities: ["AC", "Wi-Fi"], description: "Kamar lama v1", status: "available", photo_url: ROOM_PHOTOS.standard, demo: true },
    ],
    tenants: [
      { id: "v1_t1", user_id: "u_v1_t1", full_name: "Siti Nurhaliza", email: "siti@example.com", phone: "085712340011", status: "active", room_id: "v1_r101", room_number: "101", move_in_date: addDaysIso(today, -120), move_out_date: null, monthly_rent: 1250000, due_day: 5, notify_whatsapp: true, notify_email: true, demo: true, created_at: now.toISOString() },
    ],
    assignments: [
      { id: "v1_asg1", tenant_id: "v1_t1", room_id: "v1_r101", room_number: "101", start_date: addDaysIso(today, -120), end_date: null },
    ],
    payments: [
      {
        id: "v1_pay1",
        tenant_id: "v1_t1",
        tenant_name: "Siti Nurhaliza",
        room_id: "v1_r101",
        room_number: "101",
        period: curPeriod,
        amount: 1250000,
        due_date: `${curPeriod}-05`,
        status: "paid",
        method: "qris",
        reference: "KT-LEGACY-998877",
        gateway: "demo",
        va_number: null,
        bank: null,
        qr_string: "000201LEGACY",
        expires_at: null,
        paid_at: `${curPeriod}-03T08:15:00.000Z`,
        demo: true,
        created_at: `${curPeriod}-01T00:05:00.000Z`,
        updated_at: `${curPeriod}-03T08:15:00.000Z`,
        events: [{ status: "paid", source: "webhook_demo", note: "Riwayat pembayaran lama v1", at: `${curPeriod}-03T08:15:00.000Z` }],
      },
    ],
    complaints: [
      {
        id: "v1_cmp1",
        code: "KLH-LEGACY1",
        tenant_id: "v1_t1",
        tenant_name: "Siti Nurhaliza",
        room_number: "101",
        title: "Keran kamar 101 agak keras",
        category: "water",
        description: "Keluhan historis dari skema v1.",
        photo_url: null,
        status: "resolved",
        resolution_note: "Sudah dilumasi & normal.",
        created_at: addDaysIso(today, -10) + "T10:00:00.000Z",
        updated_at: addDaysIso(today, -9) + "T12:00:00.000Z",
        demo: true,
        updates: [{ id: "u_v1", status: "resolved", note: "Selesai di v1", author_role: "owner", author_name: "Budi Santoso", created_at: addDaysIso(today, -9) + "T12:00:00.000Z" }],
      },
    ],
    announcements: [
      {
        id: "v1_ann1",
        title: "Pengumuman lama v1",
        body: "Isi pengumuman sebelum migrasi multi-cabang.",
        category: "general",
        publish_date: addDaysIso(today, -5),
        status: "published",
        read_by: ["v1_t1"],
        demo: true,
        created_at: now.toISOString(),
        updated_at: now.toISOString(),
      },
    ],
    notifications: [],
    reminderSettings: createDefaultReminderSettings(),
    plans: [
      { id: "basic", name: "Basic", price: 79000, room_limit: 10, features: [], active: true },
      { id: "standard", name: "Standard", price: 149000, room_limit: 30, features: [], active: true },
      { id: "premium", name: "Premium", price: 299000, room_limit: 100, features: [], active: true },
    ],
    subscription: {
      id: "sub_owner_1",
      plan_id: "basic",
      status: "active",
      is_trial: true,
      start_date: addDaysIso(today, -5),
      expires_at: addDaysIso(today, 9),
      updated_at: now.toISOString(),
      transactions: [],
    },
  };
}

function migrateStateV1ToV2(v1) {
  const nowIso = new Date().toISOString();
  const ownerId = v1.owner?.user_id || "user_owner_demo";
  const firstPropId = v1.property?.id || "prop_1";

  const owners = [
    {
      user_id: ownerId,
      role: "owner",
      full_name: v1.owner?.full_name || "Budi Santoso",
      email: v1.owner?.email || "budi.santoso@kostrack.id",
      phone: v1.owner?.phone || "081234567890",
      is_admin: false,
      created_at: nowIso,
    },
  ];

  const admin = {
    user_id: "user_admin_kostrack",
    role: "admin",
    full_name: "Tim Internal KOSTRACK",
    email: "tim@kostrack.id",
  };

  const properties = [
    {
      id: firstPropId,
      owner_id: ownerId,
      name: v1.property?.name || "Kos Graha Asri Gubeng",
      address: v1.property?.address || "Jl. Airlangga No. 42, Gubeng",
      city: v1.property?.city || "Surabaya",
      phone: v1.property?.phone || "081234567890",
      description: v1.property?.description || "",
      is_archived: false,
      archived_at: null,
      created_at: nowIso,
      demo: !!v1.property?.demo,
    },
  ];

  const rooms = (v1.rooms || []).map((r) => ({
    ...r,
    owner_id: ownerId,
    property_id: r.property_id || firstPropId,
  }));

  const roomById = Object.fromEntries(rooms.map((r) => [r.id, r]));
  const roomByNum = Object.fromEntries(rooms.map((r) => [r.number, r]));

  const tenants = (v1.tenants || []).map((t) => ({
    ...t,
    owner_id: ownerId,
    property_id: t.property_id || (t.room_id ? roomById[t.room_id]?.property_id : null) || firstPropId,
  }));

  const assignments = (v1.assignments || []).map((a) => ({
    ...a,
    owner_id: ownerId,
    property_id: a.property_id || roomById[a.room_id]?.property_id || firstPropId,
  }));

  const payments = (v1.payments || []).map((p) => ({
    ...p,
    owner_id: ownerId,
    property_id: p.property_id || roomById[p.room_id]?.property_id || firstPropId,
  }));

  const complaints = (v1.complaints || []).map((c) => {
    const matchedRoom = c.room_id ? roomById[c.room_id] : roomByNum[c.room_number];
    return {
      ...c,
      owner_id: ownerId,
      property_id: c.property_id || matchedRoom?.property_id || firstPropId,
      room_id: c.room_id || matchedRoom?.id || null,
    };
  });

  const announcements = (v1.announcements || []).map((a) => ({
    ...a,
    owner_id: ownerId,
    target_scope: a.target_scope || "all",
    property_ids: Array.isArray(a.property_ids) ? a.property_ids : [],
  }));

  const notifications = (v1.notifications || []).map((n) => ({
    ...n,
    owner_id: n.owner_id || ownerId,
    property_id: n.property_id || firstPropId,
  }));

  const reminderSettingsByOwner = {
    [ownerId]: v1.reminderSettings || createDefaultReminderSettings(),
  };

  const oldSub = v1.subscription || {};
  const subscriptionsByOwner = {
    [ownerId]: {
      id: oldSub.id || `sub_${ownerId}`,
      owner_id: ownerId,
      plan_id: oldSub.plan_id || "basic",
      status: oldSub.status || "active",
      is_trial: !!oldSub.is_trial,
      start_date: oldSub.start_date || todayIso(),
      expires_at: oldSub.expires_at || addDaysIso(todayIso(), 14),
      custom_room_limit: null,
      custom_price: null,
      custom_expires_at: null,
      custom_note: null,
      updated_at: nowIso,
      transactions: Array.isArray(oldSub.transactions) ? oldSub.transactions : [],
    },
  };

  return {
    schema_version: SCHEMA_VERSION,
    migrated_from_v1_at: nowIso,
    admin,
    owners,
    properties,
    rooms,
    tenants,
    assignments,
    payments,
    complaints,
    announcements,
    notifications,
    reminderSettingsByOwner,
    plans: DEFAULT_PLANS.map((p) => ({ ...p })),
    subscriptionsByOwner,
    custom_requests: [],
  };
}

function createSeedStateV2() {
  const now = new Date();
  const today = toLocalIso(now);
  const curPeriod = toPeriod(now);

  const admin = {
    user_id: "user_admin_kostrack",
    role: "admin",
    full_name: "Tim Internal KOSTRACK",
    email: "tim@kostrack.id",
  };

  const owners = [
    {
      user_id: "user_owner_demo",
      role: "owner",
      full_name: "Budi Santoso",
      email: "budi.santoso@kostrack.id",
      phone: "081234567890",
      is_admin: false,
      created_at: shiftMonth(now, -8).toISOString(),
    },
    {
      user_id: "user_owner_siti",
      role: "owner",
      full_name: "Siti Rahma",
      email: "siti.rahma@kostrack.id",
      phone: "081399001122",
      is_admin: false,
      created_at: shiftMonth(now, -2).toISOString(),
    },
  ];

  const properties = [
    {
      id: "prop_1",
      owner_id: "user_owner_demo",
      name: "Kos Graha Asri Gubeng",
      address: "Jl. Airlangga No. 42, Gubeng",
      city: "Surabaya",
      phone: "081234567890",
      description:
        "Cabang pertama dekat Kampus UNAIR Kampus B. Dilengkapi CCTV 24 jam, Wi-Fi fiber 100 Mbps, parkir motor beratap, dan dapur bersama.",
      is_archived: false,
      archived_at: null,
      created_at: shiftMonth(now, -8).toISOString(),
      demo: true,
    },
    {
      id: "prop_2",
      owner_id: "user_owner_demo",
      name: "Kos Graha Asri Sukolilo",
      address: "Jl. Keputih Permai Blok C-12, Sukolilo",
      city: "Surabaya",
      phone: "081234567891",
      description:
        "Cabang kedua dekat ITS Surabaya. Kamar modern minimalis dengan akses smart lock dan area komunal luas.",
      is_archived: false,
      archived_at: null,
      created_at: shiftMonth(now, -4).toISOString(),
      demo: true,
    },
    {
      id: "prop_siti_1",
      owner_id: "user_owner_siti",
      name: "Kos Melati Wonokromo",
      address: "Jl. Diponegoro No. 88, Wonokromo",
      city: "Surabaya",
      phone: "081399001122",
      description: "Properti milik pemilik berbeda (Siti Rahma) untuk pembuktian isolasi data antar akun.",
      is_archived: false,
      archived_at: null,
      created_at: shiftMonth(now, -2).toISOString(),
      demo: true,
    },
  ];

  const rooms = [
    // Owner 1 - Cabang Gubeng (10 kamar)
    { id: "r_101", owner_id: "user_owner_demo", property_id: "prop_1", number: "101", type: "Standar", floor: 1, rent: 1250000, facilities: ["Kipas angin", "Kasur", "Lemari", "Meja belajar", "Wi-Fi", "Kamar mandi luar"], description: "Ventilasi lancar menghadap taman depan.", status: "occupied", photo_url: ROOM_PHOTOS.standard, demo: true },
    { id: "r_102", owner_id: "user_owner_demo", property_id: "prop_1", number: "102", type: "Standar", floor: 1, rent: 1250000, facilities: ["AC", "Kasur", "Lemari", "Meja belajar", "Wi-Fi", "Kamar mandi luar"], description: "Kamar lantai dasar dekat dapur bersama.", status: "occupied", photo_url: ROOM_PHOTOS.standard, demo: true },
    { id: "r_103", owner_id: "user_owner_demo", property_id: "prop_1", number: "103", type: "Standar", floor: 1, rent: 1300000, facilities: ["AC", "Kasur", "Lemari", "Meja belajar", "Wi-Fi", "Kamar mandi dalam"], description: "Siap huni, pencahayaan alami baik.", status: "available", photo_url: ROOM_PHOTOS.standard, demo: true },
    { id: "r_104", owner_id: "user_owner_demo", property_id: "prop_1", number: "104", type: "Deluxe", floor: 1, rent: 1750000, facilities: ["AC", "Kasur", "Lemari", "Meja belajar", "Wi-Fi", "Kamar mandi dalam", "Water heater"], description: "Kamar tipe Deluxe A dengan meja kayu minimalis.", status: "occupied", photo_url: ROOM_PHOTOS.deluxe, demo: true },
    { id: "r_105", owner_id: "user_owner_demo", property_id: "prop_1", number: "105", type: "Standar", floor: 1, rent: 1250000, facilities: ["AC", "Kasur", "Lemari", "Wi-Fi", "Kamar mandi luar"], description: "Perbaikan plafon & cat ulang.", status: "maintenance", photo_url: ROOM_PHOTOS.standard, demo: true },
    { id: "r_201", owner_id: "user_owner_demo", property_id: "prop_1", number: "201", type: "Deluxe", floor: 2, rent: 1800000, facilities: ["AC", "Kasur", "Lemari", "Meja belajar", "Wi-Fi", "Kamar mandi dalam", "Water heater"], description: "Posisi sudut lantai 2 dengan jendela besar.", status: "occupied", photo_url: ROOM_PHOTOS.deluxe, demo: true },
    { id: "r_202", owner_id: "user_owner_demo", property_id: "prop_1", number: "202", type: "Standar", floor: 2, rent: 1300000, facilities: ["AC", "Kasur", "Lemari", "Meja belajar", "Wi-Fi", "Kamar mandi dalam"], description: "Bersih & siap huni kembali.", status: "available", photo_url: ROOM_PHOTOS.standard, demo: true },
    { id: "r_203", owner_id: "user_owner_demo", property_id: "prop_1", number: "203", type: "Deluxe", floor: 2, rent: 1750000, facilities: ["AC", "Kasur", "Lemari", "Meja belajar", "Wi-Fi", "Kamar mandi dalam", "TV"], description: "Termasuk Smart TV 32 inci.", status: "occupied", photo_url: ROOM_PHOTOS.deluxe, demo: true },
    { id: "r_204", owner_id: "user_owner_demo", property_id: "prop_1", number: "204", type: "Eksekutif", floor: 2, rent: 2100000, facilities: ["AC", "Kasur", "Lemari", "Meja belajar", "Wi-Fi", "Kamar mandi dalam", "Water heater", "Balkon", "Smart lock"], description: "Eksekutif balkon timur + smart lock.", status: "occupied", photo_url: ROOM_PHOTOS.executive, demo: true },
    { id: "r_205", owner_id: "user_owner_demo", property_id: "prop_1", number: "205", type: "Eksekutif", floor: 2, rent: 2150000, facilities: ["AC", "Kasur", "Lemari", "Meja belajar", "Wi-Fi", "Kamar mandi dalam", "Water heater", "Balkon", "Smart lock", "TV"], description: "Unit terluas menghadap kota.", status: "available", photo_url: ROOM_PHOTOS.executive, demo: true },

    // Owner 1 - Cabang Sukolilo (5 kamar — sengaja memiliki nomor "101" dan "102")
    { id: "r_sk_101", owner_id: "user_owner_demo", property_id: "prop_2", number: "101", type: "Deluxe", floor: 1, rent: 1650000, facilities: ["AC", "Kasur", "Lemari", "Wi-Fi", "Kamar mandi dalam", "Smart lock"], description: "Kamar 101 Cabang Sukolilo — boleh sama nomornya dengan Cabang Gubeng.", status: "occupied", photo_url: ROOM_PHOTOS.deluxe, demo: true },
    { id: "r_sk_102", owner_id: "user_owner_demo", property_id: "prop_2", number: "102", type: "Deluxe", floor: 1, rent: 1650000, facilities: ["AC", "Kasur", "Lemari", "Wi-Fi", "Kamar mandi dalam"], description: "Dekat pintu samping dan parkir.", status: "occupied", photo_url: ROOM_PHOTOS.deluxe, demo: true },
    { id: "r_sk_103", owner_id: "user_owner_demo", property_id: "prop_2", number: "103", type: "Standar", floor: 1, rent: 1400000, facilities: ["AC", "Kasur", "Wi-Fi", "Kamar mandi dalam"], description: "Cocok untuk mahasiswa tingkat akhir.", status: "available", photo_url: ROOM_PHOTOS.standard, demo: true },
    { id: "r_sk_201", owner_id: "user_owner_demo", property_id: "prop_2", number: "201", type: "Eksekutif", floor: 2, rent: 1950000, facilities: ["AC", "Kasur", "Lemari", "Wi-Fi", "Kamar mandi dalam", "Balkon", "Water heater"], description: "Balkon tenang menghadap barat.", status: "occupied", photo_url: ROOM_PHOTOS.executive, demo: true },
    { id: "r_sk_202", owner_id: "user_owner_demo", property_id: "prop_2", number: "202", type: "Standar", floor: 2, rent: 1400000, facilities: ["AC", "Kasur", "Wi-Fi", "Kamar mandi dalam"], description: "Siap huni bulan ini.", status: "available", photo_url: ROOM_PHOTOS.standard, demo: true },

    // Owner 2 - Siti Rahma / Kos Melati Wonokromo (3 kamar — terisolasi!)
    { id: "r_st_101", owner_id: "user_owner_siti", property_id: "prop_siti_1", number: "101", type: "Standar", floor: 1, rent: 1100000, facilities: ["AC", "Kasur", "Wi-Fi"], description: "Unit Kos Melati 101.", status: "occupied", photo_url: ROOM_PHOTOS.standard, demo: true },
    { id: "r_st_102", owner_id: "user_owner_siti", property_id: "prop_siti_1", number: "102", type: "Deluxe", floor: 1, rent: 1500000, facilities: ["AC", "Kasur", "Wi-Fi", "Kamar mandi dalam"], description: "Unit Kos Melati 102.", status: "occupied", photo_url: ROOM_PHOTOS.deluxe, demo: true },
    { id: "r_st_103", owner_id: "user_owner_siti", property_id: "prop_siti_1", number: "103", type: "Standar", floor: 1, rent: 1100000, facilities: ["Kipas angin", "Kasur", "Wi-Fi"], description: "Unit Kos Melati 103.", status: "available", photo_url: ROOM_PHOTOS.standard, demo: true },
  ];

  const tenants = [
    // Gubeng tenants
    { id: "t_rizky", owner_id: "user_owner_demo", property_id: "prop_1", user_id: "user_tenant_demo", full_name: "Rizky Pratama", email: "rizky.pratama@example.com", phone: "081298765432", status: "active", room_id: "r_204", room_number: "204", move_in_date: toLocalIso(shiftMonth(now, -6)), move_out_date: null, monthly_rent: 2100000, due_day: Math.min(28, Math.max(5, now.getDate() + 3)), notify_whatsapp: true, notify_email: true, demo: true, created_at: shiftMonth(now, -6).toISOString() },
    { id: "t_siti", owner_id: "user_owner_demo", property_id: "prop_1", user_id: "user_siti", full_name: "Siti Nurhaliza", email: "siti.nurhaliza@example.com", phone: "085712340011", status: "active", room_id: "r_101", room_number: "101", move_in_date: toLocalIso(shiftMonth(now, -8)), move_out_date: null, monthly_rent: 1250000, due_day: 5, notify_whatsapp: true, notify_email: true, demo: true, created_at: shiftMonth(now, -8).toISOString() },
    { id: "t_dimas", owner_id: "user_owner_demo", property_id: "prop_1", user_id: "user_dimas", full_name: "Dimas Arya Wicaksono", email: "dimas.arya@example.com", phone: "082133445566", status: "active", room_id: "r_102", room_number: "102", move_in_date: toLocalIso(shiftMonth(now, -5)), move_out_date: null, monthly_rent: 1250000, due_day: 1, notify_whatsapp: true, notify_email: false, demo: true, created_at: shiftMonth(now, -5).toISOString() },
    { id: "t_putri", owner_id: "user_owner_demo", property_id: "prop_1", user_id: "user_putri", full_name: "Putri Ayu Lestari", email: "putri.ayu@example.com", phone: "081355667788", status: "active", room_id: "r_201", room_number: "201", move_in_date: toLocalIso(shiftMonth(now, -7)), move_out_date: null, monthly_rent: 1800000, due_day: 5, notify_whatsapp: true, notify_email: true, demo: true, created_at: shiftMonth(now, -7).toISOString() },
    { id: "t_fajar", owner_id: "user_owner_demo", property_id: "prop_1", user_id: null, full_name: "Fajar Nugroho", email: "fajar.nugroho@example.com", phone: "087811223344", status: "active", room_id: "r_203", room_number: "203", move_in_date: toLocalIso(shiftMonth(now, -4)), move_out_date: null, monthly_rent: 1750000, due_day: 25, notify_whatsapp: true, notify_email: true, demo: true, created_at: shiftMonth(now, -4).toISOString() },
    { id: "t_anisa", owner_id: "user_owner_demo", property_id: "prop_1", user_id: "user_anisa", full_name: "Anisa Rahmawati", email: "anisa.rahmawati@example.com", phone: "085299887766", status: "active", room_id: "r_104", room_number: "104", move_in_date: toLocalIso(shiftMonth(now, -9)), move_out_date: null, monthly_rent: 1750000, due_day: 5, notify_whatsapp: true, notify_email: true, demo: true, created_at: shiftMonth(now, -9).toISOString() },
    { id: "t_yoga", owner_id: "user_owner_demo", property_id: "prop_1", user_id: "user_yoga", full_name: "Yoga Saputra", email: "yoga.saputra@example.com", phone: "081900112233", status: "moved_out", room_id: null, room_number: "202", move_in_date: toLocalIso(shiftMonth(now, -10)), move_out_date: toLocalIso(shiftMonth(now, -1)), monthly_rent: 1300000, due_day: 10, notify_whatsapp: false, notify_email: true, demo: true, created_at: shiftMonth(now, -10).toISOString() },

    // Sukolilo tenants
    { id: "t_bagas", owner_id: "user_owner_demo", property_id: "prop_2", user_id: "user_bagas", full_name: "Bagas Mahendra", email: "bagas.mahendra@example.com", phone: "081277001122", status: "active", room_id: "r_sk_101", room_number: "101", move_in_date: toLocalIso(shiftMonth(now, -4)), move_out_date: null, monthly_rent: 1650000, due_day: 5, notify_whatsapp: true, notify_email: true, demo: true, created_at: shiftMonth(now, -4).toISOString() },
    { id: "t_nabila", owner_id: "user_owner_demo", property_id: "prop_2", user_id: "user_nabila", full_name: "Nabila Azzahra", email: "nabila.azzahra@example.com", phone: "085688990011", status: "active", room_id: "r_sk_102", room_number: "102", move_in_date: toLocalIso(shiftMonth(now, -3)), move_out_date: null, monthly_rent: 1650000, due_day: 2, notify_whatsapp: true, notify_email: true, demo: true, created_at: shiftMonth(now, -3).toISOString() },
    { id: "t_rehan", owner_id: "user_owner_demo", property_id: "prop_2", user_id: "user_rehan", full_name: "Rehan Kurniawan", email: "rehan.kurniawan@example.com", phone: "082244556677", status: "active", room_id: "r_sk_201", room_number: "201", move_in_date: toLocalIso(shiftMonth(now, -3)), move_out_date: null, monthly_rent: 1950000, due_day: 10, notify_whatsapp: true, notify_email: true, demo: true, created_at: shiftMonth(now, -3).toISOString() },

    // Siti Rahma (Owner 2) tenants
    { id: "t_siti_dina", owner_id: "user_owner_siti", property_id: "prop_siti_1", user_id: "user_dina", full_name: "Dina Marlina", email: "dina.marlina@example.com", phone: "081700991122", status: "active", room_id: "r_st_101", room_number: "101", move_in_date: toLocalIso(shiftMonth(now, -2)), move_out_date: null, monthly_rent: 1100000, due_day: 5, notify_whatsapp: true, notify_email: true, demo: true, created_at: shiftMonth(now, -2).toISOString() },
    { id: "t_siti_toni", owner_id: "user_owner_siti", property_id: "prop_siti_1", user_id: "user_toni", full_name: "Toni Setiawan", email: "toni.setiawan@example.com", phone: "081800992233", status: "active", room_id: "r_st_102", room_number: "102", move_in_date: toLocalIso(shiftMonth(now, -2)), move_out_date: null, monthly_rent: 1500000, due_day: 5, notify_whatsapp: true, notify_email: true, demo: true, created_at: shiftMonth(now, -2).toISOString() },
  ];

  const assignments = [
    ...tenants
      .filter((t) => t.status === "active")
      .map((t) => ({
        id: `asg_${t.id}`,
        owner_id: t.owner_id,
        property_id: t.property_id,
        tenant_id: t.id,
        room_id: t.room_id,
        room_number: t.room_number,
        start_date: t.move_in_date,
        end_date: null,
      })),
    {
      id: "asg_t_yoga",
      owner_id: "user_owner_demo",
      property_id: "prop_1",
      tenant_id: "t_yoga",
      room_id: "r_202",
      room_number: "202",
      start_date: toLocalIso(shiftMonth(now, -10)),
      end_date: toLocalIso(shiftMonth(now, -1)),
    },
  ];

  const methodsCycle = ["qris", "bca_va", "bni_va", "bri_va", "permata_va"];
  const payments = [];
  let seq = 1;

  for (let mOffset = -5; mOffset <= 0; mOffset++) {
    const dt = shiftMonth(now, mOffset);
    const period = toPeriod(dt);
    const ymTag = `${String(dt.getFullYear()).slice(-2)}${pad2(dt.getMonth() + 1)}`;

    tenants.forEach((t, idx) => {
      if (t.id === "t_yoga" && mOffset > -2) return;
      if ((t.id === "t_fajar" || t.id === "t_dimas" || t.id === "t_bagas") && mOffset < -3) return;
      if ((t.id === "t_nabila" || t.id === "t_rehan") && mOffset < -2) return;
      if (t.owner_id === "user_owner_siti" && mOffset < -1) return;

      const dueDate = `${period}-${pad2(Math.min(28, t.due_day))}`;
      const isCurrent = mOffset === 0;
      let status = "paid";
      let method = methodsCycle[(idx + seq) % methodsCycle.length];
      let paidAt = `${period}-${pad2(Math.min(28, Math.max(1, t.due_day - 1)))}T09:${pad2(12 + (idx * 7) % 40)}:00.000Z`;
      let ref = `KT-${ymTag}-${String(10000000 + seq * 7919).slice(0, 8)}`;
      let gateway = "demo";
      let vaNumber = method === "qris" ? null : makeVa(method);
      let qrString = method === "qris" ? `00020101021226KOSTRACK${ref}${t.monthly_rent}` : null;
      let expiresAt = null;

      if (isCurrent) {
        if (t.id === "t_rizky" || t.id === "t_bagas") {
          status = "pending";
          method = null;
          paidAt = null;
          ref = null;
          gateway = null;
          vaNumber = null;
          qrString = null;
        } else if (t.id === "t_dimas" || t.id === "t_nabila") {
          status = "overdue";
          method = null;
          paidAt = null;
          ref = null;
          gateway = null;
          vaNumber = null;
          qrString = null;
        } else if (t.id === "t_fajar") {
          status = "pending";
          method = "bca_va";
          paidAt = null;
          vaNumber = "3901208781122334";
          qrString = null;
          expiresAt = new Date(now.getTime() + 14 * 3600_000).toISOString();
        }
      }

      const events = [
        { status: "pending", source: "system", note: `Tagihan ${periodLabel(period)} dibuat otomatis`, at: `${period}-01T00:05:00.000Z` },
      ];
      if (status === "paid") {
        events.push({ status: "paid", source: "webhook_demo", note: `Terverifikasi melalui ${METHOD[method]} (${ref})`, at: paidAt });
      } else if (status === "overdue") {
        events.push({ status: "overdue", source: "scheduler", note: "Melewati tanggal jatuh tempo tanpa pembayaran", at: addDaysIso(dueDate, 1) + "T01:00:00.000Z" });
      } else if (status === "pending" && ref) {
        events.push({ status: "pending", source: "checkout", note: `Permintaan ${METHOD[method]} dibuat`, at: new Date(now.getTime() - 2 * 3600_000).toISOString() });
      }

      payments.push({
        id: `pay_${t.id}_${period}`,
        owner_id: t.owner_id,
        property_id: t.property_id,
        tenant_id: t.id,
        tenant_name: t.full_name,
        room_id: t.room_id || "r_202",
        room_number: t.room_number,
        period,
        amount: t.monthly_rent,
        due_date: dueDate,
        status,
        method,
        reference: ref,
        gateway,
        va_number: vaNumber,
        bank: method && method !== "qris" ? method.replace("_va", "").toUpperCase() : null,
        qr_string: qrString,
        expires_at: expiresAt,
        paid_at: paidAt,
        demo: true,
        created_at: `${period}-01T00:05:00.000Z`,
        updated_at: paidAt || `${period}-01T00:05:00.000Z`,
        events,
      });
      seq++;
    });
  }

  const complaints = [
    {
      id: "cmp_1",
      owner_id: "user_owner_demo",
      property_id: "prop_1",
      room_id: "r_204",
      code: "KLH-261201",
      tenant_id: "t_rizky",
      tenant_name: "Rizky Pratama",
      room_number: "204",
      title: "AC kamar 204 kurang dingin",
      category: "facilities",
      description: "Sudah disetel 18°C sejak dua malam lalu tetapi udara masih hangat. Kemungkinan butuh cuci filter.",
      photo_url: ROOM_PHOTOS.executive,
      status: "in_progress",
      resolution_note: null,
      created_at: new Date(now.getTime() - 2 * 86400_000).toISOString(),
      updated_at: new Date(now.getTime() - 1 * 86400_000).toISOString(),
      demo: true,
      updates: [
        { id: "u_1", status: "open", note: "Keluhan diterima oleh sistem.", author_role: "tenant", author_name: "Rizky Pratama", created_at: new Date(now.getTime() - 2 * 86400_000).toISOString() },
        { id: "u_2", status: "in_progress", note: "Teknisi AC dijadwalkan datang besok pukul 10.00 WIB.", author_role: "owner", author_name: "Budi Santoso", created_at: new Date(now.getTime() - 1 * 86400_000).toISOString() },
      ],
    },
    {
      id: "cmp_2",
      owner_id: "user_owner_demo",
      property_id: "prop_1",
      room_id: "r_203",
      code: "KLH-261202",
      tenant_id: "t_fajar",
      tenant_name: "Fajar Nugroho",
      room_number: "203",
      title: "Wi-Fi lantai 2 sering putus malam hari",
      category: "internet",
      description: "Mulai jam 21.00 sampai 23.00 sinyal Wi-Fi lantai 2 hilang muncul.",
      photo_url: null,
      status: "open",
      resolution_note: null,
      created_at: new Date(now.getTime() - 18 * 3600_000).toISOString(),
      updated_at: new Date(now.getTime() - 18 * 3600_000).toISOString(),
      demo: true,
      updates: [{ id: "u_3", status: "open", note: "Keluhan diterima oleh sistem.", author_role: "tenant", author_name: "Fajar Nugroho", created_at: new Date(now.getTime() - 18 * 3600_000).toISOString() }],
    },
    {
      id: "cmp_3",
      owner_id: "user_owner_demo",
      property_id: "prop_2",
      room_id: "r_sk_101",
      code: "KLH-261205",
      tenant_id: "t_bagas",
      tenant_name: "Bagas Mahendra",
      room_number: "101",
      title: "Baterai smart lock kamar 101 lemah",
      category: "keys",
      description: "Indikator pintu kamar 101 Sukolilo berkedip merah saat dibuka.",
      photo_url: null,
      status: "open",
      resolution_note: null,
      created_at: new Date(now.getTime() - 5 * 3600_000).toISOString(),
      updated_at: new Date(now.getTime() - 5 * 3600_000).toISOString(),
      demo: true,
      updates: [{ id: "u_sk_1", status: "open", note: "Keluhan diterima oleh sistem.", author_role: "tenant", author_name: "Bagas Mahendra", created_at: new Date(now.getTime() - 5 * 3600_000).toISOString() }],
    },
    {
      id: "cmp_4",
      owner_id: "user_owner_demo",
      property_id: "prop_1",
      room_id: "r_101",
      code: "KLH-261118",
      tenant_id: "t_siti",
      tenant_name: "Siti Nurhaliza",
      room_number: "101",
      title: "Lampu lorong depan kamar 101 mati",
      category: "electricity",
      description: "Lampu LED lorong lantai 1 mati semalam.",
      photo_url: null,
      status: "resolved",
      resolution_note: "Bohlam diganti LED Phillips 14W baru.",
      created_at: new Date(now.getTime() - 14 * 86400_000).toISOString(),
      updated_at: new Date(now.getTime() - 12 * 86400_000).toISOString(),
      demo: true,
      updates: [
        { id: "u_5", status: "open", note: "Keluhan diterima.", author_role: "tenant", author_name: "Siti Nurhaliza", created_at: new Date(now.getTime() - 14 * 86400_000).toISOString() },
        { id: "u_7", status: "resolved", note: "Lampu sudah menyala normal.", author_role: "owner", author_name: "Budi Santoso", created_at: new Date(now.getTime() - 12 * 86400_000).toISOString() },
      ],
    },
    {
      id: "cmp_siti_1",
      owner_id: "user_owner_siti",
      property_id: "prop_siti_1",
      room_id: "r_st_101",
      code: "KLH-MLT-01",
      tenant_id: "t_siti_dina",
      tenant_name: "Dina Marlina",
      room_number: "101",
      title: "RAHASIA PEMILIK LAIN: Pagar depan Wonokromo macet",
      category: "security",
      description: "Keluhan milik akun Siti Rahma — tidak boleh terlihat oleh Budi Santoso.",
      photo_url: null,
      status: "open",
      resolution_note: null,
      created_at: new Date(now.getTime() - 3 * 3600_000).toISOString(),
      updated_at: new Date(now.getTime() - 3 * 3600_000).toISOString(),
      demo: true,
      updates: [{ id: "u_st_1", status: "open", note: "Keluhan diterima.", author_role: "tenant", author_name: "Dina Marlina", created_at: new Date(now.getTime() - 3 * 3600_000).toISOString() }],
    },
  ];

  const announcements = [
    {
      id: "ann_1",
      owner_id: "user_owner_demo",
      title: "Pembersihan Tandon Air Rutin (Gubeng)",
      body: "Halo penghuni Kos Graha Asri Gubeng,\n\nPada Sabtu mendatang pukul 08.00–12.00 WIB akan dilakukan pengurasan tandon air atas. Mohon tampung air secukupnya.",
      category: "maintenance",
      publish_date: addDaysIso(today, -1),
      status: "published",
      target_scope: "selected",
      property_ids: ["prop_1"],
      read_by: ["t_siti", "t_putri"],
      demo: true,
      created_at: new Date(now.getTime() - 86400_000).toISOString(),
      updated_at: new Date(now.getTime() - 86400_000).toISOString(),
    },
    {
      id: "ann_2",
      owner_id: "user_owner_demo",
      title: "Jadwal Pengambilan Sampah Baru (Semua Cabang)",
      body: "Efektif minggu ini, pengambilan sampah di seluruh cabang Gubeng & Sukolilo berlangsung setiap Senin, Rabu, dan Sabtu pukul 07.00 WIB.",
      category: "cleaning",
      publish_date: addDaysIso(today, -5),
      status: "published",
      target_scope: "all",
      property_ids: [],
      read_by: ["t_rizky", "t_siti", "t_bagas"],
      demo: true,
      created_at: new Date(now.getTime() - 5 * 86400_000).toISOString(),
      updated_at: new Date(now.getTime() - 5 * 86400_000).toISOString(),
    },
    {
      id: "ann_sk_1",
      owner_id: "user_owner_demo",
      title: "Upgrade Router Wi-Fi Khusus Cabang Sukolilo",
      body: "Halo penghuni Kos Graha Asri Sukolilo,\n\nMalam ini pukul 22.00 WIB dilakukan pemasangan access point lantai 2. Jaringan mungkin terputus ±10 menit.",
      category: "maintenance",
      publish_date: addDaysIso(today, -2),
      status: "published",
      target_scope: "selected",
      property_ids: ["prop_2"],
      read_by: ["t_nabila"],
      demo: true,
      created_at: new Date(now.getTime() - 2 * 86400_000).toISOString(),
      updated_at: new Date(now.getTime() - 2 * 86400_000).toISOString(),
    },
    {
      id: "ann_4",
      owner_id: "user_owner_demo",
      title: "Servis Rutin AC Semester Genap (Draf)",
      body: "Konfirmasi jadwal pasti pencucian AC lintas cabang akan segera menyusul.",
      category: "maintenance",
      publish_date: addDaysIso(today, 7),
      status: "draft",
      target_scope: "all",
      property_ids: [],
      read_by: [],
      demo: true,
      created_at: now.toISOString(),
      updated_at: now.toISOString(),
    },
    {
      id: "ann_siti_1",
      owner_id: "user_owner_siti",
      title: "Aturan Parkir Kos Melati Wonokromo",
      body: "Pengumuman khusus milik akun Siti Rahma (tidak tampil di akun Budi).",
      category: "general",
      publish_date: addDaysIso(today, -1),
      status: "published",
      target_scope: "all",
      property_ids: [],
      read_by: [],
      demo: true,
      created_at: now.toISOString(),
      updated_at: now.toISOString(),
    },
  ];

  const notifications = [
    { id: "ntf_1", owner_id: "user_owner_demo", property_id: "prop_1", tenant_id: "t_rizky", tenant_name: "Rizky Pratama", payment_id: `pay_t_rizky_${curPeriod}`, audience: "tenant", channel: "in_app", kind: "reminder_before_3", title: "Pengingat Tagihan · Gubeng", recipient: "Rizky Pratama", message: `Sewa ${periodLabel(curPeriod)} (${rupiah(2100000)}) jatuh tempo 3 hari lagi.`, status: "delivered", provider: "in_app", error: null, created_at: new Date(now.getTime() - 4 * 3600_000).toISOString() },
    { id: "ntf_2", owner_id: "user_owner_demo", property_id: "prop_1", tenant_id: "t_rizky", tenant_name: "Rizky Pratama", payment_id: `pay_t_rizky_${curPeriod}`, audience: "tenant", channel: "whatsapp", kind: "reminder_before_3", title: "Pengingat WhatsApp · Gubeng", recipient: "081298765432", message: `[Kos Graha Asri Gubeng] Halo Rizky, tagihan ${periodLabel(curPeriod)} (${rupiah(2100000)}) jatuh tempo 3 hari lagi.`, status: "simulated", provider: "demo", error: null, created_at: new Date(now.getTime() - 4 * 3600_000).toISOString() },
    { id: "ntf_3", owner_id: "user_owner_demo", property_id: "prop_2", tenant_id: "t_nabila", tenant_name: "Nabila Azzahra", payment_id: `pay_t_nabila_${curPeriod}`, audience: "tenant", channel: "whatsapp", kind: "reminder_overdue_3", title: "Pengingat Terlambat · Sukolilo", recipient: "085688990011", message: `[Kos Graha Asri Sukolilo] Halo Nabila, tagihan ${periodLabel(curPeriod)} (${rupiah(1650000)}) sudah melewati jatuh tempo.`, status: "simulated", provider: "demo", error: null, created_at: new Date(now.getTime() - 8 * 3600_000).toISOString() },
    { id: "ntf_4", owner_id: "user_owner_demo", property_id: "prop_2", tenant_id: "t_bagas", tenant_name: "Bagas Mahendra", payment_id: null, audience: "owner", channel: "in_app", kind: "complaint_new", title: "Keluhan Baru · KLH-261205", recipient: "Budi Santoso", message: "[Sukolilo] Bagas Mahendra (Kamar 101): Baterai smart lock lemah.", status: "delivered", provider: "in_app", error: null, created_at: new Date(now.getTime() - 5 * 3600_000).toISOString() },
    { id: "ntf_admin_1", owner_id: "user_owner_siti", property_id: null, tenant_id: null, tenant_name: null, payment_id: null, audience: "admin", channel: "email", kind: "custom_request_new", title: "Pengajuan Paket Custom Baru · CST-261201", recipient: "tim@kostrack.id", message: "Siti Rahma mengajukan paket Custom (3 cabang, estimasi 68 kamar).", status: "simulated", provider: "demo_email", error: null, created_at: new Date(now.getTime() - 20 * 3600_000).toISOString() },
  ];

  const reminderSettingsByOwner = {
    user_owner_demo: createDefaultReminderSettings(),
    user_owner_siti: createDefaultReminderSettings(),
  };

  const subscriptionsByOwner = {
    user_owner_demo: {
      id: "sub_owner_demo",
      owner_id: "user_owner_demo",
      plan_id: "standard",
      status: "active",
      is_trial: false,
      start_date: addDaysIso(today, -12),
      expires_at: addDaysIso(today, 18),
      custom_room_limit: null,
      custom_price: null,
      custom_expires_at: null,
      custom_note: null,
      updated_at: now.toISOString(),
      transactions: [
        {
          id: "subtx_seed_1",
          plan_id: "standard",
          plan_name: "Standard",
          amount: 49000,
          kind: "upgrade",
          method: "qris",
          reference: "SUB-2612-STD001",
          status: "paid",
          gateway: "demo",
          created_at: addDaysIso(today, -12) + "T10:00:00.000Z",
          paid_at: addDaysIso(today, -12) + "T10:03:00.000Z",
        },
      ],
    },
    user_owner_siti: {
      id: "sub_owner_siti",
      owner_id: "user_owner_siti",
      plan_id: "basic",
      status: "active",
      is_trial: true,
      start_date: addDaysIso(today, -4),
      expires_at: addDaysIso(today, 10),
      custom_room_limit: null,
      custom_price: null,
      custom_expires_at: null,
      custom_note: null,
      updated_at: now.toISOString(),
      transactions: [],
    },
  };

  const custom_requests = [
    {
      id: "creq_seed_1",
      code: "CST-261201",
      owner_id: "user_owner_siti",
      full_name: "Siti Rahma",
      whatsapp: "081399001122",
      email: "siti.rahma@kostrack.id",
      branch_count: 3,
      estimated_rooms: 68,
      notes: "Berencana mengakuisisi 2 kos tambahan di Sidoarjo & Malang bulan depan. Butuh integrasi laporan gabungan.",
      status: "new",
      approved_room_limit: null,
      approved_price: null,
      approved_expires_at: null,
      admin_note: "",
      created_at: new Date(now.getTime() - 20 * 3600_000).toISOString(),
      updated_at: new Date(now.getTime() - 20 * 3600_000).toISOString(),
      history: [
        {
          status: "new",
          note: "Pengajuan dikirim dan email notifikasi tercatat untuk tim@kostrack.id.",
          author: "Siti Rahma",
          at: new Date(now.getTime() - 20 * 3600_000).toISOString(),
        },
      ],
    },
  ];

  return {
    schema_version: SCHEMA_VERSION,
    migrated_from_v1_at: null,
    admin,
    owners,
    properties,
    rooms,
    tenants,
    assignments,
    payments,
    complaints,
    announcements,
    notifications,
    reminderSettingsByOwner,
    plans: DEFAULT_PLANS.map((p) => ({ ...p })),
    subscriptionsByOwner,
    custom_requests,
  };
}

function loadState() {
  try {
    const rawV2 = localStorage.getItem(STORAGE_KEY_V2);
    if (rawV2) {
      const parsed = JSON.parse(rawV2);
      if (parsed && parsed.schema_version === SCHEMA_VERSION && Array.isArray(parsed.properties)) {
        return { ...parsed, plans: DEFAULT_PLANS.map((p) => ({ ...p })) };
      }
    }
    const rawV1 = localStorage.getItem(STORAGE_KEY_V1);
    if (rawV1) {
      const parsedV1 = JSON.parse(rawV1);
      if (parsedV1 && parsedV1.property && Array.isArray(parsedV1.rooms)) {
        const migrated = migrateStateV1ToV2(parsedV1);
        localStorage.setItem(STORAGE_KEY_V2, JSON.stringify(migrated));
        return migrated;
      }
    }
  } catch {
    // safe fallback
  }
  return createSeedStateV2();
}

/* ============================================================================
 * 3. SIMULATED BACKEND SERVICE & AUTHORIZATION GUARD (domainService)
 * ========================================================================== */

function getOwnerSub(state, ownerId) {
  return (
    state.subscriptionsByOwner[ownerId] || {
      id: `sub_${ownerId}`,
      owner_id: ownerId,
      plan_id: "basic",
      status: "active",
      is_trial: true,
      start_date: todayIso(),
      expires_at: addDaysIso(todayIso(), 14),
      custom_room_limit: null,
      custom_price: null,
      custom_expires_at: null,
      custom_note: null,
      transactions: [],
    }
  );
}

function getOwnerRoomQuota(state, ownerId) {
  const sub = getOwnerSub(state, ownerId);
  const used = state.rooms.filter((r) => r.owner_id === ownerId).length;
  const activeBranchCount = state.properties.filter((p) => p.owner_id === ownerId && !p.is_archived).length;
  const archivedBranchCount = state.properties.filter((p) => p.owner_id === ownerId && p.is_archived).length;

  if (sub.plan_id === "custom") {
    const limit = Number(sub.custom_room_limit || 50);
    return {
      sub,
      planId: "custom",
      planName: "Custom",
      price: Number(sub.custom_price || 0),
      limit,
      used,
      isCustom: true,
      isPremiumMax: false,
      isTrial: false,
      status: sub.status,
      expiresAt: sub.custom_expires_at || sub.expires_at,
      activeBranchCount,
      archivedBranchCount,
      atLimit: used >= limit,
    };
  }

  const plan = state.plans.find((p) => p.id === sub.plan_id) || state.plans[0];
  return {
    sub,
    planId: plan.id,
    planName: plan.name,
    price: plan.price,
    limit: plan.room_limit,
    used,
    isCustom: false,
    isPremiumMax: plan.id === "premium" && plan.room_limit === 50,
    isTrial: !!sub.is_trial,
    status: sub.status,
    expiresAt: sub.expires_at,
    activeBranchCount,
    archivedBranchCount,
    atLimit: used >= plan.room_limit,
  };
}

function assertOwner(actor) {
  if (!actor || actor.role !== "owner" || !actor.owner_id) {
    return { ok: false, status: 403, code: "FORBIDDEN_ROLE", message: "Akses ditolak: tindakan ini khusus akun Pemilik Kos." };
  }
  return null;
}

function assertAdmin(actor) {
  if (!actor || actor.role !== "admin") {
    return { ok: false, status: 403, code: "FORBIDDEN_ADMIN", message: "403 Akses Ditolak: halaman & API ini khusus tim internal KOSTRACK." };
  }
  return null;
}

function assertPropertyAccess(state, actor, propertyId) {
  const prop = state.properties.find((p) => p.id === propertyId);
  if (!prop) return { ok: false, status: 404, code: "NOT_FOUND", message: "Cabang tidak ditemukan." };
  if (actor.role === "owner" && prop.owner_id !== actor.owner_id) {
    return { ok: false, status: 403, code: "FORBIDDEN_IDOR", message: "403 Akses Ditolak: Anda tidak memiliki izin mengakses cabang milik pemilik lain." };
  }
  if (actor.role === "tenant" && prop.id !== actor.property_id) {
    return { ok: false, status: 403, code: "FORBIDDEN_TENANT_BRANCH", message: "403 Akses Ditolak: Penghuni hanya dapat mengakses data cabangnya sendiri." };
  }
  return prop;
}

function getPropertyName(state, propertyId) {
  return state.properties.find((p) => p.id === propertyId)?.name || "Cabang tidak diketahui";
}

function isAnnouncementVisibleToTenant(a, tenant, today) {
  if (!tenant) return false;
  if (a.owner_id !== tenant.owner_id) return false;
  if (a.status !== "published" || a.publish_date > today) return false;
  if (a.target_scope === "all") return true;
  return Array.isArray(a.property_ids) && a.property_ids.includes(tenant.property_id);
}

const domainService = {
  getPropertyById(state, actor, propertyId) {
    const res = assertPropertyAccess(state, actor, propertyId);
    if (res && res.ok === false) return res;
    return { ok: true, status: 200, data: res };
  },

  listCustomRequestsForAdmin(state, actor) {
    const err = assertAdmin(actor);
    if (err) return err;
    return { ok: true, status: 200, data: state.custom_requests };
  },

  createProperty(state, actor, payload) {
    const err = assertOwner(actor);
    if (err) return err;
    const sub = getOwnerSub(state, actor.owner_id);
    if (sub.status === "expired") {
      return { ok: false, status: 403, code: "SUB_EXPIRED", message: "Langganan berakhir. Perpanjang paket terlebih dahulu untuk menambah cabang baru (data lama tetap aman)." };
    }
    if (!payload.name?.trim() || !payload.address?.trim() || !payload.city?.trim()) {
      return { ok: false, status: 400, code: "VALIDATION", message: "Nama, alamat, dan kota cabang wajib diisi." };
    }
    const prop = {
      id: uid("prop"),
      owner_id: actor.owner_id,
      name: payload.name.trim(),
      address: payload.address.trim(),
      city: payload.city.trim(),
      phone: (payload.phone || "").trim(),
      description: (payload.description || "").trim(),
      is_archived: false,
      archived_at: null,
      created_at: new Date().toISOString(),
      demo: false,
    };
    return { ok: true, status: 201, data: prop, state: { ...state, properties: [...state.properties, prop] } };
  },

  updateProperty(state, actor, propertyId, patch) {
    const err = assertOwner(actor);
    if (err) return err;
    const prop = assertPropertyAccess(state, actor, propertyId);
    if (prop.ok === false) return prop;
    if (!patch.name?.trim() || !patch.address?.trim() || !patch.city?.trim()) {
      return { ok: false, status: 400, code: "VALIDATION", message: "Nama, alamat, dan kota wajib diisi." };
    }
    return {
      ok: true,
      status: 200,
      state: {
        ...state,
        properties: state.properties.map((p) =>
          p.id === propertyId
            ? {
                ...p,
                name: patch.name.trim(),
                address: patch.address.trim(),
                city: patch.city.trim(),
                phone: (patch.phone || "").trim(),
                description: (patch.description || "").trim(),
              }
            : p
        ),
      },
    };
  },

  setPropertyArchived(state, actor, propertyId, archived) {
    const err = assertOwner(actor);
    if (err) return err;
    const prop = assertPropertyAccess(state, actor, propertyId);
    if (prop.ok === false) return prop;
    if (archived) {
      const otherActive = state.properties.filter(
        (p) => p.owner_id === actor.owner_id && !p.is_archived && p.id !== propertyId
      );
      if (otherActive.length === 0) {
        return { ok: false, status: 409, code: "LAST_BRANCH", message: "Minimal harus ada 1 cabang aktif. Tambah cabang baru sebelum mengarsipkan cabang terakhir." };
      }
    }
    return {
      ok: true,
      status: 200,
      state: {
        ...state,
        properties: state.properties.map((p) =>
          p.id === propertyId
            ? { ...p, is_archived: archived, archived_at: archived ? new Date().toISOString() : null }
            : p
        ),
      },
    };
  },

  saveRoom(state, actor, roomId, payload) {
    const err = assertOwner(actor);
    if (err) return err;

    const cleanNumber = String(payload.number || "").trim();
    if (!cleanNumber) {
      return { ok: false, status: 400, code: "VALIDATION", message: "Nomor kamar wajib diisi." };
    }

    if (roomId) {
      const existing = state.rooms.find((r) => r.id === roomId);
      if (!existing) return { ok: false, status: 404, code: "NOT_FOUND", message: "Kamar tidak ditemukan." };
      if (existing.owner_id !== actor.owner_id) {
        return { ok: false, status: 403, code: "FORBIDDEN_IDOR", message: "403 Akses Ditolak: Anda tidak boleh mengubah kamar pemilik lain." };
      }
      const targetProp = assertPropertyAccess(state, actor, existing.property_id);
      if (targetProp.ok === false) return targetProp;
      if (targetProp.is_archived) {
        return { ok: false, status: 409, code: "ARCHIVED", message: "Cabang ini sedang diarsipkan (mode baca-saja). Pulihkan cabang untuk mengubah kamar." };
      }
      const duplicate = state.rooms.some(
        (r) =>
          r.property_id === existing.property_id &&
          r.id !== roomId &&
          r.number.trim().toLowerCase() === cleanNumber.toLowerCase()
      );
      if (duplicate) {
        return {
          ok: false,
          status: 409,
          code: "DUPLICATE_ROOM",
          message: `Nomor kamar "${cleanNumber}" sudah ada di ${targetProp.name}. Nomor kamar harus unik per cabang.`,
        };
      }
      return {
        ok: true,
        status: 200,
        state: {
          ...state,
          rooms: state.rooms.map((r) =>
            r.id === roomId
              ? {
                  ...r,
                  ...payload,
                  number: cleanNumber,
                  owner_id: existing.owner_id,
                  property_id: existing.property_id,
                  status: r.status === "occupied" ? "occupied" : payload.status,
                }
              : r
          ),
        },
      };
    }

    const targetProp = assertPropertyAccess(state, actor, payload.property_id);
    if (targetProp.ok === false) return targetProp;
    if (targetProp.is_archived) {
      return { ok: false, status: 409, code: "ARCHIVED", message: "Tidak dapat menambah kamar ke cabang yang diarsipkan." };
    }

    const quota = getOwnerRoomQuota(state, actor.owner_id);
    if (quota.status === "expired") {
      return {
        ok: false,
        status: 403,
        code: "SUB_EXPIRED",
        message: "Langganan Anda berakhir. Data lama tetap utuh, namun penambahan kamar baru dibatasi hingga paket diperpanjang.",
      };
    }
    if (quota.used >= quota.limit) {
      return {
        ok: false,
        status: 403,
        code: "QUOTA_EXCEEDED",
        meta: { used: quota.used, limit: quota.limit, planId: quota.planId, planName: quota.planName, canRequestCustom: quota.isPremiumMax },
        message: quota.isPremiumMax
          ? `Anda telah mencapai batas 50 kamar pada paket Premium (total di semua cabang). Untuk lebih dari 50 kamar, silakan ajukan Paket Custom.`
          : `Batas ${quota.limit} kamar pada paket ${quota.planName} telah tercapai (${quota.used}/${quota.limit} kamar di seluruh cabang). Upgrade paket untuk menambah kamar.`,
      };
    }

    const duplicate = state.rooms.some(
      (r) => r.property_id === targetProp.id && r.number.trim().toLowerCase() === cleanNumber.toLowerCase()
    );
    if (duplicate) {
      return {
        ok: false,
        status: 409,
        code: "DUPLICATE_ROOM",
        message: `Nomor kamar "${cleanNumber}" sudah dipakai di ${targetProp.name}. Gunakan nomor lain di cabang ini (cabang berbeda boleh memakai nomor yang sama).`,
      };
    }

    const newRoom = {
      id: uid("room"),
      owner_id: actor.owner_id,
      property_id: targetProp.id,
      number: cleanNumber,
      type: payload.type || "Standar",
      floor: Number(payload.floor || 1),
      rent: Number(payload.rent || 1300000),
      facilities: payload.facilities || [],
      description: payload.description || "",
      status: payload.status === "maintenance" ? "maintenance" : "available",
      photo_url: payload.photo_url || ROOM_PHOTOS.standard,
      demo: false,
    };
    return { ok: true, status: 201, data: newRoom, state: { ...state, rooms: [...state.rooms, newRoom] } };
  },

  deleteRoom(state, actor, roomId) {
    const err = assertOwner(actor);
    if (err) return err;
    const room = state.rooms.find((r) => r.id === roomId);
    if (!room) return { ok: false, status: 404, code: "NOT_FOUND", message: "Kamar tidak ditemukan." };
    if (room.owner_id !== actor.owner_id) {
      return { ok: false, status: 403, code: "FORBIDDEN_IDOR", message: "403 Akses Ditolak: kamar milik pemilik lain." };
    }
    const prop = state.properties.find((p) => p.id === room.property_id);
    if (prop?.is_archived) {
      return { ok: false, status: 409, code: "ARCHIVED", message: "Cabang diarsipkan — mode baca-saja." };
    }
    if (room.status === "occupied") {
      return { ok: false, status: 409, code: "OCCUPIED", message: "Kamar yang sedang terisi tidak dapat dihapus." };
    }
    return { ok: true, status: 200, state: { ...state, rooms: state.rooms.filter((r) => r.id !== roomId) } };
  },

  addTenant(state, actor, form) {
    const err = assertOwner(actor);
    if (err) return err;
    const sub = getOwnerSub(state, actor.owner_id);
    if (sub.status === "expired") {
      return { ok: false, status: 403, code: "SUB_EXPIRED", message: "Langganan berakhir. Perpanjang paket untuk menambahkan penghuni baru." };
    }
    const prop = assertPropertyAccess(state, actor, form.property_id);
    if (prop.ok === false) return prop;
    if (prop.is_archived) {
      return { ok: false, status: 409, code: "ARCHIVED", message: "Cabang ini sedang diarsipkan (baca-saja)." };
    }

    const room = form.room_id ? state.rooms.find((r) => r.id === form.room_id) : null;
    if (room && (room.owner_id !== actor.owner_id || room.property_id !== prop.id)) {
      return { ok: false, status: 403, code: "FORBIDDEN_ROOM", message: "Kamar tidak cocok dengan cabang yang dipilih." };
    }

    const nowIso = new Date().toISOString();
    const tid = uid("t");
    const rent = Number(form.monthly_rent || room?.rent || 1300000);
    const created = {
      id: tid,
      owner_id: actor.owner_id,
      property_id: prop.id,
      user_id: null,
      full_name: form.full_name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      status: room ? "active" : "pending",
      room_id: room ? room.id : null,
      room_number: room ? room.number : null,
      move_in_date: form.move_in_date || todayIso(),
      move_out_date: null,
      monthly_rent: rent,
      due_day: Number(form.due_day || 5),
      notify_whatsapp: true,
      notify_email: true,
      demo: false,
      created_at: nowIso,
    };

    const curPeriod = toPeriod(new Date());
    const rooms = room ? state.rooms.map((r) => (r.id === room.id ? { ...r, status: "occupied" } : r)) : state.rooms;
    const assignments = room
      ? [...state.assignments, { id: uid("asg"), owner_id: actor.owner_id, property_id: prop.id, tenant_id: tid, room_id: room.id, room_number: room.number, start_date: created.move_in_date, end_date: null }]
      : state.assignments;
    const payments = room
      ? [
          {
            id: uid("pay"),
            owner_id: actor.owner_id,
            property_id: prop.id,
            tenant_id: tid,
            tenant_name: created.full_name,
            room_id: room.id,
            room_number: room.number,
            period: curPeriod,
            amount: rent,
            due_date: `${curPeriod}-${pad2(Math.min(28, created.due_day))}`,
            status: "pending",
            method: null,
            reference: null,
            gateway: null,
            va_number: null,
            qr_string: null,
            expires_at: null,
            paid_at: null,
            demo: false,
            created_at: nowIso,
            updated_at: nowIso,
            events: [{ status: "pending", source: "system", note: `Tagihan ${periodLabel(curPeriod)} dibuat otomatis saat masuk (${prop.name})`, at: nowIso }],
          },
          ...state.payments,
        ]
      : state.payments;

    const notifications = [
      {
        id: uid("ntf"),
        owner_id: actor.owner_id,
        property_id: prop.id,
        tenant_id: tid,
        tenant_name: created.full_name,
        payment_id: null,
        audience: "tenant",
        channel: "whatsapp",
        kind: "invite",
        title: `Undangan Akun · ${prop.name}`,
        recipient: created.phone,
        message: `[${prop.name}] Undangan pendaftaran dikirim ke ${created.email}.`,
        status: "simulated",
        provider: "demo",
        error: null,
        created_at: nowIso,
      },
      ...state.notifications,
    ];

    return {
      ok: true,
      status: 201,
      data: created,
      state: { ...state, rooms, tenants: [created, ...state.tenants], assignments, payments, notifications },
    };
  },

  updateTenant(state, actor, tid, patch) {
    const t = state.tenants.find((x) => x.id === tid);
    if (!t) return { ok: false, status: 404, code: "NOT_FOUND", message: "Penghuni tidak ditemukan." };
    if (actor.role === "owner" && t.owner_id !== actor.owner_id) {
      return { ok: false, status: 403, code: "FORBIDDEN_IDOR", message: "403 Akses Ditolak: penghuni milik pemilik lain." };
    }
    if (actor.role === "tenant" && t.id !== actor.tenant_id) {
      return { ok: false, status: 403, code: "FORBIDDEN", message: "403 Akses Ditolak: Anda hanya boleh mengubah profil sendiri." };
    }
    const safePatch =
      actor.role === "tenant"
        ? {
            full_name: patch.full_name ?? t.full_name,
            phone: patch.phone ?? t.phone,
            notify_whatsapp: patch.notify_whatsapp ?? t.notify_whatsapp,
            notify_email: patch.notify_email ?? t.notify_email,
          }
        : patch;
    return {
      ok: true,
      status: 200,
      state: { ...state, tenants: state.tenants.map((x) => (x.id === tid ? { ...x, ...safePatch } : x)) },
    };
  },

  moveInTenant(state, actor, tid, roomId, moveInDate) {
    const err = assertOwner(actor);
    if (err) return err;
    const tenant = state.tenants.find((t) => t.id === tid);
    const room = state.rooms.find((r) => r.id === roomId);
    if (!tenant || !room) return { ok: false, status: 404, code: "NOT_FOUND", message: "Penghuni atau kamar tidak ditemukan." };
    if (tenant.owner_id !== actor.owner_id || room.owner_id !== actor.owner_id) {
      return { ok: false, status: 403, code: "FORBIDDEN_IDOR", message: "403 Akses Ditolak: data milik pemilik lain." };
    }
    const prop = state.properties.find((p) => p.id === room.property_id);
    if (prop?.is_archived) return { ok: false, status: 409, code: "ARCHIVED", message: "Cabang sedang diarsipkan." };
    if (room.status !== "available") return { ok: false, status: 409, code: "UNAVAILABLE", message: "Kamar tidak tersedia." };

    const nowIso = new Date().toISOString();
    const rent = tenant.monthly_rent || room.rent;
    const curPeriod = toPeriod(new Date());
    const hasCurPay = state.payments.some((p) => p.tenant_id === tid && p.period === curPeriod && p.property_id === room.property_id);

    return {
      ok: true,
      status: 200,
      state: {
        ...state,
        rooms: state.rooms.map((r) => (r.id === roomId ? { ...r, status: "occupied" } : r)),
        tenants: state.tenants.map((t) =>
          t.id === tid
            ? { ...t, property_id: room.property_id, status: "active", room_id: room.id, room_number: room.number, move_in_date: moveInDate, move_out_date: null }
            : t
        ),
        assignments: [
          ...state.assignments,
          { id: uid("asg"), owner_id: actor.owner_id, property_id: room.property_id, tenant_id: tid, room_id: room.id, room_number: room.number, start_date: moveInDate, end_date: null },
        ],
        payments: hasCurPay
          ? state.payments
          : [
              {
                id: uid("pay"),
                owner_id: actor.owner_id,
                property_id: room.property_id,
                tenant_id: tid,
                tenant_name: tenant.full_name,
                room_id: room.id,
                room_number: room.number,
                period: curPeriod,
                amount: rent,
                due_date: `${curPeriod}-${pad2(Math.min(28, tenant.due_day))}`,
                status: "pending",
                method: null,
                reference: null,
                gateway: null,
                va_number: null,
                qr_string: null,
                expires_at: null,
                paid_at: null,
                demo: false,
                created_at: nowIso,
                updated_at: nowIso,
                events: [{ status: "pending", source: "system", note: `Tagihan ${periodLabel(curPeriod)} dibuat saat masuk`, at: nowIso }],
              },
              ...state.payments,
            ],
      },
    };
  },

  moveOutTenant(state, actor, tid, moveOutDate) {
    const err = assertOwner(actor);
    if (err) return err;
    const tenant = state.tenants.find((t) => t.id === tid);
    if (!tenant) return { ok: false, status: 404, code: "NOT_FOUND", message: "Penghuni tidak ditemukan." };
    if (tenant.owner_id !== actor.owner_id) {
      return { ok: false, status: 403, code: "FORBIDDEN_IDOR", message: "403 Akses Ditolak." };
    }
    return {
      ok: true,
      status: 200,
      state: {
        ...state,
        rooms: state.rooms.map((r) => (r.id === tenant.room_id ? { ...r, status: "available" } : r)),
        tenants: state.tenants.map((t) =>
          t.id === tid ? { ...t, status: "moved_out", room_id: null, move_out_date: moveOutDate } : t
        ),
        assignments: state.assignments.map((a) =>
          a.tenant_id === tid && !a.end_date ? { ...a, end_date: moveOutDate } : a
        ),
      },
    };
  },

  createPaymentCheckout(state, actor, paymentId, method) {
    const p = state.payments.find((x) => x.id === paymentId);
    if (!p) return { ok: false, status: 404, code: "NOT_FOUND", message: "Tagihan tidak ditemukan." };
    if (actor.role === "tenant" && p.tenant_id !== actor.tenant_id) {
      return { ok: false, status: 403, code: "FORBIDDEN", message: "403 Akses Ditolak: bukan tagihan Anda." };
    }
    const nowIso = new Date().toISOString();
    const ref = makeRef("KT");
    const meta = getMethodMeta(method);
    const isQr = isQrMethod(method);
    const isVa = isVaMethod(method);
    const expiresAt = new Date(Date.now() + (meta.expiryMinutes || 15) * 60_000).toISOString();
    return {
      ok: true,
      status: 200,
      state: {
        ...state,
        payments: state.payments.map((x) =>
          x.id !== paymentId
            ? x
            : {
                ...x,
                status: x.status === "failed" || x.status === "expired" ? "pending" : x.status,
                method,
                reference: ref,
                gateway: "demo",
                va_number: isVa ? makeVa(method) : null,
                biller_code: method === "mandiri_va" ? "70012" : null,
                bank: isVa ? method.replace("_va", "").toUpperCase() : null,
                qr_string: isQr ? `00020101021226KOSTRACK${ref}${x.amount}` : null,
                expires_at: expiresAt,
                updated_at: nowIso,
                events: [
                  ...x.events,
                  { status: "pending", source: "checkout", note: `Permintaan ${METHOD[method] || method} dibuat (${ref})`, at: nowIso },
                ],
              }
        ),
      },
    };
  },

  simulatePaymentWebhook(state, paymentId, expectedRef, outcome) {
    const p = state.payments.find((x) => x.id === paymentId);
    if (!p) return { ok: false, status: 404, code: "NOT_FOUND", message: "Transaksi tidak ditemukan." };
    if (!p.reference || p.reference !== expectedRef) {
      return { ok: false, status: 401, code: "INVALID_SIGNATURE", message: "Referensi webhook tidak cocok — ditolak demi keamanan." };
    }
    const nowIso = new Date().toISOString();
    const isPaid = outcome === "settlement";
    const isExpired = outcome === "expire";
    const newStatus = isPaid ? "paid" : isExpired ? "expired" : "failed";
    const propName = getPropertyName(state, p.property_id);
    const owner = state.owners.find((o) => o.user_id === p.owner_id);

    const newNotifs = isPaid
      ? [
          {
            id: uid("ntf"),
            owner_id: p.owner_id,
            property_id: p.property_id,
            tenant_id: p.tenant_id,
            tenant_name: p.tenant_name,
            payment_id: p.id,
            audience: "owner",
            channel: "in_app",
            kind: "payment_received",
            title: `Pembayaran Diterima · ${propName}`,
            recipient: owner?.full_name || "Pemilik",
            message: `[${propName}] ${p.tenant_name} (Kamar ${p.room_number}) melunasi ${periodLabel(p.period)} sebesar ${rupiah(p.amount)}.`,
            status: "delivered",
            provider: "in_app",
            error: null,
            created_at: nowIso,
          },
          {
            id: uid("ntf"),
            owner_id: p.owner_id,
            property_id: p.property_id,
            tenant_id: p.tenant_id,
            tenant_name: p.tenant_name,
            payment_id: p.id,
            audience: "tenant",
            channel: "in_app",
            kind: "payment_confirmation",
            title: "Pembayaran Terverifikasi",
            recipient: p.tenant_name,
            message: `Pembayaran ${periodLabel(p.period)} (${p.reference}) terverifikasi. Kuitansi siap diunduh.`,
            status: "delivered",
            provider: "in_app",
            error: null,
            created_at: nowIso,
          },
        ]
      : [];

    return {
      ok: true,
      status: 200,
      state: {
        ...state,
        payments: state.payments.map((x) =>
          x.id === paymentId
            ? {
                ...x,
                status: newStatus,
                paid_at: isPaid ? nowIso : null,
                expires_at: null,
                updated_at: nowIso,
                events: [
                  ...x.events,
                  {
                    status: newStatus,
                    source: "webhook_demo",
                    note: isPaid
                      ? `Terverifikasi melalui ${METHOD[x.method]} (${x.reference})`
                      : isExpired
                        ? `Batas waktu pembayaran habis (${x.reference})`
                        : `Gateway melaporkan pembayaran gagal (${x.reference})`,
                    at: nowIso,
                  },
                ],
              }
            : x
        ),
        notifications: [...newNotifs, ...state.notifications],
      },
    };
  },

  addComplaint(state, actor, payload) {
    if (actor.role !== "tenant") return { ok: false, status: 403, code: "FORBIDDEN", message: "Hanya penghuni yang dapat mengirim keluhan." };
    const t = state.tenants.find((x) => x.id === actor.tenant_id);
    if (!t) return { ok: false, status: 404, code: "NOT_FOUND", message: "Profil penghuni tidak ditemukan." };
    const propName = getPropertyName(state, t.property_id);
    const owner = state.owners.find((o) => o.user_id === t.owner_id);
    const nowIso = new Date().toISOString();
    const code = `KLH-${Math.floor(100000 + Math.random() * 899999)}`;
    const created = {
      id: uid("cmp"),
      owner_id: t.owner_id,
      property_id: t.property_id,
      room_id: t.room_id,
      code,
      tenant_id: t.id,
      tenant_name: t.full_name,
      room_number: t.room_number,
      title: payload.title,
      category: payload.category,
      description: payload.description,
      photo_url: payload.photo_url || null,
      status: "open",
      resolution_note: null,
      created_at: nowIso,
      updated_at: nowIso,
      demo: false,
      updates: [{ id: uid("upd"), status: "open", note: "Keluhan diterima oleh sistem.", author_role: "tenant", author_name: t.full_name, created_at: nowIso }],
    };
    return {
      ok: true,
      status: 201,
      data: created,
      state: {
        ...state,
        complaints: [created, ...state.complaints],
        notifications: [
          {
            id: uid("ntf"),
            owner_id: t.owner_id,
            property_id: t.property_id,
            tenant_id: t.id,
            tenant_name: t.full_name,
            payment_id: null,
            audience: "owner",
            channel: "in_app",
            kind: "complaint_new",
            title: `Keluhan Baru · ${code}`,
            recipient: owner?.full_name || "Pemilik",
            message: `[${propName}] ${t.full_name} (Kamar ${t.room_number}): ${payload.title}`,
            status: "delivered",
            provider: "in_app",
            error: null,
            created_at: nowIso,
          },
          ...state.notifications,
        ],
      },
    };
  },

  respondComplaint(state, actor, complaintId, status, note, resolutionNote) {
    const err = assertOwner(actor);
    if (err) return err;
    const c = state.complaints.find((x) => x.id === complaintId);
    if (!c) return { ok: false, status: 404, code: "NOT_FOUND", message: "Keluhan tidak ditemukan." };
    if (c.owner_id !== actor.owner_id) {
      return { ok: false, status: 403, code: "FORBIDDEN_IDOR", message: "403 Akses Ditolak." };
    }
    const nowIso = new Date().toISOString();
    const owner = state.owners.find((o) => o.user_id === actor.owner_id);
    return {
      ok: true,
      status: 200,
      state: {
        ...state,
        complaints: state.complaints.map((x) =>
          x.id === complaintId
            ? {
                ...x,
                status,
                resolution_note: resolutionNote || x.resolution_note,
                updated_at: nowIso,
                updates: [
                  ...x.updates,
                  { id: uid("upd"), status, note, author_role: "owner", author_name: owner?.full_name || "Pemilik", created_at: nowIso },
                ],
              }
            : x
        ),
        notifications: [
          {
            id: uid("ntf"),
            owner_id: c.owner_id,
            property_id: c.property_id,
            tenant_id: c.tenant_id,
            tenant_name: c.tenant_name,
            payment_id: null,
            audience: "tenant",
            channel: "in_app",
            kind: "complaint_update",
            title: `Tanggapan Keluhan · ${c.code}`,
            recipient: c.tenant_name,
            message: `Status ${COMPLAINT_STATUS[status]}: ${note}`,
            status: "delivered",
            provider: "in_app",
            error: null,
            created_at: nowIso,
          },
          ...state.notifications,
        ],
      },
    };
  },

  saveAnnouncement(state, actor, id, payload) {
    const err = assertOwner(actor);
    if (err) return err;
    const scope = payload.target_scope === "selected" ? "selected" : "all";
    const propIds = scope === "selected" ? [...new Set(payload.property_ids || [])] : [];
    if (scope === "selected" && propIds.length === 0) {
      return { ok: false, status: 400, code: "VALIDATION", message: "Pilih minimal satu cabang tujuan pengumuman." };
    }
    for (const pid of propIds) {
      const check = assertPropertyAccess(state, actor, pid);
      if (check.ok === false) return check;
    }

    const nowIso = new Date().toISOString();
    if (id) {
      const existing = state.announcements.find((a) => a.id === id);
      if (!existing) return { ok: false, status: 404, code: "NOT_FOUND", message: "Pengumuman tidak ditemukan." };
      if (existing.owner_id !== actor.owner_id) return { ok: false, status: 403, code: "FORBIDDEN_IDOR", message: "403 Akses Ditolak." };
      return {
        ok: true,
        status: 200,
        state: {
          ...state,
          announcements: state.announcements.map((a) =>
            a.id === id ? { ...a, ...payload, target_scope: scope, property_ids: propIds, updated_at: nowIso } : a
          ),
        },
      };
    }

    return {
      ok: true,
      status: 201,
      state: {
        ...state,
        announcements: [
          {
            id: uid("ann"),
            owner_id: actor.owner_id,
            title: payload.title,
            category: payload.category,
            publish_date: payload.publish_date,
            body: payload.body,
            status: payload.status,
            target_scope: scope,
            property_ids: propIds,
            read_by: [],
            demo: false,
            created_at: nowIso,
            updated_at: nowIso,
          },
          ...state.announcements,
        ],
      },
    };
  },

  deleteAnnouncement(state, actor, id) {
    const err = assertOwner(actor);
    if (err) return err;
    const existing = state.announcements.find((a) => a.id === id);
    if (!existing) return { ok: false, status: 404, code: "NOT_FOUND", message: "Pengumuman tidak ditemukan." };
    if (existing.owner_id !== actor.owner_id) return { ok: false, status: 403, code: "FORBIDDEN_IDOR", message: "403 Akses Ditolak." };
    return { ok: true, status: 200, state: { ...state, announcements: state.announcements.filter((a) => a.id !== id) } };
  },

  markAnnouncementRead(state, actor, annId) {
    if (actor.role !== "tenant") return { ok: false, status: 403, code: "FORBIDDEN", message: "Hanya penghuni." };
    return {
      ok: true,
      status: 200,
      state: {
        ...state,
        announcements: state.announcements.map((a) =>
          a.id === annId && !a.read_by.includes(actor.tenant_id)
            ? { ...a, read_by: [...a.read_by, actor.tenant_id] }
            : a
        ),
      },
    };
  },

  saveReminderSettings(state, actor, next) {
    const err = assertOwner(actor);
    if (err) return err;
    return {
      ok: true,
      status: 200,
      state: {
        ...state,
        reminderSettingsByOwner: {
          ...state.reminderSettingsByOwner,
          [actor.owner_id]: {
            ...(state.reminderSettingsByOwner[actor.owner_id] || createDefaultReminderSettings()),
            ...next,
          },
        },
      },
    };
  },

  runRemindersNow(state, actor) {
    const err = assertOwner(actor);
    if (err) return err;
    const nowIso = new Date().toISOString();
    const unpaid = state.payments.filter((p) => p.owner_id === actor.owner_id && p.status !== "paid");
    const addedLogs = unpaid.map((p) => {
      const t = state.tenants.find((x) => x.id === p.tenant_id);
      const propName = getPropertyName(state, p.property_id);
      return {
        id: uid("ntf"),
        owner_id: actor.owner_id,
        property_id: p.property_id,
        tenant_id: p.tenant_id,
        tenant_name: p.tenant_name,
        payment_id: p.id,
        audience: "tenant",
        channel: "whatsapp",
        kind: p.status === "overdue" ? "reminder_overdue_3" : "reminder_before_3",
        title: `Pengingat · ${propName}`,
        recipient: t?.phone || "—",
        message: `[${propName}] Pengingat sewa ${periodLabel(p.period)} (${rupiah(p.amount)}) jatuh tempo ${fmtDate(p.due_date)}.`,
        status: "simulated",
        provider: "demo",
        error: null,
        created_at: nowIso,
      };
    });
    return {
      ok: true,
      status: 200,
      data: unpaid.length,
      state: {
        ...state,
        reminderSettingsByOwner: {
          ...state.reminderSettingsByOwner,
          [actor.owner_id]: {
            ...(state.reminderSettingsByOwner[actor.owner_id] || createDefaultReminderSettings()),
            last_run_at: nowIso,
          },
        },
        notifications: [...addedLogs, ...state.notifications],
      },
    };
  },

  validatePlanChange(state, actor, targetPlanId) {
    const err = assertOwner(actor);
    if (err) return err;
    const quota = getOwnerRoomQuota(state, actor.owner_id);
    if (targetPlanId === "custom") {
      if (quota.planId !== "custom" || !quota.price) {
        return { ok: false, status: 400, code: "CUSTOM_NOT_APPROVED", message: "Paket Custom harus disetujui tim internal KOSTRACK terlebih dahulu." };
      }
      return { ok: true, amount: quota.price, room_limit: quota.limit, plan_name: "Custom" };
    }
    const plan = state.plans.find((p) => p.id === targetPlanId);
    if (!plan) return { ok: false, status: 404, code: "NOT_FOUND", message: "Paket tidak ditemukan." };
    if (plan.room_limit < quota.used) {
      return {
        ok: false,
        status: 409,
        code: "DOWNGRADE_BLOCKED",
        message: `Tidak dapat turun ke ${plan.name} (maks. ${plan.room_limit} kamar). Total kamar Anda saat ini ${quota.used} di semua cabang. Data tidak dihapus.`,
      };
    }
    return { ok: true, amount: plan.price, room_limit: plan.room_limit, plan_name: plan.name };
  },

  applySubscriptionPayment(state, actor, paidTx) {
    const err = assertOwner(actor);
    if (err) return err;
    const today = todayIso();
    const prev = getOwnerSub(state, actor.owner_id);
    const isCustom = paidTx.plan_id === "custom";
    const nextExpires =
      prev.status === "active" && prev.expires_at > today ? addDaysIso(prev.expires_at, 30) : addDaysIso(today, 30);

    return {
      ok: true,
      status: 200,
      state: {
        ...state,
        subscriptionsByOwner: {
          ...state.subscriptionsByOwner,
          [actor.owner_id]: {
            ...prev,
            plan_id: paidTx.plan_id,
            status: "active",
            is_trial: false,
            start_date: today,
            expires_at: nextExpires,
            custom_expires_at: isCustom ? nextExpires : null,
            custom_room_limit: isCustom ? prev.custom_room_limit : null,
            custom_price: isCustom ? prev.custom_price : null,
            updated_at: paidTx.paid_at,
            transactions: [paidTx, ...(prev.transactions || [])],
          },
        },
      },
    };
  },

  submitCustomRequest(state, actor, payload) {
    const estimated = Number(payload.estimated_rooms || 0);
    const branchCount = Number(payload.branch_count || 1);
    if (!payload.full_name?.trim() || !payload.whatsapp?.trim() || !payload.email?.trim()) {
      return { ok: false, status: 400, code: "VALIDATION", message: "Nama, nomor WhatsApp, dan email wajib diisi." };
    }
    if (estimated <= 50) {
      return { ok: false, status: 400, code: "BELOW_THRESHOLD", message: "Untuk 50 kamar atau kurang, Anda dapat langsung memilih paket Premium (Rp 79.000/bulan)." };
    }
    if (branchCount < 1) {
      return { ok: false, status: 400, code: "VALIDATION", message: "Jumlah cabang minimal 1." };
    }

    const now = new Date();
    const nowIso = now.toISOString();
    const code = `CST-${String(now.getFullYear()).slice(-2)}${pad2(now.getMonth() + 1)}${pad2(now.getDate())}-${Math.floor(100 + Math.random() * 899)}`;
    const ownerId = actor?.role === "owner" ? actor.owner_id : state.owners.find((o) => o.email.toLowerCase() === payload.email.trim().toLowerCase())?.user_id || null;

    const req = {
      id: uid("creq"),
      code,
      owner_id: ownerId,
      full_name: payload.full_name.trim(),
      whatsapp: payload.whatsapp.trim(),
      email: payload.email.trim(),
      branch_count: branchCount,
      estimated_rooms: estimated,
      notes: (payload.notes || "").trim(),
      status: "new",
      approved_room_limit: null,
      approved_price: null,
      approved_expires_at: null,
      admin_note: "",
      created_at: nowIso,
      updated_at: nowIso,
      history: [
        {
          status: "new",
          note: "Pengajuan disimpan & notifikasi email dikirim ke tim internal (tim@kostrack.id).",
          author: payload.full_name.trim(),
          at: nowIso,
        },
      ],
    };

    const adminEmailNotif = {
      id: uid("ntf"),
      owner_id: ownerId,
      property_id: null,
      tenant_id: null,
      tenant_name: null,
      payment_id: null,
      audience: "admin",
      channel: "email",
      kind: "custom_request_new",
      title: `Pengajuan Paket Custom Baru · ${code}`,
      recipient: "tim@kostrack.id",
      message: `${req.full_name} (${req.whatsapp}) mengajukan Paket Custom: ${req.branch_count} cabang, estimasi ${req.estimated_rooms} kamar.`,
      status: "simulated",
      provider: "demo_email",
      error: null,
      created_at: nowIso,
    };

    return {
      ok: true,
      status: 201,
      data: req,
      state: {
        ...state,
        custom_requests: [req, ...state.custom_requests],
        notifications: [adminEmailNotif, ...state.notifications],
      },
    };
  },

  adminUpdateCustomRequest(state, actor, requestId, action, payload = {}) {
    const err = assertAdmin(actor);
    if (err) return err;
    const req = state.custom_requests.find((r) => r.id === requestId);
    if (!req) return { ok: false, status: 404, code: "NOT_FOUND", message: "Pengajuan tidak ditemukan." };

    const nowIso = new Date().toISOString();
    if (action === "contacted") {
      const note = (payload.admin_note || "Tim KOSTRACK sudah menghubungi calon pelanggan via WhatsApp.").trim();
      const updatedReq = {
        ...req,
        status: "contacted",
        admin_note: note,
        updated_at: nowIso,
        history: [...req.history, { status: "contacted", note, author: actor.full_name, at: nowIso }],
      };
      return {
        ok: true,
        status: 200,
        data: updatedReq,
        state: {
          ...state,
          custom_requests: state.custom_requests.map((r) => (r.id === requestId ? updatedReq : r)),
        },
      };
    }

    if (action === "rejected") {
      const note = (payload.admin_note || "Pengajuan belum dapat disetujui saat ini.").trim();
      const updatedReq = {
        ...req,
        status: "rejected",
        admin_note: note,
        updated_at: nowIso,
        history: [...req.history, { status: "rejected", note, author: actor.full_name, at: nowIso }],
      };
      const addedNotifs = [
        {
          id: uid("ntf"),
          owner_id: req.owner_id,
          property_id: null,
          tenant_id: null,
          tenant_name: null,
          payment_id: null,
          audience: "owner",
          channel: "email",
          kind: "custom_request_rejected",
          title: `Status Pengajuan Custom · ${req.code}`,
          recipient: req.email,
          message: `Pengajuan Paket Custom (${req.code}) ditolak: ${note}`,
          status: "simulated",
          provider: "demo_email",
          error: null,
          created_at: nowIso,
        },
      ];
      return {
        ok: true,
        status: 200,
        data: updatedReq,
        state: {
          ...state,
          custom_requests: state.custom_requests.map((r) => (r.id === requestId ? updatedReq : r)),
          notifications: [...addedNotifs, ...state.notifications],
        },
      };
    }

    if (action === "approved") {
      const roomLimit = Number(payload.approved_room_limit || 0);
      const price = Number(payload.approved_price || 0);
      const expiresAt = payload.approved_expires_at || addDaysIso(todayIso(), 30);
      const note = (payload.admin_note || "Disetujui sesuai kesepakatan bersama tim KOSTRACK.").trim();

      if (roomLimit <= 50) {
        return { ok: false, status: 400, code: "VALIDATION", message: "Batas kamar Paket Custom harus lebih dari 50 kamar." };
      }
      if (price <= 0) {
        return { ok: false, status: 400, code: "VALIDATION", message: "Harga kesepakatan harus lebih besar dari Rp 0." };
      }
      if (req.owner_id) {
        const currentUsed = state.rooms.filter((r) => r.owner_id === req.owner_id).length;
        if (roomLimit < currentUsed) {
          return { ok: false, status: 409, code: "BELOW_USED", message: `Batas kamar (${roomLimit}) tidak boleh lebih kecil dari jumlah kamar aktif pemilik (${currentUsed}).` };
        }
      }

      const updatedReq = {
        ...req,
        status: "approved",
        approved_room_limit: roomLimit,
        approved_price: price,
        approved_expires_at: expiresAt,
        admin_note: note,
        updated_at: nowIso,
        history: [
          ...req.history,
          {
            status: "approved",
            note: `Disetujui: maks. ${roomLimit} kamar · ${rupiah(price)}/bln · berlaku s/d ${fmtDate(expiresAt)}. ${note}`,
            author: actor.full_name,
            at: nowIso,
          },
        ],
      };

      let nextSubs = state.subscriptionsByOwner;
      const addedNotifs = [
        {
          id: uid("ntf"),
          owner_id: req.owner_id,
          property_id: null,
          tenant_id: null,
          tenant_name: null,
          payment_id: null,
          audience: "owner",
          channel: "email",
          kind: "custom_request_approved",
          title: `Paket Custom Disetujui · ${req.code}`,
          recipient: req.email,
          message: `Paket Custom aktif: maks. ${roomLimit} kamar, harga ${rupiah(price)}/bulan, berlaku s/d ${fmtDate(expiresAt)}.`,
          status: "simulated",
          provider: "demo_email",
          error: null,
          created_at: nowIso,
        },
      ];

      if (req.owner_id) {
        const prevSub = getOwnerSub(state, req.owner_id);
        nextSubs = {
          ...nextSubs,
          [req.owner_id]: {
            ...prevSub,
            plan_id: "custom",
            status: "active",
            is_trial: false,
            start_date: todayIso(),
            expires_at: expiresAt,
            custom_room_limit: roomLimit,
            custom_price: price,
            custom_expires_at: expiresAt,
            custom_note: note,
            updated_at: nowIso,
          },
        };
        addedNotifs.push({
          id: uid("ntf"),
          owner_id: req.owner_id,
          property_id: null,
          tenant_id: null,
          tenant_name: null,
          payment_id: null,
          audience: "owner",
          channel: "in_app",
          kind: "custom_request_approved",
          title: "Paket Custom Aktif!",
          recipient: req.full_name,
          message: `Batas kamar akun Anda langsung dinaikkan menjadi ${roomLimit} kamar (${rupiah(price)}/bln, berlaku s/d ${fmtDate(expiresAt)}).`,
          status: "delivered",
          provider: "in_app",
          error: null,
          created_at: nowIso,
        });
      }

      return {
        ok: true,
        status: 200,
        data: updatedReq,
        state: {
          ...state,
          custom_requests: state.custom_requests.map((r) => (r.id === requestId ? updatedReq : r)),
          subscriptionsByOwner: nextSubs,
          notifications: [...addedNotifs, ...state.notifications],
        },
      };
    }

    return { ok: false, status: 400, code: "INVALID_ACTION", message: "Aksi tidak dikenali." };
  },

  adminUpdateOwnerQuota(state, actor, ownerId, payload) {
    const err = assertAdmin(actor);
    if (err) return err;
    const owner = state.owners.find((o) => o.user_id === ownerId);
    if (!owner) return { ok: false, status: 404, code: "NOT_FOUND", message: "Pemilik tidak ditemukan." };
    const limit = Number(payload.custom_room_limit || 0);
    const price = Number(payload.custom_price || 0);
    const expires = payload.custom_expires_at || addDaysIso(todayIso(), 30);
    if (limit <= 50 || price <= 0) {
      return { ok: false, status: 400, code: "VALIDATION", message: "Batas kamar harus > 50 dan harga > 0." };
    }
    const prev = getOwnerSub(state, ownerId);
    const nowIso = new Date().toISOString();
    return {
      ok: true,
      status: 200,
      state: {
        ...state,
        subscriptionsByOwner: {
          ...state.subscriptionsByOwner,
          [ownerId]: {
            ...prev,
            plan_id: "custom",
            status: "active",
            is_trial: false,
            custom_room_limit: limit,
            custom_price: price,
            custom_expires_at: expires,
            expires_at: expires,
            custom_note: payload.custom_note || "Diatur manual oleh admin KOSTRACK",
            updated_at: nowIso,
          },
        },
      },
    };
  },

  demoFillToFiftyRooms(state, actor) {
    const err = assertOwner(actor);
    if (err) return err;
    const activeProps = state.properties.filter((p) => p.owner_id === actor.owner_id && !p.is_archived);
    if (!activeProps.length) return { ok: false, status: 400, code: "NO_BRANCH", message: "Tidak ada cabang aktif." };

    const existing = state.rooms.filter((r) => r.owner_id === actor.owner_id);
    const needed = 50 - existing.length;
    const newRooms = [];
    for (let i = 0; i < needed; i++) {
      const targetProp = activeProps[i % activeProps.length];
      let seqNum = 300 + i;
      let numStr = String(seqNum);
      while (
        existing.some((r) => r.property_id === targetProp.id && r.number === numStr) ||
        newRooms.some((r) => r.property_id === targetProp.id && r.number === numStr)
      ) {
        seqNum++;
        numStr = String(seqNum);
      }
      newRooms.push({
        id: uid("room_sim"),
        owner_id: actor.owner_id,
        property_id: targetProp.id,
        number: numStr,
        type: "Standar",
        floor: 3,
        rent: 1200000,
        facilities: ["AC", "Kasur", "Wi-Fi"],
        description: "Kamar simulasi untuk pengujian batas 50 kamar paket Premium.",
        status: "available",
        photo_url: ROOM_PHOTOS.standard,
        demo: true,
      });
    }

    const prevSub = getOwnerSub(state, actor.owner_id);
    return {
      ok: true,
      status: 200,
      data: newRooms.length,
      state: {
        ...state,
        rooms: [...state.rooms, ...newRooms],
        subscriptionsByOwner: {
          ...state.subscriptionsByOwner,
          [actor.owner_id]: {
            ...prevSub,
            plan_id: "premium",
            status: "active",
            is_trial: false,
            custom_room_limit: null,
            custom_price: null,
            updated_at: new Date().toISOString(),
          },
        },
      },
    };
  },

  demoToggleExpired(state, actor) {
    const err = assertOwner(actor);
    if (err) return err;
    const prev = getOwnerSub(state, actor.owner_id);
    const nextStatus = prev.status === "expired" ? "active" : "expired";
    return {
      ok: true,
      status: 200,
      data: nextStatus,
      state: {
        ...state,
        subscriptionsByOwner: {
          ...state.subscriptionsByOwner,
          [actor.owner_id]: { ...prev, status: nextStatus, updated_at: new Date().toISOString() },
        },
      },
    };
  },
};

/* ============================================================================
 * 4. UI PRIMITIVES
 * ========================================================================== */

function Logo({ tone = "light", className = "", compact = false, useImage = false }) {
  const [imgErr, setImgErr] = useState(false);
  if (useImage && !imgErr) {
    return (
      <img
        src={LOGO_URL}
        alt="KOSTRACK — Smart Boarding House Management"
        className={cn("h-12 w-auto object-contain", className)}
        onError={() => setImgErr(true)}
      />
    );
  }
  return (
    <span className={cn("inline-flex flex-col items-start leading-none select-none", className)}>
      <svg viewBox="0 0 120 22" className="-mb-0.5 ml-1 h-3 w-[72px]" aria-hidden="true">
        <path d="M4 20 L60 3 L116 20" fill="none" stroke="#E8602E" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="60" cy="13" r="2.8" fill="#E8602E" />
      </svg>
      <span className="text-[19px] font-extrabold tracking-[-0.025em]">
        <span className={tone === "light" ? "text-[#0F1E36]" : "text-white"}>KOS</span>
        <span className="text-[#E8602E]">TRACK</span>
      </span>
      {!compact && (
        <span className={cn("mt-1 text-[7.5px] font-semibold tracking-[0.22em] uppercase", tone === "light" ? "text-slate-500" : "text-slate-400")}>
          SMART BOARDING HOUSE
        </span>
      )}
    </span>
  );
}

function Button({ children, variant = "default", size = "default", className = "", type = "button", ...props }) {
  const variants = {
    default: "bg-[#0F1E36] text-white hover:bg-[#162540] border border-transparent",
    brand: "bg-[#E8602E] text-white hover:bg-[#D24F1F] border border-transparent",
    outline: "bg-white text-[#0F1E36] border border-[#D9DCE1] hover:bg-slate-50",
    ghost: "bg-transparent text-slate-600 hover:bg-slate-100 hover:text-[#0F1E36] border border-transparent",
    destructive: "bg-[#C2352B] text-white hover:bg-rose-800 border border-transparent",
    success: "bg-emerald-700 text-white hover:bg-emerald-800 border border-transparent",
  };
  const sizes = {
    sm: "h-8 px-3 text-[12.5px] rounded-md gap-1.5",
    default: "h-9 px-3.5 text-[13.5px] rounded-md gap-2",
    lg: "h-11 px-5 text-[14.5px] rounded-md gap-2",
    icon: "size-8 rounded-md p-0 justify-center",
  };
  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center font-semibold transition-colors duration-150 cursor-pointer disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8602E] focus-visible:ring-offset-1 whitespace-nowrap",
        variants[variant] || variants.default,
        sizes[size] || sizes.default,
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

function Input({ className = "", ...props }) {
  return (
    <input
      className={cn(
        "h-9 w-full rounded-md border border-[#D9DCE1] bg-white px-3 text-[13.5px] text-[#1C2230] placeholder:text-slate-400 transition-colors focus:border-[#0F1E36] focus:outline-none focus:ring-2 focus:ring-[#E8602E]/30 disabled:bg-slate-50 disabled:opacity-60",
        className
      )}
      {...props}
    />
  );
}

function Textarea({ className = "", ...props }) {
  return (
    <textarea
      className={cn(
        "w-full rounded-md border border-[#D9DCE1] bg-white px-3 py-2 text-[13.5px] text-[#1C2230] placeholder:text-slate-400 transition-colors focus:border-[#0F1E36] focus:outline-none focus:ring-2 focus:ring-[#E8602E]/30 disabled:bg-slate-50",
        className
      )}
      {...props}
    />
  );
}

function NativeSelect({ className = "", children, ...props }) {
  return (
    <select
      className={cn(
        "h-9 w-full rounded-md border border-[#D9DCE1] bg-white px-2.5 text-[13.5px] text-[#1C2230] transition-colors focus:border-[#0F1E36] focus:outline-none focus:ring-2 focus:ring-[#E8602E]/30",
        className
      )}
      {...props}
    >
      {children}
    </select>
  );
}

function Pill({ tone = "gray", children, className = "" }) {
  const tones = {
    green: "bg-emerald-50 text-emerald-700 border-emerald-200",
    blue: "bg-blue-50 text-blue-700 border-blue-200",
    sky: "bg-sky-50 text-sky-700 border-sky-200",
    amber: "bg-amber-50 text-amber-800 border-amber-200",
    orange: "bg-[#FFF3ED] text-[#D24F1F] border-orange-200",
    red: "bg-rose-50 text-rose-700 border-rose-200",
    gray: "bg-slate-100 text-slate-600 border-slate-200",
    navy: "bg-[#0F1E36] text-white border-[#0F1E36]",
  };
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap", tones[tone] || tones.gray, className)}>
      {children}
    </span>
  );
}

function DemoBadge({ show = true, label = "DEMO" }) {
  if (!show) return null;
  return (
    <span className="inline-flex items-center rounded border border-orange-200 bg-[#FFF3ED] px-1.5 py-0.5 font-mono text-[9.5px] font-bold tracking-wider text-[#D24F1F] uppercase">
      {label}
    </span>
  );
}

function StatusBadge({ kind, value }) {
  const maps = {
    room: { available: ["green", ROOM_STATUS.available], occupied: ["blue", ROOM_STATUS.occupied], maintenance: ["amber", ROOM_STATUS.maintenance] },
    pay: { paid: ["green", PAY_STATUS.paid], pending: ["amber", PAY_STATUS.pending], overdue: ["red", PAY_STATUS.overdue], failed: ["red", PAY_STATUS.failed], expired: ["gray", PAY_STATUS.expired] },
    complaint: { open: ["amber", COMPLAINT_STATUS.open], in_progress: ["sky", COMPLAINT_STATUS.in_progress], resolved: ["green", COMPLAINT_STATUS.resolved] },
    tenant: { active: ["green", TENANT_STATUS.active], pending: ["gray", TENANT_STATUS.pending], moved_out: ["red", TENANT_STATUS.moved_out] },
    notif: { delivered: ["green", NOTIF_STATUS.delivered], sent: ["blue", NOTIF_STATUS.sent], read: ["green", NOTIF_STATUS.read], simulated: ["orange", NOTIF_STATUS.simulated], failed: ["red", NOTIF_STATUS.failed], queued: ["gray", NOTIF_STATUS.queued] },
    custom_req: { new: ["orange", CUSTOM_REQ_STATUS.new], contacted: ["sky", CUSTOM_REQ_STATUS.contacted], approved: ["green", CUSTOM_REQ_STATUS.approved], rejected: ["red", CUSTOM_REQ_STATUS.rejected] },
  };
  const [tone, label] = maps[kind]?.[value] || ["gray", value || "—"];
  return <Pill tone={tone}>{label}</Pill>;
}

function Field({ label, hint, htmlFor, children, className = "" }) {
  return (
    <div className={cn("space-y-1.5", className)}>
      {label && (
        <label htmlFor={htmlFor} className="block text-[12.5px] font-semibold text-[#0F1E36]">
          {label}
        </label>
      )}
      {children}
      {hint && <p className="text-[11.5px] text-[#5F6878]">{hint}</p>}
    </div>
  );
}

function Panel({ title, action, children, className = "", bodyClassName = "p-5" }) {
  return (
    <section className={cn("rounded-lg border border-[#E3E5E8] bg-white", className)}>
      {(title || action) && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E3E5E8] px-5 py-3.5">
          <div className="text-[13.5px] font-semibold text-[#0F1E36]">{title}</div>
          {action}
        </div>
      )}
      <div className={bodyClassName}>{children}</div>
    </section>
  );
}

function PageHeader({ eyebrow, title, description, actions }) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        {eyebrow && <p className="text-[11px] font-semibold tracking-[0.18em] text-[#E8602E] uppercase">{eyebrow}</p>}
        <h1 className="mt-1 text-[26px] leading-tight font-bold tracking-tight text-[#0F1E36]">{title}</h1>
        {description && <p className="mt-1 text-[13.5px] text-[#5F6878]">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2 shrink-0">{actions}</div>}
    </div>
  );
}

function KV({ label, children }) {
  return (
    <div className="flex items-center justify-between gap-4 py-2.5 text-[13px]">
      <dt className="text-[#5F6878]">{label}</dt>
      <dd className="text-right font-medium text-[#0F1E36]">{children}</dd>
    </div>
  );
}

function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
      {Icon && (
        <span className="mb-3 grid size-11 place-items-center rounded-lg border border-[#E3E5E8] bg-[#F7F7F4] text-slate-400">
          <Icon className="size-5" />
        </span>
      )}
      <p className="text-[14px] font-semibold text-[#0F1E36]">{title}</p>
      {description && <p className="mt-1 max-w-sm text-[13px] text-[#5F6878]">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

function Modal({ open, onClose, title, description, children, maxWidth = "max-w-lg" }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <div className="fixed inset-0 bg-[#0B1526]/55 backdrop-blur-[2px]" onClick={onClose} />
      <div className={cn("relative z-10 max-h-[92vh] w-full overflow-y-auto rounded-xl border border-[#E3E5E8] bg-white p-6 shadow-2xl animate-rise", maxWidth)}>
        <button type="button" onClick={onClose} aria-label="Tutup" className="absolute top-4 right-4 grid size-8 place-items-center rounded-md text-slate-400 hover:bg-slate-100 hover:text-[#0F1E36] cursor-pointer">
          <X className="size-4" />
        </button>
        {(title || description) && (
          <div className="mb-4 pr-8">
            {title && <h2 className="text-[17px] font-bold text-[#0F1E36]">{title}</h2>}
            {description && <p className="mt-1 text-[13px] text-[#5F6878]">{description}</p>}
          </div>
        )}
        {children}
      </div>
    </div>
  );
}

function Drawer({ open, onClose, title, description, children, side = "right", widthClass = "max-w-lg" }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex" role="dialog" aria-modal="true">
      <div className="fixed inset-0 bg-[#0B1526]/50 backdrop-blur-[1px]" onClick={onClose} />
      <div className={cn("relative z-10 flex h-full w-full flex-col bg-white shadow-2xl", side === "left" ? "mr-auto" : "ml-auto", widthClass)}>
        <div className="flex items-start justify-between gap-3 border-b border-[#E3E5E8] px-5 py-4">
          <div className="min-w-0">
            <h2 className="text-[16px] font-bold text-[#0F1E36]">{title}</h2>
            {description && <p className="mt-0.5 text-[12.5px] text-[#5F6878]">{description}</p>}
          </div>
          <button type="button" onClick={onClose} aria-label="Tutup panel" className="grid size-8 shrink-0 place-items-center rounded-md text-slate-400 hover:bg-slate-100 hover:text-[#0F1E36] cursor-pointer">
            <X className="size-4" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-5">{children}</div>
      </div>
    </div>
  );
}

function CheckboxRow({ checked, onChange, label }) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 text-[13.5px] text-[#0F1E36] select-none">
      <input type="checkbox" checked={!!checked} onChange={(e) => onChange(e.target.checked)} className="size-4 rounded border-[#D9DCE1] accent-[#0F1E36] cursor-pointer" />
      <span>{label}</span>
    </label>
  );
}

function ToastContainer({ toasts, onDismiss }) {
  return (
    <div className="fixed right-4 bottom-20 z-[100] flex flex-col gap-2 md:bottom-4 print:hidden" aria-live="polite">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={cn(
            "flex max-w-sm items-start gap-2.5 rounded-lg border px-4 py-3 text-[13px] font-medium shadow-lg animate-rise",
            t.type === "error"
              ? "border-rose-200 bg-rose-50 text-rose-800"
              : t.type === "success"
                ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                : "border-[#E3E5E8] bg-white text-[#0F1E36]"
          )}
        >
          {t.type === "error" ? (
            <XCircle className="mt-0.5 size-4 shrink-0 text-rose-600" />
          ) : t.type === "success" ? (
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600" />
          ) : (
            <Bell className="mt-0.5 size-4 shrink-0 text-[#E8602E]" />
          )}
          <span className="flex-1">{t.message}</span>
          <button onClick={() => onDismiss(t.id)} className="text-current opacity-50 hover:opacity-100 cursor-pointer">
            <X className="size-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
}

function PaymentEvents({ events = [] }) {
  if (!events.length) return null;
  return (
    <div className="rounded-lg border border-[#E3E5E8] bg-[#F7F7F4] p-4">
      <p className="mb-3 text-[11px] font-bold tracking-wider text-[#5F6878] uppercase">Riwayat Verifikasi & Event</p>
      <ol className="space-y-3 border-l-2 border-slate-200 pl-3.5">
        {events.map((ev, i) => (
          <li key={i} className="relative">
            <span className="absolute top-1.5 -left-[19px] size-2.5 rounded-full border-2 border-white bg-[#E8602E]" />
            <div className="flex flex-wrap items-center gap-1.5">
              <StatusBadge kind="pay" value={ev.status} />
              <span className="rounded bg-slate-200/70 px-1.5 py-0.5 font-mono text-[10px] text-slate-600">{ev.source}</span>
            </div>
            <p className="mt-1 text-[12.5px] text-[#0F1E36]">{ev.note}</p>
            <p className="mt-0.5 text-[11px] text-[#5F6878]">{fmtDateTime(ev.at)}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

function ComplaintBody({ c, branchName }) {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <StatusBadge kind="complaint" value={c.status} />
        <Pill tone="gray">{CATEGORY[c.category] || c.category}</Pill>
        <span className="font-mono text-[11.5px] text-[#5F6878]">{c.code}</span>
      </div>
      <div>
        <h3 className="text-[16px] font-bold text-[#0F1E36]">{c.title}</h3>
        <p className="mt-0.5 text-[12.5px] text-[#5F6878]">
          {branchName} · Kamar {c.room_number} · {c.tenant_name}
        </p>
      </div>
      {c.photo_url && (
        <div className="overflow-hidden rounded-lg border border-[#E3E5E8] bg-slate-100">
          <img src={c.photo_url} alt="Foto keluhan" className="max-h-52 w-full object-cover" loading="lazy" />
        </div>
      )}
      <div className="rounded-lg border border-[#E3E5E8] bg-white p-3.5 text-[13px] leading-relaxed text-slate-700 whitespace-pre-line">
        {c.description}
      </div>
      {c.resolution_note && (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-[12.5px] text-emerald-900">
          <b>Catatan penyelesaian:</b> {c.resolution_note}
        </div>
      )}
      <div>
        <p className="mb-2 text-[11px] font-bold tracking-wider text-[#5F6878] uppercase">Linimasa Penanganan</p>
        <ol className="space-y-3 border-l-2 border-slate-200 pl-3.5">
          {(c.updates || []).map((u) => (
            <li key={u.id} className="relative">
              <span className="absolute top-1.5 -left-[19px] size-2.5 rounded-full border-2 border-white bg-[#0F1E36]" />
              <div className="flex flex-wrap items-center gap-1.5">
                <StatusBadge kind="complaint" value={u.status} />
                <span className="text-[11.5px] font-semibold text-[#0F1E36]">{u.author_name}</span>
              </div>
              <p className="mt-1 text-[12.5px] text-slate-700">{u.note}</p>
              <p className="mt-0.5 text-[11px] text-[#5F6878]">{fmtDateTime(u.created_at)}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

function DashboardPreview() {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#D9DCE1] bg-white shadow-[0_24px_60px_-24px_rgba(15,30,54,0.28)]">
      <div className="flex items-center justify-between border-b border-[#E3E5E8] bg-[#0B1526] px-4 py-3 text-white">
        <div className="flex items-center gap-2">
          <span className="size-2.5 rounded-full bg-rose-400" />
          <span className="size-2.5 rounded-full bg-amber-400" />
          <span className="size-2.5 rounded-full bg-emerald-400" />
          <span className="ml-2 text-[11.5px] font-semibold text-slate-300">Dasbor Pemilik · Semua Cabang (2)</span>
        </div>
        <span className="rounded bg-white/10 px-2 py-0.5 font-mono text-[10px] text-orange-300">Standard · 15/25</span>
      </div>
      <div className="space-y-4 bg-[#F7F7F4] p-4 sm:p-5">
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-lg bg-[#0F1E36] p-3.5 text-white">
            <p className="text-[11px] text-slate-300">Pendapatan Bulan Ini</p>
            <p className="mt-1 text-[20px] font-extrabold tabular">Rp 11.75 jt</p>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/15">
              <div className="h-full w-[78%] rounded-full bg-[#E8602E]" />
            </div>
          </div>
          <div className="rounded-lg border border-[#E3E5E8] bg-white p-3.5">
            <p className="text-[11px] text-[#5F6878]">Okupansi Gabungan</p>
            <p className="mt-1 text-[20px] font-extrabold text-[#0F1E36] tabular">60%</p>
            <p className="mt-1 text-[11px] text-emerald-700 font-semibold">9 dari 15 kamar terisi</p>
          </div>
        </div>
        <div className="rounded-lg border border-[#E3E5E8] bg-white p-3.5">
          <div className="mb-2.5 flex items-center justify-between">
            <p className="text-[12px] font-bold text-[#0F1E36]">Perbandingan Antar Cabang</p>
            <span className="text-[10.5px] font-semibold text-[#E8602E]">Real-time</span>
          </div>
          <div className="space-y-2.5 text-[12px]">
            {[
              { name: "Gubeng", city: "UNAIR Kampus B", occ: "6/10", pct: 60, rev: "Rp 6.50 jt" },
              { name: "Sukolilo", city: "ITS Keputih", occ: "3/5", pct: 60, rev: "Rp 5.25 jt" },
            ].map((b) => (
              <div key={b.name} className="rounded-md bg-[#F7F7F4] p-2.5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-bold text-[#0F1E36]">Kos Graha Asri {b.name}</p>
                    <p className="text-[10.5px] text-[#5F6878]">{b.city} · {b.occ} terisi</p>
                  </div>
                  <span className="font-bold tabular text-emerald-700">{b.rev}</span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-200">
                  <div className="h-full rounded-full bg-[#0F1E36]" style={{ width: `${b.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between rounded-lg border border-orange-200 bg-[#FFF3ED] px-3.5 py-2.5 text-[11.5px] text-[#9A3412]">
          <span className="font-semibold">QRIS & Virtual Account terverifikasi webhook</span>
          <span className="rounded bg-white px-2 py-0.5 font-mono text-[10px] font-bold text-[#E8602E]">LUNAS</span>
        </div>
      </div>
    </div>
  );
}

function PlanCards({ plans = DEFAULT_PLANS, currentPlanId = null, onPick, onPickCustom, cta, currentUsed = 0 }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {plans.map((p) => {
        const isCurrent = currentPlanId === p.id;
        const label = typeof cta === "function" ? cta(p) : cta || `Pilih ${p.name}`;
        const blockedDown = currentUsed > 0 && p.room_limit < currentUsed;
        return (
          <article
            key={p.id}
            className={cn(
              "relative flex flex-col rounded-xl border bg-white p-5 transition-all",
              p.recommended && !isCurrent ? "border-[#E8602E] ring-1 ring-[#E8602E] shadow-sm" : isCurrent ? "border-[#0F1E36] ring-2 ring-[#0F1E36]" : "border-[#E3E5E8]"
            )}
          >
            {p.recommended && !isCurrent && (
              <span className="absolute -top-2.5 right-4 rounded bg-[#E8602E] px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-white uppercase">
                Rekomendasi
              </span>
            )}
            {isCurrent && (
              <span className="absolute -top-2.5 right-4 rounded bg-[#0F1E36] px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-white uppercase">
                Paket Aktif
              </span>
            )}
            <h3 className="text-[17px] font-bold text-[#0F1E36]">{p.name}</h3>
            <p className="mt-1 text-[12px] text-[#5F6878]">Maks. <b className="text-[#0F1E36]">{p.room_limit} kamar</b> (total semua cabang)</p>
            <div className="mt-4 flex items-baseline gap-1">
              <span className="text-[28px] font-extrabold tracking-tight text-[#0F1E36] tabular">{rupiah(p.price)}</span>
              <span className="text-[12.5px] text-[#5F6878]">/bulan</span>
            </div>
            <ul className="mt-4 flex-1 space-y-2 border-t border-[#E3E5E8] pt-4 text-[12.5px] text-slate-600">
              {(p.features || []).map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <Check className="mt-0.5 size-3.5 shrink-0 text-emerald-600" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <Button
              className="mt-5 w-full"
              variant={isCurrent ? "default" : p.recommended ? "brand" : "outline"}
              disabled={blockedDown}
              onClick={() => onPick?.(p)}
            >
              {blockedDown ? `Kamar Anda ${currentUsed} > ${p.room_limit}` : label}
            </Button>
          </article>
        );
      })}

      {/* Kartu Paket Custom (>50 Kamar) */}
      <article className="relative flex flex-col rounded-xl border border-[#0F1E36] bg-[#0B1526] p-5 text-white shadow-sm">
        {currentPlanId === "custom" && (
          <span className="absolute -top-2.5 right-4 rounded bg-[#E8602E] px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-white uppercase">
            Paket Aktif
          </span>
        )}
        <div className="flex items-center gap-2">
          <Sparkles className="size-4 text-[#E8602E]" />
          <h3 className="text-[17px] font-bold">Custom</h3>
        </div>
        <p className="mt-1 text-[12px] text-slate-300">Lebih dari 50 kamar? Hubungi tim kami</p>
        <div className="mt-4">
          <span className="text-[24px] font-extrabold tracking-tight text-white">Harga Khusus</span>
          <p className="mt-0.5 text-[11.5px] text-slate-400">Sesuai jumlah kamar & kebutuhan</p>
        </div>
        <ul className="mt-4 flex-1 space-y-2 border-t border-white/15 pt-4 text-[12.5px] text-slate-300">
          {[
            "Batas kamar >50 sesuai kesepakatan",
            "Multi-cabang tanpa batas cabang",
            "Harga & masa berlaku khusus akun",
            "Ditangani langsung tim internal KOSTRACK",
            "Pendampingan onboarding prioritas",
          ].map((f) => (
            <li key={f} className="flex items-start gap-2">
              <Check className="mt-0.5 size-3.5 shrink-0 text-[#E8602E]" />
              <span>{f}</span>
            </li>
          ))}
        </ul>
        <Button className="mt-5 w-full" variant="brand" onClick={() => onPickCustom?.()}>
          Ajukan Paket Custom <ArrowRight className="size-4" />
        </Button>
      </article>
    </div>
  );
}

function QrMatrixSvg({ value = "KOSTRACK", size = 210 }) {
  const modules = 25;
  const grid = useMemo(() => {
    const arr = Array.from({ length: modules }, () => Array(modules).fill(false));
    const drawFinder = (r0, c0) => {
      for (let r = 0; r < 7; r++) {
        for (let c = 0; c < 7; c++) {
          const edge = r === 0 || r === 6 || c === 0 || c === 6;
          const inner = r >= 2 && r <= 4 && c >= 2 && c <= 4;
          arr[r0 + r][c0 + c] = edge || inner;
        }
      }
    };
    drawFinder(0, 0);
    drawFinder(0, modules - 7);
    drawFinder(modules - 7, 0);
    for (let r = 16; r <= 20; r++) {
      for (let c = 16; c <= 20; c++) {
        arr[r][c] = r === 16 || r === 20 || c === 16 || c === 20 || (r === 18 && c === 18);
      }
    }
    for (let i = 8; i < modules - 8; i++) {
      arr[6][i] = i % 2 === 0;
      arr[i][6] = i % 2 === 0;
    }
    let hash = 2166136261;
    for (let i = 0; i < value.length; i++) {
      hash ^= value.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    const inReserved = (r, c) =>
      (r < 8 && c < 8) || (r < 8 && c >= modules - 8) || (r >= modules - 8 && c < 8) || (r >= 16 && r <= 20 && c >= 16 && c <= 20) || r === 6 || c === 6;
    for (let r = 0; r < modules; r++) {
      for (let c = 0; c < modules; c++) {
        if (inReserved(r, c)) continue;
        hash ^= (r * 31 + c * 17) & 0xff;
        hash = Math.imul(hash, 16777619) >>> 0;
        arr[r][c] = (hash & 1) === 1;
      }
    }
    return arr;
  }, [value]);

  const cell = size / (modules + 2);
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={`Kode QRIS ${value}`} className="rounded-md bg-white">
      <rect width={size} height={size} fill="#FFFFFF" />
      {grid.map((row, r) => row.map((on, c) => (on ? <rect key={`${r}-${c}`} x={(c + 1) * cell} y={(r + 1) * cell} width={cell + 0.15} height={cell + 0.15} fill="#0F1E36" /> : null)))}
      <rect x={size / 2 - 18} y={size / 2 - 10} width="36" height="20" rx="4" fill="#FFFFFF" stroke="#E8602E" strokeWidth="1.5" />
      <text x={size / 2} y={size / 2 + 3.5} textAnchor="middle" fill="#E8602E" fontSize="8" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">QRIS</text>
    </svg>
  );
}

function useCountdown(iso) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!iso) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [iso]);
  if (!iso) return "15:00";
  const ms = Math.max(0, new Date(iso).getTime() - now);
  const m = Math.floor(ms / 60_000);
  const s = Math.floor((ms % 60_000) / 1000);
  const h = Math.floor(ms / 3_600_000);
  if (h > 0) return `${pad2(h)}:${pad2(Math.floor((ms % 3_600_000) / 60_000))}:${pad2(s)}`;
  return `${pad2(m)}:${pad2(s)}`;
}

/* ============================================================================
 * 4B. REALISTIC PAYMENT GATEWAY UI (Midtrans Snap / Xendit Checkout Style)
 * ========================================================================== */

function PaymentBrandLogo({ method, size = "md", className = "" }) {
  const h = size === "sm" ? "h-5" : size === "lg" ? "h-8" : "h-6";
  switch (method) {
    case "qris":
      return (
        <span className={cn("inline-flex items-center rounded border border-slate-200 bg-white px-1.5 py-0.5", h, className)}>
          <svg viewBox="0 0 64 20" className="h-3.5 w-auto" aria-label="QRIS">
            <rect x="0" y="2" width="14" height="14" rx="2" fill="none" stroke="#111827" strokeWidth="2.5" />
            <rect x="4" y="6" width="6" height="6" rx="0.5" fill="#E11D48" />
            <text x="19" y="14.5" fontFamily="Plus Jakarta Sans, Arial, sans-serif" fontSize="13.5" fontWeight="900" fill="#111827" letterSpacing="-0.5">QRIS</text>
          </svg>
        </span>
      );
    case "bca_va":
      return (
        <span className={cn("inline-flex items-center justify-center rounded bg-[#0060AF] px-2 font-extrabold italic tracking-tight text-white", h, size === "sm" ? "text-[10px]" : "text-[11.5px]", className)}>
          BCA
        </span>
      );
    case "mandiri_va":
      return (
        <span className={cn("inline-flex items-center gap-0.5 rounded bg-[#003D79] px-2 font-bold text-white", h, size === "sm" ? "text-[9.5px]" : "text-[11px]", className)}>
          <span>mandiri</span>
          <span className="inline-block h-1.5 w-3 rounded-full bg-[#F5A623]" />
        </span>
      );
    case "bni_va":
      return (
        <span className={cn("inline-flex items-center gap-1 rounded bg-[#005E6A] px-2 font-extrabold text-white", h, size === "sm" ? "text-[9.5px]" : "text-[11px]", className)}>
          <span className="text-[#F15A23]">46</span>
          <span>BNI</span>
        </span>
      );
    case "bri_va":
      return (
        <span className={cn("inline-flex items-center gap-1 rounded bg-[#00529C] px-2 font-extrabold text-white", h, size === "sm" ? "text-[9.5px]" : "text-[11px]", className)}>
          <span className="size-1.5 rounded-full bg-[#F37021]" />
          <span>BRI</span>
        </span>
      );
    case "permata_va":
      return (
        <span className={cn("inline-flex items-center gap-1 rounded bg-[#007A4D] px-2 font-bold text-white", h, size === "sm" ? "text-[9px]" : "text-[10.5px]", className)}>
          <span>Permata</span>
        </span>
      );
    case "gopay":
      return (
        <span className={cn("inline-flex items-center gap-1 rounded bg-[#00AED6] px-2 font-extrabold text-white", h, size === "sm" ? "text-[9.5px]" : "text-[11px]", className)}>
          <span className="size-1.5 rounded-full bg-white" />
          <span>gopay</span>
        </span>
      );
    case "dana":
      return (
        <span className={cn("inline-flex items-center justify-center rounded bg-[#118EEA] px-2 font-extrabold tracking-wide text-white", h, size === "sm" ? "text-[9.5px]" : "text-[11px]", className)}>
          DANA
        </span>
      );
    case "shopeepay":
      return (
        <span className={cn("inline-flex items-center justify-center rounded bg-[#EE4D2D] px-2 font-extrabold text-white", h, size === "sm" ? "text-[9px]" : "text-[10.5px]", className)}>
          SPay
        </span>
      );
    default:
      return (
        <span className={cn("inline-flex items-center rounded bg-[#0F1E36] px-2 font-bold text-white", h, "text-[10.5px]", className)}>
          {METHOD[method] || "PAY"}
        </span>
      );
  }
}

function QrisStandeeCard({ qrString, merchantName, reference, amount, onToast, walletMethod }) {
  const qrWrapRef = useRef(null);
  const walletLabel = walletMethod && walletMethod !== "qris" ? METHOD[walletMethod] : null;
  const walletColor = getMethodMeta(walletMethod)?.color || "#E11D48";

  const handleDownloadQr = () => {
    try {
      const svgEl = qrWrapRef.current?.querySelector("svg");
      if (!svgEl) {
        onToast?.("QR belum siap diunduh", "error");
        return;
      }
      const serialized = new XMLSerializer().serializeToString(svgEl);
      const blob = new Blob([serialized], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `QRIS-${reference || "KOSTRACK"}.svg`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      onToast?.(`Kode QRIS ${reference} berhasil diunduh`, "success");
    } catch {
      onToast?.("Gagal mengunduh gambar QR", "error");
    }
  };

  return (
    <div className="mx-auto w-full max-w-[300px] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_12px_28px_-12px_rgba(15,30,54,0.22)]">
      <div className="relative border-b border-slate-200 bg-white px-4 pt-3.5 pb-2.5">
        <div
          className="absolute top-0 right-0 size-11"
          style={{
            background: `linear-gradient(225deg, ${walletColor} 50%, transparent 50%)`,
          }}
        />
        <div className="flex items-center justify-between pr-5">
          <div className="flex items-center gap-2">
            <svg viewBox="0 0 88 26" className="h-6 w-auto" aria-label="QRIS">
              <rect x="0" y="3" width="18" height="18" rx="2" fill="none" stroke="#111827" strokeWidth="3" />
              <rect x="5" y="8" width="8" height="8" rx="0.5" fill={walletColor} />
              <text x="24" y="19" fontFamily="Plus Jakarta Sans, Arial, sans-serif" fontSize="18" fontWeight="900" fill="#111827" letterSpacing="-0.5">
                {walletLabel ? walletLabel.toUpperCase() : "QRIS"}
              </text>
            </svg>
          </div>
          {!walletLabel && (
            <span className="rounded border border-slate-300 px-1.5 py-0.5 text-[9px] font-black tracking-wider text-slate-700">
              GPN
            </span>
          )}
        </div>
        <p className="mt-2 truncate text-[12.5px] font-extrabold text-[#0F1E36] uppercase">{merchantName}</p>
        <p className="font-mono text-[10px] text-slate-500">NMID : ID1026000884921 · A01</p>
      </div>

      <div className="relative bg-white px-5 pt-4 pb-3 text-center">
        <div ref={qrWrapRef} className="relative mx-auto inline-block overflow-hidden rounded-lg border-2 border-slate-900/10 bg-white p-2">
          <QrMatrixSvg value={qrString} size={196} />
          <div
            className="pointer-events-none absolute inset-x-2 h-[2px] rounded-full opacity-75 animate-scan"
            style={{ backgroundColor: walletColor, boxShadow: `0 0 8px ${walletColor}` }}
          />
        </div>
        <p className="mt-2.5 text-[11.5px] font-semibold text-[#0F1E36]">
          Nominal: <span className="tabular font-extrabold">{rupiah(amount)}</span>
        </p>
        <p className="mt-0.5 text-[10px] text-slate-500">
          Satu QRIS untuk GoPay, OVO, DANA, ShopeePay, BCA mobile, Livin', BRImo, & BNI Mobile
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2 border-t border-slate-100 bg-slate-50 px-3.5 py-2.5">
        <button
          type="button"
          onClick={handleDownloadQr}
          className="inline-flex h-8 items-center justify-center gap-1.5 rounded-md border border-[#D9DCE1] bg-white px-2 text-[11.5px] font-semibold text-[#0F1E36] hover:bg-slate-100 cursor-pointer"
        >
          <Download className="size-3.5" /> Unduh QR
        </button>
        <button
          type="button"
          onClick={() => safeCopy(qrString, onToast, "Payload QRIS disalin")}
          className="inline-flex h-8 items-center justify-center gap-1.5 rounded-md border border-[#D9DCE1] bg-white px-2 text-[11.5px] font-semibold text-[#0F1E36] hover:bg-slate-100 cursor-pointer"
        >
          <Copy className="size-3.5" /> Salin String
        </button>
      </div>

      <div className="h-1.5 w-full" style={{ background: `linear-gradient(90deg, ${walletColor} 0%, #0F1E36 100%)` }} />
    </div>
  );
}

function PaymentGatewayModal({
  open,
  onClose,
  merchantName = "KOSTRACK Pay",
  merchantSub = "Gateway Pembayaran Terverifikasi",
  orderTitle = "Pembayaran Tagihan",
  items = [],
  customer = {},
  payment = null,
  initialMethod = "qris",
  onCreatePayment,
  onSimulateWebhook,
  onViewReceipt,
  receiptLabel = "Lihat & Cetak Kuitansi PDF",
  onToast,
}) {
  const [selectedMethod, setSelectedMethod] = useState(initialMethod);
  const [expandedGroup, setExpandedGroup] = useState("va");
  const [forceSelect, setForceSelect] = useState(false);
  const [creating, setCreating] = useState(false);
  const [simulating, setSimulating] = useState(null);
  const [guideOpen, setGuideOpen] = useState(true);
  const [guideTab, setGuideTab] = useState("mobile");
  const [mobileSummaryOpen, setMobileSummaryOpen] = useState(false);
  const [copiedKey, setCopiedKey] = useState(null);

  useEffect(() => {
    if (!open) return;
    setForceSelect(false);
    setCreating(false);
    setSimulating(null);
    setMobileSummaryOpen(false);
    if (payment?.method) {
      setSelectedMethod(payment.method);
    } else {
      setSelectedMethod(initialMethod);
    }
    setGuideTab("mobile");
  }, [open, payment?.id, payment?.method, initialMethod]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const countdown = useCountdown(payment?.expires_at);

  if (!open) return null;

  const subtotal = items.reduce((a, x) => a + Number(x.amount || 0), 0);
  const activeTotal = payment?.amount ?? subtotal;
  const hasCharge = Boolean(payment && payment.reference && (payment.qr_string || payment.va_number));
  const isPaid = payment?.status === "paid";
  const isFailed = payment?.status === "failed";
  const isExpired = payment?.status === "expired";

  let screen = "select";
  if (isPaid) screen = "paid";
  else if (!forceSelect && isFailed) screen = "failed";
  else if (!forceSelect && isExpired) screen = "expired";
  else if (!forceSelect && hasCharge) screen = "pay";

  const activeMethod = payment?.method && screen !== "select" ? payment.method : selectedMethod;
  const activeMeta = getMethodMeta(activeMethod);
  const bankColor = activeMeta.color || "#0F1E36";
  const vaFormatted = payment?.va_number ? formatVaDisplay(payment.va_number) : "";
  const guideTabs = isVaMethod(activeMethod)
    ? getBankGuideTabs(activeMethod, vaFormatted, rupiah(activeTotal), payment?.biller_code || activeMeta.billerCode)
    : [];

  const handleCopy = (val, key, msg) => {
    safeCopy(String(val), onToast, msg);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  const handleContinue = () => {
    setCreating(true);
    setTimeout(() => {
      const ok = onCreatePayment?.(selectedMethod);
      setCreating(false);
      if (ok !== false) {
        setForceSelect(false);
        setGuideTab("mobile");
        setGuideOpen(true);
      }
    }, 360);
  };

  const handleWebhook = (outcome) => {
    setSimulating(outcome);
    setTimeout(() => {
      onSimulateWebhook?.(payment, outcome);
      setSimulating(null);
      setForceSelect(false);
    }, 520);
  };

  const renderOrderSummary = () => (
    <div className="space-y-4">
      <div>
        <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">Ringkasan Pesanan</p>
        <p className="mt-1 text-[14px] font-bold text-[#0F1E36]">{orderTitle}</p>
      </div>
      <div className="divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white">
        {items.map((it, idx) => (
          <div key={idx} className="flex items-start justify-between gap-3 px-3.5 py-2.5 text-[12.5px]">
            <div className="min-w-0">
              <p className="font-semibold text-[#0F1E36]">{it.label}</p>
              {it.sublabel && <p className="text-[11px] text-[#5F6878]">{it.sublabel}</p>}
            </div>
            <span className="shrink-0 font-semibold tabular text-[#0F1E36]">{rupiah(it.amount)}</span>
          </div>
        ))}
        <div className="flex items-center justify-between px-3.5 py-2 text-[12px] text-[#5F6878]">
          <span>Biaya layanan gateway</span>
          <span className="font-semibold text-emerald-700">Gratis (Rp 0)</span>
        </div>
        <div className="flex items-center justify-between bg-[#F7F7F4] px-3.5 py-3">
          <span className="text-[12.5px] font-bold text-[#0F1E36]">Total Tagihan</span>
          <span className="text-[17px] font-extrabold tabular text-[#0F1E36]">{rupiah(activeTotal)}</span>
        </div>
      </div>

      {(customer?.name || customer?.email || customer?.phone) && (
        <div className="rounded-lg border border-slate-200 bg-white p-3.5 text-[12px]">
          <p className="mb-1.5 text-[10.5px] font-bold tracking-wider text-slate-400 uppercase">Informasi Pembayar</p>
          {customer.name && <p className="font-bold text-[#0F1E36]">{customer.name}</p>}
          {customer.branch && <p className="text-[#5F6878]">{customer.branch}</p>}
          {customer.email && <p className="mt-1 truncate text-slate-600">{customer.email}</p>}
          {customer.phone && <p className="font-mono text-[11px] text-slate-500">{customer.phone}</p>}
        </div>
      )}

      {payment?.reference && (
        <div className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-[11.5px]">
          <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">Order ID / Referensi</p>
          <div className="mt-1 flex items-center justify-between gap-2">
            <span className="truncate font-mono font-bold text-[#0F1E36]">{payment.reference}</span>
            <button
              type="button"
              onClick={() => handleCopy(payment.reference, "ref", "Order ID disalin")}
              className="shrink-0 text-[#E8602E] hover:underline font-semibold cursor-pointer"
            >
              {copiedKey === "ref" ? "Disalin" : "Salin"}
            </button>
          </div>
        </div>
      )}

      <div className="rounded-lg border border-dashed border-orange-200 bg-[#FFF3ED] p-3 text-[11px] leading-relaxed text-[#9A3412]">
        <p className="font-bold uppercase tracking-wider">Mode Sandbox / Demo</p>
        <p className="mt-0.5">Tidak ada dana sungguhan yang ditarik. Status <b>Lunas</b> hanya aktif dari tombol simulasi webhook terverifikasi.</p>
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4" role="dialog" aria-modal="true" aria-label="KOSTRACK Payment Gateway">
      <div className="fixed inset-0 bg-[#0B1526]/65 backdrop-blur-[2px]" onClick={onClose} />

      <div className="relative z-10 flex max-h-[94vh] w-full max-w-[820px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_32px_80px_-24px_rgba(9,18,33,0.6)] animate-rise">
        <div className="relative shrink-0 bg-[#0B1526] text-white">
          <div className="flex items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
            <div className="flex min-w-0 items-center gap-3">
              <div className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#E8602E] font-extrabold text-white shadow-sm">
                <ShieldCheck className="size-5" />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="truncate text-[14.5px] font-bold sm:text-[15.5px]">{merchantName}</h2>
                  <span className="inline-flex items-center gap-1 rounded border border-orange-400/40 bg-orange-500/20 px-1.5 py-0.5 font-mono text-[9.5px] font-bold tracking-wider text-orange-300 uppercase">
                    SANDBOX
                  </span>
                </div>
                <p className="truncate text-[11.5px] text-slate-400">{merchantSub}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup jendela pembayaran"
              className="grid size-8 shrink-0 place-items-center rounded-full bg-white/10 text-slate-200 transition-colors hover:bg-white/20 hover:text-white cursor-pointer"
            >
              <X className="size-4" />
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#12223C] px-4 py-2.5 sm:px-6">
            <div>
              <p className="text-[10.5px] font-medium text-slate-300">
                {screen === "paid" ? "Total Dibayar" : "Total Pembayaran"}
              </p>
              <p className="text-[20px] leading-tight font-extrabold tabular text-white sm:text-[22px]">
                {rupiah(activeTotal)}
              </p>
            </div>
            <div className="flex items-center gap-2">
              {screen === "pay" && (
                <div className="flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/15 px-3 py-1 text-[11.5px] font-semibold text-amber-200">
                  <Clock className="size-3.5" />
                  <span>Sisa waktu</span>
                  <span className="font-mono font-bold text-white tabular">{countdown}</span>
                </div>
              )}
              {screen === "paid" && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/20 px-3 py-1 text-[11.5px] font-bold text-emerald-200">
                  <CheckCircle2 className="size-3.5" /> LUNAS
                </span>
              )}
              {screen === "failed" && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-400/40 bg-rose-500/20 px-3 py-1 text-[11.5px] font-bold text-rose-200">
                  <XCircle className="size-3.5" /> GAGAL
                </span>
              )}
              {screen === "expired" && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-400/40 bg-slate-500/20 px-3 py-1 text-[11.5px] font-bold text-slate-200">
                  <AlertTriangle className="size-3.5" /> KEDALUWARSA
                </span>
              )}
              <button
                type="button"
                onClick={() => setMobileSummaryOpen((v) => !v)}
                className="inline-flex items-center gap-1 rounded-md border border-white/20 bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white lg:hidden cursor-pointer"
              >
                Rincian {mobileSummaryOpen ? <ChevronUp className="size-3.5" /> : <ChevronDown className="size-3.5" />}
              </button>
            </div>
          </div>

          {mobileSummaryOpen && (
            <div className="border-t border-white/10 bg-[#F7F7F4] p-4 text-[#1C2230] lg:hidden">
              {renderOrderSummary()}
            </div>
          )}

          {screen !== "paid" && screen !== "failed" && screen !== "expired" && (
            <div className="grid grid-cols-3 border-t border-white/10 bg-[#091221] px-4 py-1.5 text-[10.5px] font-semibold sm:px-6">
              <div className={cn("flex items-center gap-1.5", screen === "select" ? "text-[#E8602E]" : "text-emerald-400")}>
                <span className={cn("grid size-4 place-items-center rounded-full text-[9px] font-bold", screen === "select" ? "bg-[#E8602E] text-white" : "bg-emerald-500 text-white")}>
                  {screen === "select" ? "1" : "✓"}
                </span>
                <span className="truncate">Pilih Metode</span>
              </div>
              <div className={cn("flex items-center justify-center gap-1.5", screen === "pay" ? "text-[#E8602E]" : "text-slate-500")}>
                <span className={cn("grid size-4 place-items-center rounded-full text-[9px] font-bold", screen === "pay" ? "bg-[#E8602E] text-white" : "bg-white/10 text-slate-400")}>2</span>
                <span className="truncate">Instruksi Bayar</span>
              </div>
              <div className="flex items-center justify-end gap-1.5 text-slate-500">
                <span className="grid size-4 place-items-center rounded-full bg-white/10 text-[9px] font-bold text-slate-400">3</span>
                <span className="truncate">Verifikasi</span>
              </div>
            </div>
          )}
        </div>

        <div className="grid min-h-0 flex-1 overflow-y-auto lg:grid-cols-[minmax(0,1fr)_285px]">
          <div className="p-4 sm:p-6 space-y-5">
            {screen === "select" && (
              <>
                <div>
                  <h3 className="text-[15.5px] font-bold text-[#0F1E36]">Pilih Metode Pembayaran</h3>
                  <p className="text-[12.5px] text-[#5F6878]">Seluruh metode diverifikasi otomatis tanpa perlu kirim bukti transfer manual.</p>
                </div>

                <div className="space-y-3">
                  {PAY_GROUPS.map((grp) => {
                    const groupMethods = PAY_METHODS_LIST.filter((m) => m.group === grp.id);
                    const isQrisGroup = grp.id === "qris";
                    const isOpen = isQrisGroup || expandedGroup === grp.id || groupMethods.some((m) => m.id === selectedMethod);

                    return (
                      <div key={grp.id} className="overflow-hidden rounded-xl border border-[#E3E5E8] bg-white">
                        {!isQrisGroup && (
                          <button
                            type="button"
                            onClick={() => setExpandedGroup(isOpen && expandedGroup === grp.id ? "" : grp.id)}
                            className="flex w-full items-center justify-between gap-2 bg-slate-50/90 px-4 py-3 text-left hover:bg-slate-100/80 cursor-pointer"
                          >
                            <div className="flex min-w-0 items-center gap-2">
                              <span className="text-[13px] font-bold text-[#0F1E36]">{grp.label}</span>
                              <span className="hidden rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700 sm:inline">
                                {grp.badge}
                              </span>
                            </div>
                            <div className="flex shrink-0 items-center gap-1.5">
                              {!isOpen && groupMethods.slice(0, 3).map((m) => <PaymentBrandLogo key={m.id} method={m.id} size="sm" />)}
                              <ChevronDown className={cn("size-4 text-slate-500 transition-transform", isOpen && "rotate-180")} />
                            </div>
                          </button>
                        )}

                        {isOpen && (
                          <div className="divide-y divide-[#E3E5E8]">
                            {groupMethods.map((m) => {
                              const active = selectedMethod === m.id;
                              return (
                                <button
                                  key={m.id}
                                  type="button"
                                  onClick={() => setSelectedMethod(m.id)}
                                  className={cn(
                                    "flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors cursor-pointer",
                                    active ? "bg-[#FFF7F3] ring-1 ring-inset ring-[#E8602E]/40" : "hover:bg-slate-50"
                                  )}
                                >
                                  <div className="flex min-w-0 items-center gap-3">
                                    <span className={cn("grid size-4 shrink-0 place-items-center rounded-full border-2", active ? "border-[#E8602E]" : "border-slate-300")}>
                                      {active && <span className="size-2 rounded-full bg-[#E8602E]" />}
                                    </span>
                                    <PaymentBrandLogo method={m.id} />
                                    <div className="min-w-0">
                                      <div className="flex flex-wrap items-center gap-1.5">
                                        <span className="text-[13.5px] font-bold text-[#0F1E36]">{m.label}</span>
                                        {m.badge && <Pill tone="orange">{m.badge}</Pill>}
                                      </div>
                                      <p className="truncate text-[11.5px] text-[#5F6878]">{m.sub}</p>
                                      {m.id === "qris" && (
                                        <div className="mt-1.5 flex flex-wrap items-center gap-1">
                                          {["gopay", "dana", "shopeepay", "bca_va", "mandiri_va", "bri_va"].map((mini) => (
                                            <span key={mini} className="rounded bg-slate-100 px-1.5 py-0.5 text-[9.5px] font-semibold text-slate-600">
                                              {mini === "bca_va" ? "m-BCA" : mini === "mandiri_va" ? "Livin'" : mini === "bri_va" ? "BRImo" : METHOD[mini]}
                                            </span>
                                          ))}
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                  <span className="shrink-0 text-[11px] font-semibold text-emerald-700">Rp 0</span>
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </>
            )}

            {screen === "pay" && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setForceSelect(true)}
                    className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#5F6878] hover:text-[#0F1E36] cursor-pointer"
                  >
                    <ArrowLeft className="size-3.5" /> Ganti Metode Pembayaran
                  </button>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-2.5 py-1 text-[11px] font-semibold text-sky-700 border border-sky-200">
                    <span className="size-1.5 rounded-full bg-sky-500 animate-pulse-dot" />
                    Menunggu pembayaran…
                  </span>
                </div>

                {isQrMethod(activeMethod) && (
                  <div className="space-y-4">
                    <QrisStandeeCard
                      qrString={payment.qr_string}
                      merchantName={merchantName}
                      reference={payment.reference}
                      amount={activeTotal}
                      onToast={onToast}
                      walletMethod={activeMethod}
                    />

                    {activeMethod !== "qris" && (
                      <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-center">
                        <p className="text-[12px] text-slate-600">Atau lanjutkan langsung lewat aplikasi di perangkat Anda:</p>
                        <Button
                          variant="default"
                          size="sm"
                          className="mt-2"
                          style={{ backgroundColor: bankColor }}
                          onClick={() => onToast?.(`Simulasi deeplink membuka aplikasi ${METHOD[activeMethod]}`, "info")}
                        >
                          <Smartphone className="size-3.5" /> Buka Aplikasi {METHOD[activeMethod]}
                        </Button>
                      </div>
                    )}

                    <div className="overflow-hidden rounded-xl border border-[#E3E5E8] bg-white">
                      <button
                        type="button"
                        onClick={() => setGuideOpen((v) => !v)}
                        className="flex w-full items-center justify-between px-4 py-3 text-left text-[13px] font-bold text-[#0F1E36] hover:bg-slate-50 cursor-pointer"
                      >
                        <span>Cara Pembayaran {METHOD[activeMethod]}</span>
                        <ChevronDown className={cn("size-4 text-slate-500 transition-transform", guideOpen && "rotate-180")} />
                      </button>
                      {guideOpen && (
                        <ol className="list-decimal space-y-1.5 border-t border-[#E3E5E8] bg-[#F7F7F4] py-3 pr-4 pl-8 text-[12.5px] text-slate-700">
                          <li>Buka aplikasi e-wallet atau mobile banking yang mendukung QRIS.</li>
                          <li>Pilih menu <b>Scan / Pindai QR</b>, lalu arahkan kamera ke kode di atas (atau unggah gambar dari tombol <b>Unduh QR</b>).</li>
                          <li>Pastikan nama merchant tertera <b>{merchantName}</b> dengan nominal tepat <b>{rupiah(activeTotal)}</b>.</li>
                          <li>Masukkan PIN pembayaran Anda. Sistem otomatis memverifikasi dalam hitungan detik.</li>
                        </ol>
                      )}
                    </div>
                  </div>
                )}

                {isVaMethod(activeMethod) && (
                  <div className="space-y-4">
                    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                      <div className="flex items-center justify-between gap-2 px-4 py-3 text-white" style={{ backgroundColor: bankColor }}>
                        <div className="flex items-center gap-2.5">
                          <PaymentBrandLogo method={activeMethod} size="sm" className="ring-1 ring-white/40" />
                          <span className="text-[14px] font-bold">{METHOD[activeMethod]}</span>
                        </div>
                        <span className="text-[11px] font-medium text-white/85">Dicek Otomatis</span>
                      </div>

                      <div className="space-y-4 p-4 sm:p-5">
                        {(payment?.biller_code || activeMeta.billerCode) && (
                          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-200 bg-amber-50/70 px-3.5 py-2.5">
                            <div>
                              <p className="text-[10.5px] font-bold tracking-wider text-amber-800 uppercase">Kode Perusahaan (Biller Code)</p>
                              <p className="font-mono text-[18px] font-extrabold tracking-widest text-[#0F1E36]">{payment?.biller_code || activeMeta.billerCode}</p>
                            </div>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleCopy(payment?.biller_code || activeMeta.billerCode, "biller", "Kode perusahaan disalin")}
                            >
                              {copiedKey === "biller" ? <Check className="size-3.5 text-emerald-600" /> : <Copy className="size-3.5" />}
                              {copiedKey === "biller" ? "Disalin" : "Salin"}
                            </Button>
                          </div>
                        )}

                        <div>
                          <p className="text-[11px] font-semibold tracking-wider text-[#5F6878] uppercase">
                            Nomor Virtual Account {payment?.biller_code ? "/ Kode Pembayaran" : ""}
                          </p>
                          <div className="mt-1.5 flex flex-wrap items-center justify-between gap-3 rounded-lg border-2 border-dashed border-slate-300 bg-[#F7F7F4] px-4 py-3">
                            <span className="font-mono text-[19px] font-extrabold tracking-[0.08em] text-[#0F1E36] sm:text-[22px] tabular">
                              {vaFormatted}
                            </span>
                            <Button
                              size="sm"
                              variant="default"
                              onClick={() => handleCopy(payment.va_number, "va", "Nomor Virtual Account disalin")}
                            >
                              {copiedKey === "va" ? <Check className="size-3.5 text-emerald-300" /> : <Copy className="size-3.5" />}
                              {copiedKey === "va" ? "Disalin" : "Salin Nomor"}
                            </Button>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3">
                          <div>
                            <p className="text-[11px] font-semibold text-[#5F6878] uppercase">Total Pembayaran (Transfer Tepat)</p>
                            <p className="text-[18px] font-extrabold tabular text-[#0F1E36]">{rupiah(activeTotal)}</p>
                          </div>
                          <Button size="sm" variant="outline" onClick={() => handleCopy(activeTotal, "amt", "Nominal pembayaran disalin")}>
                            {copiedKey === "amt" ? <Check className="size-3.5 text-emerald-600" /> : <Copy className="size-3.5" />}
                            {copiedKey === "amt" ? "Disalin" : "Salin Nominal"}
                          </Button>
                        </div>

                        <p className="text-[11.5px] text-[#5F6878]">
                          Atas nama rekening tujuan: <b className="text-[#0F1E36]">KOSTRACK · {merchantName}</b>
                        </p>
                      </div>
                    </div>

                    <div className="overflow-hidden rounded-xl border border-[#E3E5E8] bg-white">
                      <button
                        type="button"
                        onClick={() => setGuideOpen((v) => !v)}
                        className="flex w-full items-center justify-between px-4 py-3 text-left text-[13px] font-bold text-[#0F1E36] hover:bg-slate-50 cursor-pointer"
                      >
                        <span>Petunjuk Pembayaran {METHOD[activeMethod]}</span>
                        <ChevronDown className={cn("size-4 text-slate-500 transition-transform", guideOpen && "rotate-180")} />
                      </button>
                      {guideOpen && (
                        <div className="border-t border-[#E3E5E8]">
                          <div className="flex gap-1 border-b border-[#E3E5E8] bg-slate-50 px-3 pt-2">
                            {guideTabs.map((t) => (
                              <button
                                key={t.id}
                                type="button"
                                onClick={() => setGuideTab(t.id)}
                                className={cn(
                                  "rounded-t-md px-3 py-1.5 text-[12px] font-semibold cursor-pointer border-b-2 transition-colors",
                                  guideTab === t.id ? "border-[#E8602E] bg-white text-[#0F1E36]" : "border-transparent text-[#5F6878] hover:text-[#0F1E36]"
                                )}
                              >
                                {t.label}
                              </button>
                            ))}
                          </div>
                          <ol className="list-decimal space-y-2 py-3.5 pr-4 pl-8 text-[12.5px] leading-relaxed text-slate-700">
                            {(guideTabs.find((t) => t.id === guideTab) || guideTabs[0])?.steps.map((step, idx) => (
                              <li key={idx}>{step}</li>
                            ))}
                          </ol>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                <div className="rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-4">
                  <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-slate-700 uppercase">
                      <RefreshCw className={cn("size-3.5 text-[#E8602E]", simulating && "animate-spin")} />
                      Simulator Callback Gateway (Webhook Sandbox)
                    </div>
                    <DemoBadge label="SANDBOX" />
                  </div>
                  <p className="mb-3 text-[11.5px] text-[#5F6878]">
                    Di lingkungan produksi, status berubah otomatis setelah bank/QRIS mengirim webhook terverifikasi ke server KOSTRACK.
                  </p>
                  <div className="grid gap-2 sm:grid-cols-3">
                    <Button size="sm" variant="success" disabled={!!simulating} onClick={() => handleWebhook("settlement")} className="w-full">
                      {simulating === "settlement" ? <Loader2 className="size-3.5 animate-spin" /> : <CheckCircle2 className="size-3.5" />}
                      Simulasi Lunas
                    </Button>
                    <Button size="sm" variant="outline" disabled={!!simulating} onClick={() => handleWebhook("failed")} className="w-full border-rose-200 text-rose-700 hover:bg-rose-50">
                      {simulating === "failed" ? <Loader2 className="size-3.5 animate-spin" /> : <XCircle className="size-3.5" />}
                      Simulasi Gagal
                    </Button>
                    <Button size="sm" variant="outline" disabled={!!simulating} onClick={() => handleWebhook("expire")} className="w-full text-slate-700 hover:bg-slate-100">
                      {simulating === "expire" ? <Loader2 className="size-3.5 animate-spin" /> : <Clock className="size-3.5" />}
                      Kedaluwarsa
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {screen === "paid" && (
              <div className="space-y-5 py-2 text-center">
                <div className="mx-auto grid size-16 place-items-center rounded-full bg-emerald-100 ring-8 ring-emerald-50">
                  <CheckCircle2 className="size-9 text-emerald-600" />
                </div>
                <div>
                  <h3 className="text-[20px] font-extrabold text-[#0F1E36]">Pembayaran Berhasil!</h3>
                  <p className="mt-1 text-[13px] text-[#5F6878]">
                    Transaksi Anda telah terverifikasi otomatis oleh gateway pembayaran.
                  </p>
                </div>
                <div className="mx-auto max-w-md rounded-xl border border-[#E3E5E8] bg-[#F7F7F4] p-4 text-left text-[13px]">
                  <dl className="divide-y divide-[#E3E5E8]">
                    <KV label="Order ID / Ref"><span className="font-mono font-bold text-[#0F1E36]">{payment?.reference}</span></KV>
                    <KV label="Metode"><span className="inline-flex items-center gap-2"><PaymentBrandLogo method={payment?.method} size="sm" /> {METHOD[payment?.method]}</span></KV>
                    <KV label="Waktu Verifikasi">{fmtDateTime(payment?.paid_at)}</KV>
                    <KV label="Status"><Pill tone="green">LUNAS (Settlement)</Pill></KV>
                    <KV label="Total Dibayar"><span className="text-[16px] font-extrabold tabular text-emerald-700">{rupiah(activeTotal)}</span></KV>
                  </dl>
                </div>
                <div className="flex flex-wrap justify-center gap-2 pt-1">
                  {onViewReceipt && (
                    <Button variant="brand" size="lg" onClick={onViewReceipt}>
                      <Receipt className="size-4" /> {receiptLabel}
                    </Button>
                  )}
                  <Button variant={onViewReceipt ? "outline" : "brand"} size="lg" onClick={onClose}>
                    Selesai
                  </Button>
                </div>
              </div>
            )}

            {(screen === "failed" || screen === "expired") && (
              <div className="space-y-5 py-4 text-center">
                <div className={cn("mx-auto grid size-16 place-items-center rounded-full ring-8", screen === "failed" ? "bg-rose-100 ring-rose-50" : "bg-amber-100 ring-amber-50")}>
                  {screen === "failed" ? <XCircle className="size-9 text-rose-600" /> : <AlertTriangle className="size-9 text-amber-600" />}
                </div>
                <div>
                  <h3 className="text-[19px] font-extrabold text-[#0F1E36]">
                    {screen === "failed" ? "Pembayaran Tidak Berhasil" : "Waktu Pembayaran Telah Habis"}
                  </h3>
                  <p className="mx-auto mt-1 max-w-sm text-[13px] text-[#5F6878]">
                    {screen === "failed"
                      ? `Gateway melaporkan transaksi ${payment?.reference} gagal diproses. Dana tidak terpotong.`
                      : `Kode pembayaran ${payment?.reference} sudah kedaluwarsa. Silakan buat kode baru untuk melanjutkan.`}
                  </p>
                </div>
                <div className="flex flex-wrap justify-center gap-2">
                  <Button variant="brand" size="lg" onClick={() => setForceSelect(true)}>
                    <RefreshCw className="size-4" /> Pilih Metode / Coba Lagi
                  </Button>
                  <Button variant="outline" size="lg" onClick={onClose}>Tutup</Button>
                </div>
              </div>
            )}
          </div>

          <aside className="hidden border-l border-[#E3E5E8] bg-[#F7F7F4] p-5 lg:block">
            {renderOrderSummary()}
          </aside>
        </div>

        <div className="shrink-0 border-t border-[#E3E5E8] bg-white px-4 py-3 sm:px-6">
          {screen === "select" ? (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2.5 text-[12px]">
                <PaymentBrandLogo method={selectedMethod} size="sm" />
                <div>
                  <p className="font-bold text-[#0F1E36]">{METHOD[selectedMethod]}</p>
                  <p className="flex items-center gap-1 text-[10.5px] text-[#5F6878]">
                    <Lock className="size-3 text-emerald-600" /> TLS 256-bit · Powered by <b>KOSTRACK Pay</b>
                  </p>
                </div>
              </div>
              <Button variant="brand" size="lg" className="w-full sm:w-auto" disabled={creating} onClick={handleContinue}>
                {creating ? (
                  <>
                    <Loader2 className="size-4 animate-spin" /> Menyiapkan kode…
                  </>
                ) : (
                  <>
                    Lanjutkan Pembayaran <ArrowRight className="size-4" />
                  </>
                )}
              </Button>
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#5F6878]">
              <span className="inline-flex items-center gap-1.5">
                <Lock className="size-3.5 text-emerald-600" /> Enkripsi End-to-End · Diverifikasi oleh <b>KOSTRACK Pay (Sandbox)</b>
              </span>
              <span className="font-mono text-[10.5px] text-slate-400">ID: {payment?.reference || "DRAFT"}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 5. PUBLIC PAGES (LANDING, PRICING & AUTH)
 * ========================================================================== */

function LandingPage({ plans = DEFAULT_PLANS, go, onDemoSignIn, onOpenCustom }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("beranda");
  const [locImgErr, setLocImgErr] = useState(false);

  const navItems = useMemo(
    () => [
      { id: "beranda", label: "Beranda" },
      { id: "fitur", label: "Fitur" },
      { id: "cara-kerja", label: "Cara Kerja" },
      { id: "tentang", label: "Tentang KOSTRACK" },
      { id: "harga", label: "Harga" },
    ],
    []
  );

  const scrollToSection = useCallback((id) => {
    setMenuOpen(false);
    setActiveNav(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 130;
      let current = "beranda";
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos) {
          current = item.id;
        }
      }
      setActiveNav(current);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [navItems]);

  const features = [
    { icon: Building2, title: "Multi-Cabang Satu Akun", desc: "Kelola banyak properti dalam satu login, bandingkan pendapatan/tunggakan antar cabang, dan nomor kamar unik per cabang." },
    { icon: BedDouble, title: "Manajemen Kamar & Kuota", desc: "Tipe, tarif, foto, status Tersedia/Terisi/Perbaikan. Kuota dihitung transparan dari total kamar lintas cabang." },
    { icon: QrCode, title: "Pembayaran Digital QRIS/VA", desc: "QRIS dinamis & Virtual Account otomatis. Status Lunas hanya berubah dari notifikasi gateway terverifikasi." },
    { icon: BellRing, title: "Pengingat WhatsApp Akun", desc: "Jadwal pengingat berlaku untuk seluruh akun lintas cabang, lengkap dengan email cadangan otomatis." },
    { icon: MessageSquareWarning, title: "Keluhan & Pengumuman", desc: "Tiket keluhan real-time per cabang dan pengumuman yang dapat ditargetkan ke satu, beberapa, atau semua cabang." },
    { icon: Sparkles, title: "Paket Custom (>50 Kamar)", desc: "Punya lebih dari 50 kamar? Tim internal KOSTRACK menyiapkan batas kamar, harga, dan masa berlaku khusus." },
  ];

  const steps = [
    {
      num: "01",
      icon: Building2,
      title: "Daftar & Tambahkan Cabang Kos",
      desc: "Mulai dengan uji coba Basic 14 hari. Masukkan cabang pertama Anda lalu tambahkan kamar lengkap dengan tipe, tarif, dan fasilitas. Nomor kamar unik di tiap cabang.",
      tag: "Setup ±5 menit",
    },
    {
      num: "02",
      icon: Users,
      title: "Undang Penghuni & Aktifkan Tagihan",
      desc: "Tempatkan penghuni ke kamar masing-masing. Pengingat WhatsApp dengan email cadangan berjalan otomatis untuk seluruh akun, lengkap dengan pembayaran QRIS & Virtual Account.",
      tag: "Otomatis tiap bulan",
    },
    {
      num: "03",
      icon: FileBarChart,
      title: "Pantau Laporan & Berkembang Tanpa Batas",
      desc: "Bandingkan pendapatan, tunggakan, okupansi, dan keluhan antar cabang secara real-time. Saat kamar melebihi 50 unit, ajukan Paket Custom langsung kepada tim kami.",
      tag: "Siap multi-cabang",
    },
  ];

  const pillars = [
    {
      icon: ShieldCheck,
      title: "Status Lunas Terverifikasi",
      desc: "Setiap pembayaran sewa hanya berubah menjadi Lunas melalui callback payment gateway resmi — mencegah kesalahan catat manual.",
    },
    {
      icon: Lock,
      title: "Isolasi Data Ketat",
      desc: "Data tiap pemilik dipisahkan secara menyeluruh dan panel Admin Internal terpisah penuh dari akun pemilik maupun penghuni.",
    },
    {
      icon: Sparkles,
      title: "Fleksibel Mengikuti Pertumbuhan",
      desc: "Mulai dari 1 properti kecil hingga jaringan banyak cabang. Data lama tidak pernah dihapus saat langganan berakhir atau kuota turun.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F7F7F4] text-[#1C2230]">
      <header className="fixed inset-x-0 top-0 z-40 border-b border-[#E3E5E8] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-[68px] max-w-[1200px] items-center gap-4 px-5">
          <button
            type="button"
            onClick={() => scrollToSection("beranda")}
            className="shrink-0 cursor-pointer"
            aria-label="KOSTRACK Beranda"
          >
            <Logo useImage className="h-10" />
          </button>

          <nav className="hidden flex-1 items-center justify-center gap-1 lg:flex" aria-label="Navigasi utama">
            {navItems.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={cn(
                    "relative whitespace-nowrap rounded-md px-3.5 py-2 text-[14px] font-medium transition-colors cursor-pointer",
                    isActive
                      ? "bg-[#FFF3ED] font-semibold text-[#D24F1F]"
                      : "text-slate-600 hover:bg-slate-100 hover:text-[#0F1E36]"
                  )}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="ml-auto hidden shrink-0 items-center gap-2 lg:flex">
            <Button variant="ghost" onClick={() => go("login")}>Masuk</Button>
            <Button variant="default" onClick={() => onDemoSignIn("owner")}>Demo Pemilik</Button>
          </div>

          <button
            type="button"
            className="ml-auto grid size-10 shrink-0 place-items-center rounded-md border border-[#E3E5E8] bg-white lg:hidden cursor-pointer"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Buka menu navigasi"
          >
            {menuOpen ? <X className="size-4 text-[#0F1E36]" /> : <Menu className="size-4 text-[#0F1E36]" />}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-[#E3E5E8] bg-white px-5 py-4 shadow-lg lg:hidden animate-rise">
            <nav className="space-y-1" aria-label="Navigasi mobile">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={cn(
                    "block w-full rounded-md px-3 py-2.5 text-left text-[14.5px] font-medium cursor-pointer",
                    activeNav === item.id
                      ? "bg-[#FFF3ED] font-semibold text-[#D24F1F]"
                      : "text-[#0F1E36] hover:bg-slate-50"
                  )}
                >
                  {item.label}
                </button>
              ))}
            </nav>
            <div className="mt-4 grid grid-cols-2 gap-2 border-t border-[#E3E5E8] pt-4">
              <Button variant="outline" onClick={() => { setMenuOpen(false); go("login"); }}>Masuk</Button>
              <Button variant="outline" onClick={() => { setMenuOpen(false); onDemoSignIn("tenant"); }}>Demo Penghuni</Button>
              <Button variant="brand" className="col-span-2" onClick={() => { setMenuOpen(false); onDemoSignIn("owner"); }}>
                Coba Demo Pemilik
              </Button>
            </div>
          </div>
        )}
      </header>

      <section id="beranda" className="scroll-mt-20 mx-auto grid max-w-[1200px] items-center gap-12 px-5 pt-28 pb-16 lg:grid-cols-[1fr_1.08fr] lg:pt-36 lg:pb-20">
        <div className="animate-rise">
          <p className="inline-flex items-center gap-2 rounded-md border border-[#E3E5E8] bg-white px-3 py-1 text-[12px] font-semibold text-[#0F1E36]">
            <span className="size-1.5 rounded-full bg-[#E8602E]" />
            Kini mendukung Multi-Cabang & Paket Custom (&gt;50 Kamar)
          </p>
          <h1 className="mt-5 text-[36px] leading-[1.08] font-extrabold tracking-[-0.03em] text-[#0F1E36] sm:text-[50px]">
            Kelola Banyak Cabang Kos, <span className="text-[#E8602E]">Satu Dasbor Terpadu.</span>
          </h1>
          <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-slate-600">
            Mulai dari Rp 29.000/bulan. Pindah antar cabang tanpa login ulang, pantau perbandingan performa, otomatiskan tagihan QRIS/VA, hingga penyesuaian skala Custom.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button variant="brand" size="lg" onClick={() => onDemoSignIn("owner")}>
              Coba Demo Pemilik (2 Cabang) <ArrowRight className="size-4" />
            </Button>
            <Button variant="outline" size="lg" onClick={() => scrollToSection("harga")}>
              Lihat Harga
            </Button>
            <Button variant="ghost" size="lg" onClick={() => onDemoSignIn("admin")}>
              Panel Admin Internal
            </Button>
          </div>
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[12.5px] font-medium text-slate-600">
            <span>Basic: <b className="text-[#0F1E36]">Rp 29rb</b> (10 kamar)</span>
            <span>Standard: <b className="text-[#0F1E36]">Rp 49rb</b> (25 kamar)</span>
            <span>Premium: <b className="text-[#0F1E36]">Rp 79rb</b> (50 kamar)</span>
          </div>
        </div>
        <div className="animate-rise"><DashboardPreview /></div>
      </section>

      <section id="fitur" className="scroll-mt-20 border-y border-[#E3E5E8] bg-white py-20">
        <div className="mx-auto max-w-[1200px] px-5">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E8602E] uppercase">Fitur Utama</p>
            <h2 className="mt-2 text-[28px] leading-tight font-bold tracking-tight text-[#0F1E36] sm:text-[34px]">
              Dirancang untuk pertumbuhan bisnis kos Anda.
            </h2>
            <p className="mt-3 text-[15px] text-slate-600">
              Semua kebutuhan operasional harian pemilik kos dan portal penghuni terhubung rapi dalam satu ekosistem yang ringan dan mudah digunakan.
            </p>
          </div>
          <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-[#E3E5E8] bg-[#E3E5E8] md:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, title, desc }) => (
              <article key={title} className="bg-white p-6 transition-colors hover:bg-[#FAFAF8]">
                <div className="flex items-center gap-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-md bg-[#0F1E36] text-white"><Icon className="size-[18px]" /></span>
                  <h3 className="font-semibold text-[#0F1E36]">{title}</h3>
                </div>
                <p className="mt-3 text-[13.5px] leading-relaxed text-slate-600">{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="cara-kerja" className="scroll-mt-20 bg-[#F7F7F4] py-20">
        <div className="mx-auto max-w-[1200px] px-5">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E8602E] uppercase">Cara Kerja</p>
              <h2 className="mt-2 text-[28px] leading-tight font-bold tracking-tight text-[#0F1E36] sm:text-[34px]">
                Tiga langkah praktis dari pembukuan manual ke otomatis.
              </h2>
            </div>
            <Button variant="outline" onClick={() => onDemoSignIn("tenant")}>
              Lihat Portal Penghuni <ArrowUpRight className="size-4" />
            </Button>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {steps.map(({ num, icon: Icon, title, desc, tag }) => (
              <article key={num} className="relative flex flex-col rounded-xl border border-[#E3E5E8] bg-white p-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[28px] leading-none font-extrabold text-[#E8602E]/90">{num}</span>
                  <span className="grid size-10 place-items-center rounded-lg bg-[#0F1E36] text-white">
                    <Icon className="size-5" />
                  </span>
                </div>
                <h3 className="mt-5 text-[17px] font-bold text-[#0F1E36]">{title}</h3>
                <p className="mt-2.5 flex-1 text-[13.5px] leading-relaxed text-slate-600">{desc}</p>
                <div className="mt-5 border-t border-[#E3E5E8] pt-3.5">
                  <Pill tone="orange">{tag}</Pill>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 rounded-xl border border-[#E3E5E8] bg-white p-5 sm:p-6">
            <p className="mb-4 text-[12px] font-semibold tracking-[0.16em] text-[#5F6878] uppercase">
              Alur Tagihan & Pembayaran Penghuni
            </p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { icon: CalendarClock, title: "Tagihan Terbit", sub: "Otomatis sesuai tanggal jatuh tempo tiap kamar" },
                { icon: MessageCircle, title: "Pengingat WhatsApp", sub: "Berlaku lintas cabang dengan email cadangan" },
                { icon: QrCode, title: "Bayar QRIS / VA", sub: "Penghuni memilih metode dari portal mobile" },
                { icon: CheckCircle2, title: "Lunas & Kuitansi", sub: "Terverifikasi webhook & kuitansi siap cetak PDF" },
              ].map(({ icon: StepIcon, title, sub }, idx) => (
                <div key={title} className="relative flex items-start gap-3 rounded-lg border border-[#E3E5E8] bg-[#F7F7F4] p-3.5">
                  <span className="grid size-8 shrink-0 place-items-center rounded-md bg-[#FFF3ED] text-[#D24F1F]">
                    <StepIcon className="size-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[13px] font-bold text-[#0F1E36]">{idx + 1}. {title}</p>
                    <p className="mt-0.5 text-[11.5px] leading-snug text-[#5F6878]">{sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="tentang" className="scroll-mt-20 border-y border-[#E3E5E8] bg-white py-20">
        <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-5 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
          <div className="relative overflow-hidden rounded-2xl border border-[#E3E5E8] bg-[#0B1526] shadow-sm">
            {!locImgErr ? (
              <img
                src={ROOM_PHOTOS.location}
                alt="Pengelolaan properti kos modern di Surabaya"
                className="h-[340px] w-full object-cover opacity-80 sm:h-[400px]"
                loading="lazy"
                onError={() => setLocImgErr(true)}
              />
            ) : (
              <div className="flex h-[340px] w-full items-center justify-center bg-gradient-to-br from-[#0B1526] to-[#1D3557] sm:h-[400px]">
                <Building2 className="size-20 text-white/25" />
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1526] via-[#0B1526]/40 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-orange-400/30 bg-[#E8602E]/20 px-2.5 py-1 text-[11px] font-semibold text-orange-200">
                <MapPin className="size-3.5" /> Surabaya, Jawa Timur · Indonesia
              </span>
              <p className="mt-3 text-[20px] leading-snug font-bold">
                Dibangun khusus untuk alur kerja pemilik kos Indonesia.
              </p>
              <div className="mt-4 grid grid-cols-3 gap-3 border-t border-white/15 pt-4 text-left">
                <div>
                  <p className="text-[18px] font-extrabold text-white tabular">14 Hr</p>
                  <p className="text-[11px] text-slate-300">Uji coba Basic</p>
                </div>
                <div>
                  <p className="text-[18px] font-extrabold text-white tabular">Bebas</p>
                  <p className="text-[11px] text-slate-300">Jumlah cabang</p>
                </div>
                <div>
                  <p className="text-[18px] font-extrabold text-white tabular">50+</p>
                  <p className="text-[11px] text-slate-300">Dukungan Custom</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E8602E] uppercase">Tentang KOSTRACK</p>
            <h2 className="mt-2 text-[28px] leading-tight font-bold tracking-tight text-[#0F1E36] sm:text-[34px]">
              Bukan sekadar buku kas digital, tapi sistem operasional kos jangka panjang.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate-600">
              <b>KOSTRACK</b> lahir dari kebutuhan nyata pemilik kos di Surabaya dan kota-kota besar Indonesia yang kewalahan mencatat tagihan di chat WhatsApp, memantau pembayaran manual, serta mengurus beberapa cabang sekaligus.
            </p>
            <div className="mt-6 space-y-3.5">
              {pillars.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="flex items-start gap-3.5 rounded-lg border border-[#E3E5E8] bg-[#F7F7F4] p-4">
                  <span className="grid size-9 shrink-0 place-items-center rounded-md bg-[#0F1E36] text-white">
                    <Icon className="size-4" />
                  </span>
                  <div>
                    <h3 className="text-[14.5px] font-bold text-[#0F1E36]">{title}</h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-slate-600">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="harga" className="scroll-mt-20 bg-[#F7F7F4] py-20">
        <div className="mx-auto max-w-[1200px] px-5">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E8602E] uppercase">Harga Langganan</p>
            <h2 className="mt-2 text-[28px] leading-tight font-bold tracking-tight text-[#0F1E36] sm:text-[34px]">
              Satu harga bulanan, jumlah cabang bebas.
            </h2>
            <p className="mt-3 text-[15px] text-slate-600">
              Kuota dihitung dari <b>total kamar di semua cabang</b> dalam satu akun. Pemilik baru langsung memperoleh uji coba Basic 14 hari.
            </p>
          </div>

          <div className="mt-10">
            <PlanCards
              plans={plans.filter((p) => p.active)}
              onPick={() => go("register")}
              onPickCustom={() => (onOpenCustom ? onOpenCustom() : go("pricing"))}
              cta={(p) => `Pilih ${p.name}`}
            />
          </div>

          <p className="mt-6 flex flex-wrap items-center justify-center gap-2 text-center text-[12.5px] text-[#5F6878]">
            <ShieldCheck className="size-4 text-[#E8602E]" />
            Data tidak pernah dihapus jika langganan berakhir atau kuota turun. Butuh rincian lengkap?
            <button type="button" onClick={() => go("pricing")} className="font-semibold text-[#0F1E36] underline hover:text-[#E8602E] cursor-pointer">
              Buka halaman Harga
            </button>
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-5 pb-16">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#0F1E36] p-8 text-white md:flex-row md:items-center md:p-10">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-orange-300 uppercase">Siap Merapikan Kos Anda?</p>
            <h2 className="mt-2 text-[24px] leading-snug font-bold sm:text-[28px]">
              Coba langsung pengelolaan 2 cabang dalam satu akun sekarang.
            </h2>
            <p className="mt-2 text-[14px] text-slate-300">
              Uji fitur pindah cabang, pembayaran QRIS/VA simulasi, laporan gabungan, hingga pengajuan Paket Custom tanpa registrasi.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Button variant="brand" size="lg" onClick={() => onDemoSignIn("owner")}>
              Buka Demo Pemilik <ArrowRight className="size-4" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-white/25 bg-transparent text-white hover:bg-white/10"
              onClick={() => (onOpenCustom ? onOpenCustom() : go("pricing"))}
            >
              Ajukan Custom
            </Button>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#1E293B] bg-[#0B1526] text-slate-300">
        <div className="mx-auto max-w-[1200px] px-5 py-14">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.45fr_1fr_1fr_1.2fr]">
            <div>
              <Logo tone="dark" />
              <p className="mt-4 max-w-xs text-[13.5px] leading-relaxed text-slate-400">
                Platform SaaS manajemen kos modern untuk pemilik & penghuni di Indonesia. Kelola banyak cabang, otomatiskan tagihan QRIS/VA, dan pantau laporan keuangan secara terpadu.
              </p>
              <div className="mt-4 inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-[11.5px] text-slate-300">
                <MapPin className="size-3.5 text-[#E8602E]" /> Surabaya, Jawa Timur
              </div>
            </div>

            <div>
              <h3 className="text-[12.5px] font-bold tracking-wider text-white uppercase">Navigasi</h3>
              <ul className="mt-4 space-y-2.5 text-[13.5px]">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      className="text-slate-400 transition-colors hover:text-[#E8602E] cursor-pointer"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[12.5px] font-bold tracking-wider text-white uppercase">Produk & Akses</h3>
              <ul className="mt-4 space-y-2.5 text-[13.5px]">
                <li><button type="button" onClick={() => onDemoSignIn("owner")} className="text-slate-400 transition-colors hover:text-[#E8602E] cursor-pointer">Dasbor Pemilik</button></li>
                <li><button type="button" onClick={() => onDemoSignIn("tenant")} className="text-slate-400 transition-colors hover:text-[#E8602E] cursor-pointer">Portal Penghuni</button></li>
                <li><button type="button" onClick={() => onDemoSignIn("admin")} className="text-slate-400 transition-colors hover:text-[#E8602E] cursor-pointer">Panel Admin Internal</button></li>
                <li><button type="button" onClick={() => go("login")} className="text-slate-400 transition-colors hover:text-[#E8602E] cursor-pointer">Masuk Akun</button></li>
                <li><button type="button" onClick={() => go("register")} className="text-slate-400 transition-colors hover:text-[#E8602E] cursor-pointer">Daftar Uji Coba 14 Hari</button></li>
              </ul>
            </div>

            <div>
              <h3 className="text-[12.5px] font-bold tracking-wider text-white uppercase">Kontak & Bantuan</h3>
              <ul className="mt-4 space-y-3 text-[13px] text-slate-400">
                <li className="flex items-start gap-2.5"><Mail className="mt-0.5 size-4 shrink-0 text-[#E8602E]" /><span>tim@kostrack.id</span></li>
                <li className="flex items-start gap-2.5"><Phone className="mt-0.5 size-4 shrink-0 text-[#E8602E]" /><span>+62 812-3456-7890 (WhatsApp)</span></li>
                <li className="flex items-start gap-2.5"><Clock className="mt-0.5 size-4 shrink-0 text-[#E8602E]" /><span>Senin – Sabtu, 08.00 – 17.00 WIB</span></li>
                <li className="flex items-start gap-2.5"><MapPin className="mt-0.5 size-4 shrink-0 text-[#E8602E]" /><span>Jl. Airlangga, Gubeng, Surabaya, Jawa Timur</span></li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-[12px] text-slate-500 sm:flex-row">
            <p>© {new Date().getFullYear()} KOSTRACK · Smart Boarding House Management. Hak cipta dilindungi.</p>
            <div className="flex items-center gap-2">
              <DemoBadge show label="PRATINJAU INTERAKTIF" />
              <span>Data & transaksi bersifat simulasi.</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function PricingPage({ plans, go, onDemoSignIn, onOpenCustom }) {
  return (
    <div className="min-h-screen bg-[#F7F7F4]">
      <header className="border-b border-[#E3E5E8] bg-white">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5">
          <button onClick={() => go("landing")} className="cursor-pointer"><Logo compact /></button>
          <div className="flex items-center gap-2">
            <Button variant="ghost" onClick={() => go("login")}>Masuk</Button>
            <Button variant="brand" onClick={() => onDemoSignIn("owner")}>Coba Demo</Button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-[1200px] px-5 py-14 animate-rise">
        <button onClick={() => go("landing")} className="mb-4 inline-flex items-center gap-1 text-[13px] text-[#5F6878] hover:text-[#0F1E36] cursor-pointer">
          <ArrowLeft className="size-3.5" /> Kembali ke beranda
        </button>
        <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E8602E] uppercase">Harga Langganan</p>
        <h1 className="mt-2 max-w-xl text-[32px] leading-tight font-bold tracking-tight text-[#0F1E36]">
          Satu harga bulanan, jumlah cabang bebas.
        </h1>
        <p className="mt-2 max-w-2xl text-[15px] text-slate-600">
          Kuota paket dihitung dari <b>total kamar di semua cabang</b> dalam satu akun. Pemilik baru mendapatkan uji coba Basic 14 hari.
        </p>
        <div className="mt-10">
          <PlanCards
            plans={plans.filter((p) => p.active)}
            onPick={() => go("register")}
            onPickCustom={onOpenCustom}
            cta={(p) => `Pilih ${p.name}`}
          />
        </div>
        <p className="mt-6 flex items-center gap-2 text-[12.5px] text-[#5F6878]">
          <ShieldCheck className="size-4 text-[#E8602E]" />
          Pembayaran terverifikasi via gateway resmi. Data tidak pernah dihapus jika langganan berakhir atau kuota turun.
        </p>
      </main>
    </div>
  );
}

function AuthScreen({ mode, go, onDemoSignIn, onAuthSuccess }) {
  const [email, setEmail] = useState(mode === "login" ? "budi.santoso@kostrack.id" : "");
  const [password, setPassword] = useState(mode === "login" ? "••••••••" : "");
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);

  return (
    <div className="grid min-h-screen lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-[#0B1526] p-12 text-white lg:flex">
        <button onClick={() => go("landing")} className="self-start cursor-pointer"><Logo tone="dark" /></button>
        <div className="max-w-md">
          <p className="mb-4 text-[11px] font-semibold tracking-[0.2em] text-orange-300 uppercase">Multi-Cabang & Aman</p>
          <h2 className="text-[30px] leading-[1.15] font-bold">Satu akun, banyak cabang, isolasi data ketat antar pemilik.</h2>
          <p className="mt-4 text-[14px] text-slate-300">Akun pemilik tidak lagi memiliki akses admin internal — peran Admin KOSTRACK terpisah sepenuhnya.</p>
        </div>
        <p className="text-xs text-slate-500">© {new Date().getFullYear()} KOSTRACK</p>
      </aside>
      <main className="flex flex-col items-center justify-center bg-[#F7F7F4] px-4 py-10">
        <div className="w-full max-w-[430px] rounded-xl border border-[#E3E5E8] bg-white p-7 shadow-sm">
          <h1 className="text-[22px] font-bold text-[#0F1E36]">
            {mode === "login" ? "Masuk ke KOSTRACK" : mode === "register" ? "Daftar Akun Baru" : "Reset Kata Sandi"}
          </h1>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setBusy(true);
              setTimeout(() => { setBusy(false); onAuthSuccess?.(mode); }, 350);
            }}
            className="mt-5 space-y-4"
          >
            {mode === "register" && <Field label="Nama lengkap"><Input required value={name} onChange={(e) => setName(e.target.value)} /></Field>}
            <Field label="Email"><Input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} /></Field>
            {mode !== "forgot" && <Field label="Kata sandi"><Input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} /></Field>}
            <Button type="submit" variant="brand" className="h-10 w-full" disabled={busy}>
              {busy && <Loader2 className="size-4 animate-spin" />}
              {mode === "login" ? "Masuk" : mode === "register" ? "Lanjut" : "Kirim Tautan"}
            </Button>
          </form>
        </div>
        <div className="mt-5 w-full max-w-[430px] rounded-xl border border-dashed border-orange-300 bg-[#FFF3ED] p-4">
          <p className="text-[13px] font-bold text-[#0F1E36]">Akses Demo Instan</p>
          <div className="mt-3 grid grid-cols-3 gap-2">
            <Button variant="default" size="sm" onClick={() => onDemoSignIn("owner")}>Pemilik</Button>
            <Button variant="outline" size="sm" onClick={() => onDemoSignIn("tenant")}>Penghuni</Button>
            <Button variant="outline" size="sm" onClick={() => onDemoSignIn("admin")}>Admin</Button>
          </div>
        </div>
      </main>
    </div>
  );
}

/* ============================================================================
 * 6. ROLE SWITCH BAR (PREVIEW TOOLBAR)
 * ========================================================================== */

function RoleSwitchBar({
  surface,
  actor,
  state,
  onSwitch,
  onSelectOwner,
  onSelectTenant,
  onTryUnauthorizedAdmin,
  onReset,
}) {
  return (
    <div className="border-b border-[#1E293B] bg-[#07101E] px-3 py-2 text-[11.5px] text-slate-300 sm:px-5 print:hidden">
      <div className="mx-auto flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <DemoBadge show label="PRATINJAU V2" />
          <span className="hidden text-slate-400 md:inline">Peran aktif:</span>
          <span className="rounded bg-white/10 px-2 py-0.5 font-semibold text-white">
            {actor.role === "admin"
              ? "Admin Internal"
              : actor.role === "tenant"
                ? "Penghuni"
                : `Pemilik (${state.owners.find((o) => o.user_id === actor.owner_id)?.full_name || "—"})`}
          </span>

          {surface === "owner" && onSelectOwner && (
            <select
              aria-label="Ganti akun pemilik uji"
              value={actor.owner_id || ""}
              onChange={(e) => onSelectOwner(e.target.value)}
              className="h-7 rounded border border-white/15 bg-white/10 px-2 text-[11.5px] font-medium text-white focus:outline-none cursor-pointer"
            >
              {state.owners.map((o) => (
                <option key={o.user_id} value={o.user_id} className="text-[#0F1E36]">
                  Akun: {o.full_name}
                </option>
              ))}
            </select>
          )}

          {surface === "tenant" && onSelectTenant && (
            <select
              aria-label="Ganti akun penghuni uji"
              value={actor.tenant_id || ""}
              onChange={(e) => onSelectTenant(e.target.value)}
              className="h-7 rounded border border-white/15 bg-white/10 px-2 text-[11.5px] font-medium text-white focus:outline-none cursor-pointer"
            >
              {state.tenants
                .filter((t) => t.status === "active")
                .map((t) => (
                  <option key={t.id} value={t.id} className="text-[#0F1E36]">
                    {t.full_name} · {getPropertyName(state, t.property_id).replace(/^Kos Graha Asri\s*/i, "")}
                  </option>
                ))}
            </select>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {[
            ["landing", "Beranda"],
            ["owner", "Pemilik"],
            ["tenant", "Penghuni"],
            ["admin", "Admin"],
          ].map(([k, lbl]) => (
            <button
              key={k}
              type="button"
              onClick={() => onSwitch(k)}
              className={cn(
                "rounded px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer",
                surface === k ? "bg-[#E8602E] text-white" : "bg-white/10 text-slate-200 hover:bg-white/20"
              )}
            >
              {lbl}
            </button>
          ))}
          {surface === "owner" && onTryUnauthorizedAdmin && (
            <button
              type="button"
              onClick={onTryUnauthorizedAdmin}
              className="inline-flex items-center gap-1 rounded border border-rose-400/40 bg-rose-500/20 px-2 py-1 text-[11px] font-semibold text-rose-200 hover:bg-rose-500/30 cursor-pointer"
              title="Buka halaman Admin tanpa mengganti sesi Pemilik (uji guard 403)"
            >
              <ShieldAlert className="size-3" /> Uji 403
            </button>
          )}
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1 rounded bg-white/10 px-2 py-1 text-[11px] font-medium text-slate-300 hover:bg-white/20 hover:text-white cursor-pointer"
            title="Reset data demo V2"
          >
            <RotateCcw className="size-3" /> Reset
          </button>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 7. OWNER WORKSPACE VIEWS (MULTI-BRANCH AWARE)
 * ========================================================================== */

function StatCard({ label, value, icon: Icon, hint, tone = "text-slate-400" }) {
  return (
    <div className="rounded-lg border border-[#E3E5E8] bg-white p-4">
      <div className="flex items-center justify-between">
        <p className="text-[12.5px] font-medium text-[#5F6878]">{label}</p>
        <Icon className={cn("size-4", tone)} />
      </div>
      <p className="mt-2 text-[25px] leading-none font-bold tracking-tight text-[#0F1E36] tabular">{value}</p>
      {hint && <p className="mt-1.5 text-[12px] text-[#5F6878]">{hint}</p>}
    </div>
  );
}

function OwnerOverview({ state, actor, activeBranchId, setActiveBranchId, navigate }) {
  const curPeriod = toPeriod(new Date());
  const today = todayIso();
  const isAll = activeBranchId === "all";

  const ownerProps = state.properties.filter((p) => p.owner_id === actor.owner_id);
  const scopeProps = isAll ? ownerProps : ownerProps.filter((p) => p.id === activeBranchId);
  const scopePropIds = useMemo(() => new Set(scopeProps.map((p) => p.id)), [scopeProps]);

  const scopeRooms = state.rooms.filter((r) => r.owner_id === actor.owner_id && scopePropIds.has(r.property_id));
  const scopeTenants = state.tenants.filter((t) => t.owner_id === actor.owner_id && scopePropIds.has(t.property_id));
  const scopePayments = state.payments.filter((p) => p.owner_id === actor.owner_id && scopePropIds.has(p.property_id));
  const scopeComplaints = state.complaints.filter((c) => c.owner_id === actor.owner_id && scopePropIds.has(c.property_id));

  const branchComparison = useMemo(() => {
    return ownerProps.map((prop) => {
      const pRooms = state.rooms.filter((r) => r.property_id === prop.id);
      const occCount = pRooms.filter((r) => r.status === "occupied").length;
      const pPaysMonth = state.payments.filter((p) => p.property_id === prop.id && p.period === curPeriod);
      const pPaidAmount = pPaysMonth.filter((p) => p.status === "paid").reduce((a, p) => a + p.amount, 0);
      const pExpected = pPaysMonth.reduce((a, p) => a + p.amount, 0);
      const pUnpaidAll = state.payments.filter((p) => p.property_id === prop.id && p.status !== "paid");
      const pUnpaidAmount = pUnpaidAll.reduce((a, p) => a + p.amount, 0);
      const pActiveComplaints = state.complaints.filter((c) => c.property_id === prop.id && c.status !== "resolved").length;
      return {
        id: prop.id,
        name: prop.name,
        shortName: prop.name.replace(/^Kos Graha Asri\s*/i, ""),
        city: prop.city,
        is_archived: prop.is_archived,
        totalRooms: pRooms.length,
        occupiedRooms: occCount,
        occupancyPct: pRooms.length ? Math.round((occCount / pRooms.length) * 100) : 0,
        paidThisMonth: pPaidAmount,
        expectedThisMonth: pExpected,
        unpaidAmount: pUnpaidAmount,
        unpaidCount: pUnpaidAll.length,
        activeComplaints: pActiveComplaints,
      };
    });
  }, [ownerProps, state.rooms, state.payments, state.complaints, curPeriod]);

  const stats = useMemo(() => {
    const totalRooms = scopeRooms.length;
    const occupiedRooms = scopeRooms.filter((r) => r.status === "occupied").length;
    const availableRooms = scopeRooms.filter((r) => r.status === "available").length;
    const maintenanceRooms = scopeRooms.filter((r) => r.status === "maintenance").length;
    const totalTenants = scopeTenants.filter((t) => t.status === "active").length;
    const thisMonthPays = scopePayments.filter((p) => p.period === curPeriod);
    const paidThisMonth = thisMonthPays.filter((p) => p.status === "paid");
    const paidAmount = paidThisMonth.reduce((a, p) => a + p.amount, 0);
    const expectedAmount = thisMonthPays.reduce((a, p) => a + p.amount, 0);
    const unpaid = scopePayments.filter((p) => p.status !== "paid");
    const overdueCount = unpaid.filter((p) => p.status === "overdue").length;
    const openComplaints = scopeComplaints.filter((c) => c.status !== "resolved").length;
    return {
      totalRooms,
      occupiedRooms,
      availableRooms,
      maintenanceRooms,
      totalTenants,
      paidAmount,
      paidCount: paidThisMonth.length,
      expectedAmount,
      unpaidCount: unpaid.length,
      unpaidAmount: unpaid.reduce((a, p) => a + p.amount, 0),
      overdueCount,
      openComplaints,
    };
  }, [scopeRooms, scopeTenants, scopePayments, scopeComplaints, curPeriod]);

  const monthlyData = useMemo(() => {
    const now = new Date();
    return Array.from({ length: 6 }).map((_, idx) => {
      const p = toPeriod(shiftMonth(now, idx - 5));
      const rows = scopePayments.filter((x) => x.period === p);
      return {
        label: periodShort(p),
        billed: rows.reduce((a, x) => a + x.amount, 0),
        collected: rows.filter((x) => x.status === "paid").reduce((a, x) => a + x.amount, 0),
      };
    });
  }, [scopePayments]);

  const upcoming = scopePayments.filter((p) => p.status !== "paid").sort((a, b) => a.due_date.localeCompare(b.due_date)).slice(0, 5);
  const recentComplaints = [...scopeComplaints].sort((a, b) => b.created_at.localeCompare(a.created_at)).slice(0, 4);

  const pct = stats.expectedAmount ? Math.round((stats.paidAmount / stats.expectedAmount) * 100) : 0;
  const occ = stats.totalRooms ? Math.round((stats.occupiedRooms / stats.totalRooms) * 100) : 0;
  const owner = state.owners.find((o) => o.user_id === actor.owner_id);
  const curProp = !isAll ? scopeProps[0] : null;

  return (
    <div className="animate-rise">
      <PageHeader
        eyebrow={`${isAll ? `Semua Cabang (${ownerProps.length})` : curProp?.name || "Cabang"} · ${periodLabel(curPeriod)}`}
        title={`${greeting()}, ${owner?.full_name.split(" ")[0] || "Pemilik"}`}
        description={
          isAll
            ? "Ringkasan agregat lintas seluruh cabang. Setiap angka sama persis dengan jumlah dari tiap cabang."
            : `Menampilkan data khusus cabang ${curProp?.name || ""} (${curProp?.city || ""}).`
        }
        actions={
          <>
            <Button variant="outline" onClick={() => navigate("branches")}>
              <Building2 className="size-4" /> Kelola Cabang
            </Button>
            <Button variant="brand" onClick={() => navigate("rooms", { openNew: true })}>
              <Plus className="size-4" /> Tambah kamar
            </Button>
          </>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg bg-[#0B1526] p-5 text-white sm:col-span-2">
          <div className="flex items-center justify-between text-[12.5px] text-slate-300">
            <span>{isAll ? "Total pendapatan bulan ini (semua cabang)" : "Pendapatan bulan ini"}</span>
            <Wallet className="size-4 text-orange-300" />
          </div>
          <p className="mt-2 text-[30px] leading-none font-bold tracking-tight tabular">{rupiah(stats.paidAmount)}</p>
          <p className="mt-1.5 text-[12px] text-slate-400">
            {stats.paidCount} lunas dari target {rupiah(stats.expectedAmount)}
          </p>
          <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
            <div className="h-full rounded-full bg-[#E8602E]" style={{ width: `${pct}%` }} />
          </div>
          <p className="mt-1.5 text-right text-[11px] text-slate-400 tabular">{pct}% terkumpul</p>
        </div>

        <StatCard label="Tunggakan / belum lunas" value={rupiahShort(stats.unpaidAmount)} icon={CalendarClock} tone="text-rose-500" hint={`${stats.unpaidCount} tagihan · ${stats.overdueCount} terlambat`} />
        <StatCard label="Keluhan aktif" value={stats.openComplaints} icon={MessageSquareWarning} tone="text-amber-500" hint="Dibuka + diproses" />
        <StatCard label="Total kamar" value={stats.totalRooms} icon={BedDouble} hint={`${stats.maintenanceRooms} perbaikan`} />
        <StatCard label="Kamar tersedia" value={stats.availableRooms} icon={DoorOpen} tone="text-emerald-600" hint="Siap ditempati" />
        <StatCard label="Okupansi" value={`${occ}%`} icon={Wrench} hint={`${stats.occupiedRooms} terisi dari ${stats.totalRooms}`} />
        <StatCard label="Penghuni aktif" value={stats.totalTenants} icon={Users} hint={isAll ? `Lintas ${ownerProps.length} cabang` : curProp?.city} />
      </div>

      {isAll && (
        <Panel
          className="mt-4"
          title={`Perbandingan Antar Cabang (${branchComparison.length} properti)`}
          action={
            <button onClick={() => navigate("branches")} className="text-[12px] font-semibold text-[#E8602E] hover:underline cursor-pointer">
              + Tambah cabang
            </button>
          }
          bodyClassName="p-0"
        >
          <div className="grid gap-4 p-5 lg:grid-cols-[1.2fr_1fr] lg:items-center border-b border-[#E3E5E8]">
            <div className="overflow-x-auto rounded-lg border border-[#E3E5E8]">
              <table className="w-full text-left text-[12.5px]">
                <thead className="border-b border-[#E3E5E8] bg-slate-50 text-[11px] font-semibold text-[#5F6878] uppercase">
                  <tr>
                    <th className="px-3.5 py-2.5">Cabang</th>
                    <th className="px-3.5 py-2.5">Okupansi</th>
                    <th className="px-3.5 py-2.5 text-right">Pendapatan</th>
                    <th className="px-3.5 py-2.5 text-right">Tunggakan</th>
                    <th className="px-3.5 py-2.5 text-center">Keluhan</th>
                    <th className="px-3.5 py-2.5 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E3E5E8]">
                  {branchComparison.map((b) => (
                    <tr key={b.id} className="hover:bg-slate-50">
                      <td className="px-3.5 py-2.5">
                        <p className="font-semibold text-[#0F1E36] flex items-center gap-1.5">
                          {b.name}
                          {b.is_archived && <Pill tone="gray">Arsip</Pill>}
                        </p>
                        <p className="text-[11px] text-[#5F6878]">{b.city}</p>
                      </td>
                      <td className="px-3.5 py-2.5 tabular">
                        <div className="font-semibold text-[#0F1E36]">{b.occupiedRooms}/{b.totalRooms} ({b.occupancyPct}%)</div>
                        <div className="mt-1 h-1.5 w-20 overflow-hidden rounded-full bg-slate-100">
                          <div className="h-full bg-[#0F1E36]" style={{ width: `${b.occupancyPct}%` }} />
                        </div>
                      </td>
                      <td className="px-3.5 py-2.5 text-right font-semibold text-emerald-700 tabular">{rupiah(b.paidThisMonth)}</td>
                      <td className="px-3.5 py-2.5 text-right font-medium text-rose-600 tabular">{rupiah(b.unpaidAmount)}</td>
                      <td className="px-3.5 py-2.5 text-center font-bold text-[#0F1E36] tabular">{b.activeComplaints}</td>
                      <td className="px-3.5 py-2.5 text-right">
                        <Button size="sm" variant="outline" onClick={() => setActiveBranchId(b.id)}>Buka</Button>
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-[#F7F7F4] font-bold text-[#0F1E36]">
                    <td className="px-3.5 py-2.5">TOTAL (Semua Cabang)</td>
                    <td className="px-3.5 py-2.5 tabular">
                      {branchComparison.reduce((a, b) => a + b.occupiedRooms, 0)}/{branchComparison.reduce((a, b) => a + b.totalRooms, 0)} ({occ}%)
                    </td>
                    <td className="px-3.5 py-2.5 text-right text-emerald-800 tabular">
                      {rupiah(branchComparison.reduce((a, b) => a + b.paidThisMonth, 0))}
                    </td>
                    <td className="px-3.5 py-2.5 text-right text-rose-700 tabular">
                      {rupiah(branchComparison.reduce((a, b) => a + b.unpaidAmount, 0))}
                    </td>
                    <td className="px-3.5 py-2.5 text-center tabular">
                      {branchComparison.reduce((a, b) => a + b.activeComplaints, 0)}
                    </td>
                    <td className="px-3.5 py-2.5 text-right text-[11px] font-medium text-emerald-700">✓ Cocok</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="h-[220px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={branchComparison} barGap={6}>
                  <CartesianGrid vertical={false} stroke="#EEF0F3" />
                  <XAxis dataKey="shortName" tickLine={false} axisLine={false} fontSize={11} />
                  <YAxis tickLine={false} axisLine={false} fontSize={11} width={54} tickFormatter={(v) => rupiahShort(v).replace("Rp ", "")} />
                  <Tooltip formatter={(value, name) => [rupiah(value), name === "paidThisMonth" ? "Pendapatan" : "Tunggakan"]} />
                  <Legend formatter={(v) => (v === "paidThisMonth" ? "Pendapatan bulan ini" : "Tunggakan")} wrapperStyle={{ fontSize: 11.5 }} />
                  <Bar dataKey="paidThisMonth" fill="#0F1E36" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="unpaidAmount" fill="#E8602E" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </Panel>
      )}

      <div className="mt-4 grid gap-4 lg:grid-cols-[1.25fr_1fr]">
        <Panel title="Ringkasan pembayaran 6 bulan" action={<span className="text-[12px] text-[#5F6878]">Ditagih vs terkumpul</span>}>
          <div className="h-[220px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData} barGap={4}>
                <CartesianGrid vertical={false} stroke="#EEF0F3" />
                <XAxis dataKey="label" tickLine={false} axisLine={false} fontSize={11} />
                <YAxis tickLine={false} axisLine={false} fontSize={11} width={56} tickFormatter={(v) => rupiahShort(v).replace("Rp ", "")} />
                <Tooltip formatter={(value, name) => [rupiah(value), name === "billed" ? "Ditagih" : "Terkumpul"]} />
                <Bar dataKey="billed" fill="#CBD5E1" radius={[3, 3, 0, 0]} />
                <Bar dataKey="collected" fill="#0F1E36" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <Panel title={`Peta kamar (${scopeRooms.length})`} action={<button onClick={() => navigate("rooms")} className="text-[12px] font-semibold text-[#E8602E] hover:underline cursor-pointer">Kelola</button>}>
          <div className="grid max-h-[220px] grid-cols-4 gap-1.5 overflow-y-auto sm:grid-cols-5">
            {scopeRooms.slice(0, 30).map((r) => {
              const occupant = state.tenants.find((t) => t.status === "active" && t.room_id === r.id);
              const bShort = getPropertyName(state, r.property_id).split(" ").pop();
              return (
                <button
                  key={r.id}
                  onClick={() => navigate("rooms")}
                  className={cn(
                    "rounded-md px-2 py-1.5 text-left text-[11px] cursor-pointer",
                    r.status === "occupied" ? "bg-[#0F1E36] text-white" : r.status === "available" ? "bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200" : "bg-amber-50 text-amber-800 ring-1 ring-amber-200"
                  )}
                >
                  <p className="font-bold">{r.number}</p>
                  <p className="truncate text-[9.5px] opacity-80">{isAll ? bShort : occupant ? occupant.full_name.split(" ")[0] : ROOM_STATUS[r.status]}</p>
                </button>
              );
            })}
          </div>
          {scopeRooms.length > 30 && <p className="mt-2 text-[11.5px] text-[#5F6878]">+{scopeRooms.length - 30} kamar lainnya di menu Kamar.</p>}
        </Panel>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Panel title="Jatuh tempo terdekat" bodyClassName="p-0" action={<button onClick={() => navigate("payments", { status: "overdue" })} className="text-[12px] font-semibold text-[#E8602E] hover:underline cursor-pointer">Semua</button>}>
          {upcoming.length === 0 ? (
            <EmptyState title="Semua tagihan lunas" />
          ) : (
            upcoming.map((p) => {
              const diff = daysBetween(today, p.due_date);
              return (
                <div key={p.id} className="flex items-center justify-between gap-3 border-b border-[#E3E5E8] px-5 py-3 last:border-0">
                  <div className="min-w-0">
                    <p className="truncate text-[13.5px] font-semibold text-[#0F1E36]">{p.tenant_name}</p>
                    <p className="text-[11.5px] text-[#5F6878]">
                      {isAll ? `${getPropertyName(state, p.property_id).replace(/^Kos Graha Asri\s*/i, "")} · ` : ""}Kamar {p.room_number} · {fmtDate(p.due_date)}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-[13px] font-semibold tabular text-[#0F1E36]">{rupiah(p.amount)}</p>
                    <p className={cn("text-[11px] font-medium", diff < 0 ? "text-rose-600" : "text-[#5F6878]")}>
                      {diff < 0 ? `Terlambat ${-diff} hr` : `${diff} hr lagi`}
                    </p>
                  </div>
                </div>
              );
            })
          )}
        </Panel>

        <Panel title="Keluhan terbaru" bodyClassName="p-0" action={<button onClick={() => navigate("complaints")} className="text-[12px] font-semibold text-[#E8602E] hover:underline cursor-pointer">Semua</button>}>
          {recentComplaints.length === 0 ? (
            <EmptyState title="Tidak ada keluhan" />
          ) : (
            recentComplaints.map((c) => (
              <button key={c.id} onClick={() => navigate("complaints", { complaintId: c.id })} className="flex w-full items-center justify-between gap-3 border-b border-[#E3E5E8] px-5 py-3 text-left last:border-0 hover:bg-slate-50 cursor-pointer">
                <div className="min-w-0">
                  <p className="truncate text-[13.5px] font-semibold text-[#0F1E36]">{c.title}</p>
                  <p className="text-[11.5px] text-[#5F6878]">
                    {isAll ? `${getPropertyName(state, c.property_id).replace(/^Kos Graha Asri\s*/i, "")} · ` : ""}Kamar {c.room_number}
                  </p>
                </div>
                <StatusBadge kind="complaint" value={c.status} />
              </button>
            ))
          )}
        </Panel>
      </div>
    </div>
  );
}

function OwnerBranches({ state, actor, exec, activeBranchId, setActiveBranchId, navigate, onToast }) {
  const ownerProps = state.properties.filter((p) => p.owner_id === actor.owner_id);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: "", address: "", city: "Surabaya", phone: "", description: "" });

  const openNew = () => {
    setEditing(null);
    setForm({ name: "", address: "", city: "Surabaya", phone: "", description: "" });
    setFormOpen(true);
  };

  const openEdit = (p) => {
    setEditing(p);
    setForm({ name: p.name, address: p.address, city: p.city, phone: p.phone, description: p.description });
    setFormOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    const res = editing
      ? exec((s) => domainService.updateProperty(s, actor, editing.id, form))
      : exec((s) => domainService.createProperty(s, actor, form));
    if (!res.ok) {
      onToast(res.message, "error");
      return;
    }
    onToast(editing ? `Cabang "${form.name}" diperbarui` : `Cabang "${form.name}" berhasil ditambahkan`, "success");
    setFormOpen(false);
  };

  return (
    <div className="animate-rise">
      <PageHeader
        eyebrow="Multi-Cabang"
        title="Cabang & Properti"
        description="Jumlah cabang tidak dibatasi. Kuota paket dihitung dari total kamar di seluruh cabang milik akun Anda."
        actions={<Button variant="brand" onClick={openNew}><Plus className="size-4" /> Tambah cabang</Button>}
      />

      <div className="mb-4 rounded-md border border-sky-200 bg-sky-50 px-4 py-2.5 text-[12.5px] text-sky-900">
        <b>Aturan arsip:</b> Cabang yang diarsipkan menjadi mode <b>baca-saja</b> dan seluruh riwayatnya tetap utuh. Kamar pada cabang arsip tetap dihitung ke dalam kuota akun agar konsisten.
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {ownerProps.map((prop) => {
          const rCount = state.rooms.filter((r) => r.property_id === prop.id).length;
          const occCount = state.rooms.filter((r) => r.property_id === prop.id && r.status === "occupied").length;
          const isSelected = activeBranchId === prop.id;
          return (
            <article key={prop.id} className={cn("rounded-xl border bg-white p-5 transition-all", isSelected ? "border-[#E8602E] ring-1 ring-[#E8602E]" : prop.is_archived ? "border-dashed border-slate-300 opacity-85" : "border-[#E3E5E8]")}>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="mb-1.5 flex flex-wrap gap-1.5">
                    {prop.is_archived ? <Pill tone="gray">Diarsipkan (baca-saja)</Pill> : <Pill tone="green">Aktif</Pill>}
                    {isSelected && <Pill tone="orange">Sedang dipilih</Pill>}
                    <DemoBadge show={prop.demo} />
                  </div>
                  <h3 className="text-[16.5px] font-bold text-[#0F1E36]">{prop.name}</h3>
                  <p className="mt-0.5 flex items-center gap-1 text-[12.5px] text-[#5F6878]">
                    <MapPin className="size-3.5 text-[#E8602E]" /> {prop.address}, {prop.city}
                  </p>
                </div>
                <Button size="icon" variant="outline" onClick={() => openEdit(prop)} title="Ubah cabang"><Pencil className="size-3.5" /></Button>
              </div>
              {prop.description && <p className="mt-3 text-[13px] text-slate-600 line-clamp-2">{prop.description}</p>}
              <div className="mt-4 grid grid-cols-3 gap-2 rounded-lg bg-[#F7F7F4] p-3 text-center text-[12px]">
                <div><p className="text-[#5F6878]">Kamar</p><p className="font-bold text-[#0F1E36] tabular">{rCount}</p></div>
                <div><p className="text-[#5F6878]">Terisi</p><p className="font-bold text-[#0F1E36] tabular">{occCount}</p></div>
                <div><p className="text-[#5F6878]">Kontak</p><p className="truncate font-semibold text-[#0F1E36]">{prop.phone || "—"}</p></div>
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#E3E5E8] pt-3">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    const res = exec((s) => domainService.setPropertyArchived(s, actor, prop.id, !prop.is_archived));
                    if (!res.ok) onToast(res.message, "error");
                    else onToast(prop.is_archived ? `Cabang "${prop.name}" dipulihkan` : `Cabang "${prop.name}" diarsipkan`, "success");
                  }}
                >
                  <Archive className="size-3.5" /> {prop.is_archived ? "Pulihkan cabang" : "Arsipkan"}
                </Button>
                <Button
                  size="sm"
                  variant="default"
                  onClick={() => { setActiveBranchId(prop.id); navigate("overview"); }}
                >
                  Lihat di Dasbor <ArrowRight className="size-3.5" />
                </Button>
              </div>
            </article>
          );
        })}
      </div>

      <Modal open={formOpen} onClose={() => setFormOpen(false)} title={editing ? "Ubah Cabang" : "Tambah Cabang Baru"}>
        <form onSubmit={handleSave} className="grid gap-4 sm:grid-cols-2">
          <Field label="Nama cabang kos" className="sm:col-span-2">
            <Input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="mis. Kos Graha Asri Rungkut" />
          </Field>
          <Field label="Alamat lengkap" className="sm:col-span-2">
            <Input required value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} placeholder="Jl. Rungkut Madya No. 15" />
          </Field>
          <Field label="Kota">
            <Input required value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
          </Field>
          <Field label="Telepon / WhatsApp pengelola">
            <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </Field>
          <Field label="Deskripsi cabang" className="sm:col-span-2">
            <Textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </Field>
          <div className="sm:col-span-2 flex justify-end gap-2 border-t border-[#E3E5E8] pt-4">
            <Button variant="outline" onClick={() => setFormOpen(false)}>Batal</Button>
            <Button type="submit" variant="brand">Simpan Cabang</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

function OwnerRooms({ state, actor, exec, activeBranchId, navigate, navParams, onToast, onOpenCustom }) {
  const [q, setQ] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [view, setView] = useState("cards");
  const [formOpen, setFormOpen] = useState(!!navParams?.openNew);
  const [formError, setFormError] = useState("");
  const [formErrorMeta, setFormErrorMeta] = useState(null);
  const [editing, setEditing] = useState(null);
  const [assignRoom, setAssignRoom] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const isAll = activeBranchId === "all";
  const ownerProps = state.properties.filter((p) => p.owner_id === actor.owner_id);
  const activeProps = ownerProps.filter((p) => !p.is_archived);
  const quota = getOwnerRoomQuota(state, actor.owner_id);
  const nextPlan = state.plans.filter((p) => p.room_limit > quota.limit).sort((a, b) => a.room_limit - b.room_limit)[0];

  const [form, setForm] = useState({
    property_id: !isAll ? activeBranchId : activeProps[0]?.id || "",
    number: "",
    type: "Standar",
    floor: 1,
    rent: 1300000,
    facilities: ["AC", "Kasur", "Wi-Fi"],
    description: "",
    status: "available",
    photo_url: ROOM_PHOTOS.standard,
  });

  const [assignTid, setAssignTid] = useState("");
  const [assignDate, setAssignDate] = useState(todayIso());

  const enrichedRooms = useMemo(() => {
    return state.rooms
      .filter((r) => r.owner_id === actor.owner_id && (isAll || r.property_id === activeBranchId))
      .map((r) => {
        const t = state.tenants.find((x) => x.status === "active" && x.room_id === r.id);
        return { ...r, tenant_name: t?.full_name || null, tenant_id: t?.id || null, branch_name: getPropertyName(state, r.property_id) };
      })
      .filter((r) => {
        if (statusFilter && r.status !== statusFilter) return false;
        if (q.trim()) {
          const s = q.toLowerCase();
          return r.number.toLowerCase().includes(s) || r.type.toLowerCase().includes(s) || r.branch_name.toLowerCase().includes(s) || (r.tenant_name || "").toLowerCase().includes(s);
        }
        return true;
      });
  }, [state, actor.owner_id, activeBranchId, isAll, q, statusFilter]);

  const freeTenants = assignRoom
    ? state.tenants.filter((t) => t.owner_id === actor.owner_id && t.status !== "active")
    : [];

  const openAdd = () => {
    setFormError("");
    setFormErrorMeta(null);
    if (quota.status === "expired") {
      onToast("Langganan berakhir. Perpanjang paket terlebih dahulu untuk menambah kamar baru.", "error");
      return;
    }
    if (quota.atLimit) {
      if (quota.isPremiumMax) {
        onToast("Batas 50 kamar paket Premium tercapai! Membuka formulir Paket Custom.", "info");
        onOpenCustom({ estimated_rooms: 60, branch_count: Math.max(1, activeProps.length) });
      } else {
        onToast(`Batas ${quota.limit} kamar pada paket ${quota.planName} telah tercapai (${quota.used}/${quota.limit}).`, "error");
      }
      return;
    }
    const defaultProp = !isAll && activeProps.some((p) => p.id === activeBranchId) ? activeBranchId : activeProps[0]?.id || "";
    setEditing(null);
    setForm({ property_id: defaultProp, number: "", type: "Standar", floor: 1, rent: 1300000, facilities: ["AC", "Kasur", "Wi-Fi"], description: "", status: "available", photo_url: ROOM_PHOTOS.standard });
    setFormOpen(true);
  };

  const openEdit = (r) => {
    setFormError("");
    setFormErrorMeta(null);
    setEditing(r);
    setForm({ property_id: r.property_id, number: r.number, type: r.type, floor: r.floor, rent: r.rent, facilities: [...r.facilities], description: r.description, status: r.status === "maintenance" ? "maintenance" : "available", photo_url: r.photo_url || ROOM_PHOTOS.standard });
    setFormOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    setFormError("");
    setFormErrorMeta(null);
    const res = exec((s) => domainService.saveRoom(s, actor, editing?.id || null, form));
    if (!res.ok) {
      setFormError(res.message);
      setFormErrorMeta(res.meta || null);
      if (res.meta?.canRequestCustom) {
        onToast(res.message, "error");
      }
      return;
    }
    setFormOpen(false);
    onToast(editing ? `Kamar ${form.number} diperbarui` : `Kamar ${form.number} berhasil ditambahkan`, "success");
  };

  const toggleFacility = (fac) => {
    setForm((f) => ({ ...f, facilities: f.facilities.includes(fac) ? f.facilities.filter((x) => x !== fac) : [...f.facilities, fac] }));
  };

  return (
    <div className="animate-rise">
      <PageHeader
        eyebrow={isAll ? "Semua Cabang" : getPropertyName(state, activeBranchId)}
        title="Kamar"
        description="Nomor kamar wajib unik di dalam satu cabang, namun dua cabang berbeda boleh memakai nomor yang sama (mis. 101)."
        actions={
          <div className="flex flex-wrap gap-2">
            {!quota.isCustom && quota.used < 50 && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  const res = exec((s) => domainService.demoFillToFiftyRooms(s, actor));
                  if (res.ok) onToast(`Simulasi: akun diset ke Premium dengan 50/50 kamar (+${res.data} kamar demo). Coba tambah kamar ke-51!`, "info");
                }}
                title="Bantu uji batas 50 kamar paket Premium secara cepat"
              >
                <Sparkles className="size-3.5 text-[#E8602E]" /> Uji 50/50 (Premium)
              </Button>
            )}
            <Button variant="brand" onClick={openAdd}>
              <Plus className="size-4" /> Tambah kamar
            </Button>
          </div>
        }
      />

      <div
        className={cn(
          "mb-4 flex flex-col gap-2 rounded-md border px-4 py-3 text-[13px] sm:flex-row sm:items-center sm:justify-between",
          quota.status === "expired"
            ? "border-rose-200 bg-rose-50 text-rose-800"
            : quota.atLimit
              ? "border-orange-200 bg-[#FFF3ED] text-[#D24F1F]"
              : "border-[#E3E5E8] bg-white text-[#5F6878]"
        )}
      >
        <span>
          {quota.status === "expired"
            ? "Langganan kedaluwarsa: seluruh data tetap bisa dibaca, tetapi tidak dapat menambah kamar baru."
            : quota.atLimit
              ? quota.isPremiumMax
                ? `Batas 50/50 kamar pada paket Premium tercapai (total seluruh cabang). Untuk lebih dari 50 kamar, ajukan Paket Custom.`
                : `Kuota paket ${quota.planName} penuh: ${quota.used} / ${quota.limit} kamar di seluruh cabang.`
              : `Penggunaan kuota akun: ${quota.used} dari ${quota.limit} kamar (total lintas ${ownerProps.length} cabang) · Paket ${quota.planName}.`}{" "}
          {quota.archivedBranchCount > 0 && <span className="text-[11.5px] opacity-80">(termasuk kamar cabang arsip)</span>}
        </span>
        <div className="flex shrink-0 gap-2">
          {quota.status === "expired" && (
            <Button size="sm" variant="destructive" onClick={() => navigate("subscription")}>Perpanjang</Button>
          )}
          {quota.atLimit && quota.isPremiumMax && (
            <Button size="sm" variant="brand" onClick={() => onOpenCustom({ estimated_rooms: 65, branch_count: activeProps.length })}>
              Ajukan Paket Custom
            </Button>
          )}
          {quota.atLimit && !quota.isPremiumMax && nextPlan && (
            <Button size="sm" variant="default" onClick={() => navigate("subscription", { upgradePlanId: nextPlan.id })}>
              Upgrade ke {nextPlan.name}
            </Button>
          )}
        </div>
      </div>

      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-2.5 left-2.5 size-4 text-slate-400" />
          <Input className="pl-8" placeholder="Cari nomor, tipe, cabang, atau penghuni…" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <NativeSelect className="sm:w-44" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="">Semua status</option>
          <option value="available">Tersedia</option>
          <option value="occupied">Terisi</option>
          <option value="maintenance">Perbaikan</option>
        </NativeSelect>
        <div className="flex rounded-md border border-[#E3E5E8] bg-white p-0.5 self-start sm:self-auto">
          {[["cards", LayoutGrid, "Kartu"], ["table", Rows3, "Tabel"]].map(([v, Icon, lbl]) => (
            <button key={v} onClick={() => setView(v)} className={cn("flex items-center gap-1.5 rounded px-3 py-1.5 text-[12.5px] font-medium cursor-pointer", view === v ? "bg-[#0F1E36] text-white" : "text-slate-600")}>
              <Icon className="size-3.5" /> {lbl}
            </button>
          ))}
        </div>
      </div>

      {enrichedRooms.length === 0 ? (
        <Panel><EmptyState icon={BedDouble} title="Tidak ada kamar yang cocok" /></Panel>
      ) : view === "cards" ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {enrichedRooms.map((r) => (
            <article key={r.id} className="overflow-hidden rounded-lg border border-[#E3E5E8] bg-white">
              <div className="relative h-32 bg-slate-100">
                {r.photo_url && <img src={r.photo_url} alt={`Kamar ${r.number}`} className="size-full object-cover" loading="lazy" />}
                <div className="absolute top-2.5 left-2.5 flex gap-1.5">
                  <StatusBadge kind="room" value={r.status} />
                </div>
                <div className="absolute top-2.5 right-2.5"><DemoBadge show={r.demo} /></div>
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="text-[15.5px] font-bold text-[#0F1E36]">Kamar {r.number}</h3>
                    <p className="truncate text-[12px] text-[#5F6878]">
                      {r.type} · Lt {r.floor} {isAll ? `· ${r.branch_name.replace(/^Kos Graha Asri\s*/i, "")}` : ""}
                    </p>
                  </div>
                  <div className="flex gap-1 shrink-0">
                    <Button size="icon" variant="ghost" onClick={() => openEdit(r)} title="Ubah"><Pencil className="size-3.5" /></Button>
                    <Button size="icon" variant="ghost" disabled={r.status === "occupied"} onClick={() => setDeleteTarget(r)} title="Hapus"><Trash2 className="size-3.5 text-rose-600" /></Button>
                  </div>
                </div>
                <p className="mt-2 text-[16.5px] font-bold text-[#0F1E36] tabular">{rupiah(r.rent)}<span className="text-[12px] font-normal text-[#5F6878]"> /bln</span></p>
                <div className="mt-2 flex flex-wrap gap-1">
                  {r.facilities.slice(0, 3).map((x) => <span key={x} className="rounded bg-slate-100 px-1.5 py-0.5 text-[11px] text-slate-600">{x}</span>)}
                </div>
                <div className="mt-3 border-t border-[#E3E5E8] pt-2.5 text-[12.5px]">
                  {r.tenant_name ? (
                    <span className="text-slate-600">Penghuni: <b className="text-[#0F1E36]">{r.tenant_name}</b></span>
                  ) : r.status === "available" ? (
                    <button onClick={() => { setAssignRoom(r); setAssignTid(""); setAssignDate(todayIso()); }} className="font-semibold text-[#E8602E] hover:underline cursor-pointer">+ Tempatkan penghuni</button>
                  ) : (
                    <span className="font-medium text-amber-700">Dalam perbaikan</span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <Panel bodyClassName="p-0 overflow-x-auto">
          <table className="w-full text-left text-[13px]">
            <thead className="border-b border-[#E3E5E8] bg-slate-50 text-[11.5px] font-semibold text-[#5F6878] uppercase">
              <tr>
                <th className="px-4 py-3">Kamar</th>
                {isAll && <th className="px-4 py-3">Cabang</th>}
                <th className="px-4 py-3">Tipe</th>
                <th className="px-4 py-3">Sewa / bulan</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Penghuni</th>
                <th className="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E3E5E8]">
              {enrichedRooms.map((r) => (
                <tr key={r.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-semibold text-[#0F1E36]">{r.number}</td>
                  {isAll && <td className="px-4 py-3 text-[#5F6878]">{r.branch_name}</td>}
                  <td className="px-4 py-3 text-[#5F6878]">{r.type} · Lt {r.floor}</td>
                  <td className="px-4 py-3 font-medium tabular">{rupiah(r.rent)}</td>
                  <td className="px-4 py-3"><StatusBadge kind="room" value={r.status} /></td>
                  <td className="px-4 py-3">{r.tenant_name || "—"}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex gap-1">
                      <Button size="icon" variant="ghost" onClick={() => openEdit(r)}><Pencil className="size-3.5" /></Button>
                      <Button size="icon" variant="ghost" disabled={r.status === "occupied"} onClick={() => setDeleteTarget(r)}><Trash2 className="size-3.5 text-rose-600" /></Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>
      )}

      <Modal open={formOpen} onClose={() => setFormOpen(false)} title={editing ? `Ubah Kamar ${editing.number}` : "Tambah Kamar Baru"} maxWidth="max-w-xl">
        <form onSubmit={handleSave} className="grid gap-4 sm:grid-cols-2">
          {formError && (
            <div className="sm:col-span-2 rounded-md border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-[12.5px] font-medium text-rose-700 space-y-2">
              <p>{formError}</p>
              {formErrorMeta?.canRequestCustom && (
                <Button size="sm" variant="brand" onClick={() => { setFormOpen(false); onOpenCustom({ estimated_rooms: 65, branch_count: activeProps.length }); }}>
                  Ajukan Paket Custom (&gt;50 Kamar)
                </Button>
              )}
            </div>
          )}
          <Field label="Cabang" className="sm:col-span-2">
            <NativeSelect
              disabled={!!editing}
              value={form.property_id}
              onChange={(e) => setForm({ ...form, property_id: e.target.value })}
            >
              {activeProps.map((p) => (
                <option key={p.id} value={p.id}>{p.name} ({p.city})</option>
              ))}
            </NativeSelect>
          </Field>
          <Field label="Nomor kamar" hint="Unik per cabang (boleh sama di cabang berbeda)">
            <Input required value={form.number} onChange={(e) => setForm({ ...form, number: e.target.value })} placeholder="mis. 101" />
          </Field>
          <Field label="Tipe kamar">
            <NativeSelect value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
              <option value="Standar">Standar</option>
              <option value="Deluxe">Deluxe</option>
              <option value="Eksekutif">Eksekutif</option>
            </NativeSelect>
          </Field>
          <Field label="Sewa per bulan (Rp)">
            <Input type="number" min={100000} step={50000} required value={form.rent} onChange={(e) => setForm({ ...form, rent: Number(e.target.value) })} />
          </Field>
          <Field label="Lantai">
            <Input type="number" min={0} max={50} value={form.floor} onChange={(e) => setForm({ ...form, floor: Number(e.target.value) })} />
          </Field>
          {editing?.status !== "occupied" && (
            <Field label="Ketersediaan" className="sm:col-span-2">
              <NativeSelect value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                <option value="available">Tersedia</option>
                <option value="maintenance">Dalam perbaikan</option>
              </NativeSelect>
            </Field>
          )}
          <Field label="Fasilitas" className="sm:col-span-2">
            <div className="flex flex-wrap gap-1.5">
              {FACILITIES.map((fac) => (
                <button type="button" key={fac} onClick={() => toggleFacility(fac)} className={cn("rounded-md border px-2.5 py-1 text-[12px] font-medium cursor-pointer", form.facilities.includes(fac) ? "border-[#0F1E36] bg-[#0F1E36] text-white" : "border-[#E3E5E8] bg-white text-slate-600")}>
                  {fac}
                </button>
              ))}
            </div>
          </Field>
          <div className="sm:col-span-2 flex justify-end gap-2 border-t border-[#E3E5E8] pt-4">
            <Button variant="outline" onClick={() => setFormOpen(false)}>Batal</Button>
            <Button type="submit" variant="brand">Simpan Kamar</Button>
          </div>
        </form>
      </Modal>

      <Modal open={!!assignRoom} onClose={() => setAssignRoom(null)} title={`Tempatkan Penghuni · Kamar ${assignRoom?.number}`}>
        {freeTenants.length === 0 ? (
          <EmptyState title="Tidak ada penghuni tanpa kamar" description="Tambahkan penghuni baru di menu Penghuni." />
        ) : (
          <div className="space-y-4">
            <Field label="Pilih penghuni">
              <NativeSelect value={assignTid} onChange={(e) => setAssignTid(e.target.value)}>
                <option value="">Pilih penghuni…</option>
                {freeTenants.map((t) => <option key={t.id} value={t.id}>{t.full_name} — {t.email}</option>)}
              </NativeSelect>
            </Field>
            <Field label="Tanggal masuk"><Input type="date" value={assignDate} onChange={(e) => setAssignDate(e.target.value)} /></Field>
            <div className="flex justify-end gap-2 border-t border-[#E3E5E8] pt-4">
              <Button variant="outline" onClick={() => setAssignRoom(null)}>Batal</Button>
              <Button variant="brand" disabled={!assignTid} onClick={() => {
                const res = exec((s) => domainService.moveInTenant(s, actor, assignTid, assignRoom.id, assignDate));
                if (!res.ok) onToast(res.message, "error");
                else { onToast(`Penghuni ditempatkan di Kamar ${assignRoom.number}`, "success"); setAssignRoom(null); }
              }}>Tempatkan</Button>
            </div>
          </div>
        )}
      </Modal>

      <Modal open={!!deleteTarget} onClose={() => setDeleteTarget(null)} title={`Hapus Kamar ${deleteTarget?.number}?`} maxWidth="max-w-md">
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={() => setDeleteTarget(null)}>Batal</Button>
          <Button variant="destructive" onClick={() => {
            const res = exec((s) => domainService.deleteRoom(s, actor, deleteTarget.id));
            if (!res.ok) onToast(res.message, "error");
            else { onToast(`Kamar ${deleteTarget.number} dihapus`, "success"); setDeleteTarget(null); }
          }}>Hapus</Button>
        </div>
      </Modal>
    </div>
  );
}

function OwnerTenants({ state, actor, exec, activeBranchId, onToast }) {
  const isAll = activeBranchId === "all";
  const activeProps = state.properties.filter((p) => p.owner_id === actor.owner_id && !p.is_archived);
  const [q, setQ] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const [addOpen, setAddOpen] = useState(false);

  const [newForm, setNewForm] = useState({
    property_id: !isAll ? activeBranchId : activeProps[0]?.id || "",
    full_name: "",
    email: "",
    phone: "",
    room_id: "",
    move_in_date: todayIso(),
    monthly_rent: "",
    due_day: 5,
  });

  const availRoomsForForm = state.rooms.filter((r) => r.property_id === newForm.property_id && r.status === "available");

  const filtered = state.tenants.filter((t) => {
    if (t.owner_id !== actor.owner_id) return false;
    if (!isAll && t.property_id !== activeBranchId) return false;
    if (statusFilter && t.status !== statusFilter) return false;
    if (q.trim()) {
      const s = q.toLowerCase();
      return t.full_name.toLowerCase().includes(s) || t.email.toLowerCase().includes(s) || (t.room_number || "").toLowerCase().includes(s);
    }
    return true;
  });

  const selected = state.tenants.find((t) => t.id === selectedId && t.owner_id === actor.owner_id) || null;

  if (selected) {
    const tPays = state.payments.filter((p) => p.tenant_id === selected.id).sort((a, b) => b.period.localeCompare(a.period));
    return (
      <div className="animate-rise">
        <button onClick={() => setSelectedId(null)} className="mb-4 inline-flex items-center gap-1 text-[13px] text-[#5F6878] hover:text-[#0F1E36] cursor-pointer">
          <ArrowLeft className="size-3.5" /> Semua penghuni
        </button>
        <PageHeader
          eyebrow={getPropertyName(state, selected.property_id)}
          title={selected.full_name}
          actions={
            selected.status === "active" && (
              <Button variant="outline" className="text-rose-700" onClick={() => {
                const res = exec((s) => domainService.moveOutTenant(s, actor, selected.id, todayIso()));
                if (!res.ok) onToast(res.message, "error");
                else onToast("Penghuni dicatat keluar. Kamar kembali tersedia.", "success");
              }}>
                <DoorClosed className="size-4" /> Catat keluar
              </Button>
            )
          }
        />
        <div className="grid gap-4 lg:grid-cols-[320px_1fr]">
          <Panel title="Profil">
            <dl className="divide-y divide-[#E3E5E8]">
              <KV label="Status"><StatusBadge kind="tenant" value={selected.status} /></KV>
              <KV label="Cabang">{getPropertyName(state, selected.property_id)}</KV>
              <KV label="Kamar">{selected.room_number ? `Kamar ${selected.room_number}` : "—"}</KV>
              <KV label="Email">{selected.email}</KV>
              <KV label="WhatsApp">{selected.phone}</KV>
              <KV label="Sewa"><span className="tabular">{rupiah(selected.monthly_rent)}</span></KV>
            </dl>
          </Panel>
          <Panel title={`Riwayat Pembayaran (${tPays.length})`} bodyClassName="p-0 overflow-x-auto">
            <table className="w-full text-left text-[13px]">
              <thead className="border-b border-[#E3E5E8] bg-slate-50 text-[11px] font-semibold text-[#5F6878] uppercase">
                <tr><th className="px-4 py-2.5">Periode</th><th className="px-4 py-2.5">Jumlah</th><th className="px-4 py-2.5">Status</th><th className="px-4 py-2.5">Dibayar</th></tr>
              </thead>
              <tbody className="divide-y divide-[#E3E5E8]">
                {tPays.map((p) => (
                  <tr key={p.id}>
                    <td className="px-4 py-2.5 font-medium">{periodLabel(p.period)}</td>
                    <td className="px-4 py-2.5 tabular">{rupiah(p.amount)}</td>
                    <td className="px-4 py-2.5"><StatusBadge kind="pay" value={p.status} /></td>
                    <td className="px-4 py-2.5 text-[#5F6878]">{fmtDateTime(p.paid_at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Panel>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-rise">
      <PageHeader
        eyebrow={isAll ? "Semua Cabang" : getPropertyName(state, activeBranchId)}
        title="Penghuni"
        description="Daftar penghuni terisolasi per akun pemilik dan tersaring oleh cabang aktif."
        actions={
          <Button variant="brand" onClick={() => {
            const defProp = !isAll && activeProps.some((p) => p.id === activeBranchId) ? activeBranchId : activeProps[0]?.id || "";
            setNewForm({ property_id: defProp, full_name: "", email: "", phone: "", room_id: "", move_in_date: todayIso(), monthly_rent: "", due_day: 5 });
            setAddOpen(true);
          }}>
            <Plus className="size-4" /> Tambah penghuni
          </Button>
        }
      />

      <div className="mb-4 flex flex-col gap-2 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-2.5 left-2.5 size-4 text-slate-400" />
          <Input className="pl-8" placeholder="Cari nama, email, atau nomor kamar…" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <NativeSelect className="sm:w-44" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="">Semua status</option>
          <option value="active">Aktif</option>
          <option value="pending">Belum menempati</option>
          <option value="moved_out">Sudah keluar</option>
        </NativeSelect>
      </div>

      <Panel bodyClassName="p-0 overflow-x-auto">
        <table className="w-full text-left text-[13px]">
          <thead className="border-b border-[#E3E5E8] bg-slate-50 text-[11.5px] font-semibold text-[#5F6878] uppercase">
            <tr>
              <th className="px-4 py-3">Nama</th>
              {isAll && <th className="px-4 py-3">Cabang</th>}
              <th className="px-4 py-3">Kamar</th>
              <th className="px-4 py-3">Sewa · Jatuh tempo</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E3E5E8]">
            {filtered.map((t) => (
              <tr key={t.id} onClick={() => setSelectedId(t.id)} className="cursor-pointer hover:bg-slate-50">
                <td className="px-4 py-3">
                  <p className="font-semibold text-[#0F1E36]">{t.full_name}</p>
                  <p className="text-[11.5px] text-[#5F6878]">{t.email}</p>
                </td>
                {isAll && <td className="px-4 py-3 text-[#5F6878]">{getPropertyName(state, t.property_id)}</td>}
                <td className="px-4 py-3">{t.status === "active" ? `Kamar ${t.room_number}` : "—"}</td>
                <td className="px-4 py-3 tabular">{rupiah(t.monthly_rent)} · tgl {t.due_day}</td>
                <td className="px-4 py-3"><StatusBadge kind="tenant" value={t.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>

      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Tambah Penghuni Baru">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const res = exec((s) => domainService.addTenant(s, actor, newForm));
            if (!res.ok) onToast(res.message, "error");
            else { onToast(`${res.data.full_name} berhasil ditambahkan`, "success"); setAddOpen(false); }
          }}
          className="grid gap-4 sm:grid-cols-2"
        >
          <Field label="Cabang" className="sm:col-span-2">
            <NativeSelect value={newForm.property_id} onChange={(e) => setNewForm({ ...newForm, property_id: e.target.value, room_id: "" })}>
              {activeProps.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
            </NativeSelect>
          </Field>
          <Field label="Nama lengkap" className="sm:col-span-2"><Input required value={newForm.full_name} onChange={(e) => setNewForm({ ...newForm, full_name: e.target.value })} /></Field>
          <Field label="Email"><Input required type="email" value={newForm.email} onChange={(e) => setNewForm({ ...newForm, email: e.target.value })} /></Field>
          <Field label="WhatsApp"><Input required value={newForm.phone} onChange={(e) => setNewForm({ ...newForm, phone: e.target.value })} /></Field>
          <Field label="Kamar tersedia di cabang ini">
            <NativeSelect value={newForm.room_id} onChange={(e) => {
              const room = availRoomsForForm.find((r) => r.id === e.target.value);
              setNewForm({ ...newForm, room_id: e.target.value, monthly_rent: room ? String(room.rent) : newForm.monthly_rent });
            }}>
              <option value="">Belum ditempatkan</option>
              {availRoomsForForm.map((r) => <option key={r.id} value={r.id}>Kamar {r.number} · {rupiah(r.rent)}</option>)}
            </NativeSelect>
          </Field>
          <Field label="Sewa / bulan (Rp)"><Input required type="number" value={newForm.monthly_rent} onChange={(e) => setNewForm({ ...newForm, monthly_rent: e.target.value })} /></Field>
          <div className="sm:col-span-2 flex justify-end gap-2 border-t border-[#E3E5E8] pt-4">
            <Button variant="outline" onClick={() => setAddOpen(false)}>Batal</Button>
            <Button type="submit" variant="brand">Simpan & Undang</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

function OwnerPayments({ state, actor, activeBranchId, navParams }) {
  const isAll = activeBranchId === "all";
  const [statusFilter, setStatusFilter] = useState(navParams?.status || "");
  const [periodFilter, setPeriodFilter] = useState("");
  const [selected, setSelected] = useState(null);

  const ownerPays = state.payments.filter((p) => p.owner_id === actor.owner_id && (isAll || p.property_id === activeBranchId));
  const periods = [...new Set(ownerPays.map((p) => p.period))].sort().reverse();
  const filtered = ownerPays
    .filter((p) => (!statusFilter || p.status === statusFilter) && (!periodFilter || p.period === periodFilter))
    .sort((a, b) => b.period.localeCompare(a.period) || a.due_date.localeCompare(b.due_date));

  return (
    <div className="animate-rise">
      <PageHeader
        eyebrow={isAll ? "Semua Cabang" : getPropertyName(state, activeBranchId)}
        title="Pembayaran"
        description="Status Lunas hanya diperbarui melalui callback payment gateway terverifikasi."
      />
      <div className="mb-4 flex flex-wrap gap-2">
        <NativeSelect className="w-44" value={periodFilter} onChange={(e) => setPeriodFilter(e.target.value)}>
          <option value="">Semua periode</option>
          {periods.map((p) => <option key={p} value={p}>{periodLabel(p)}</option>)}
        </NativeSelect>
        <NativeSelect className="w-44" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="">Semua status</option>
          {Object.entries(PAY_STATUS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </NativeSelect>
      </div>
      <Panel bodyClassName="p-0 overflow-x-auto">
        <table className="w-full text-left text-[13px]">
          <thead className="border-b border-[#E3E5E8] bg-slate-50 text-[11.5px] font-semibold text-[#5F6878] uppercase">
            <tr>
              <th className="px-4 py-3">Penghuni</th>
              {isAll && <th className="px-4 py-3">Cabang</th>}
              <th className="px-4 py-3">Periode</th>
              <th className="px-4 py-3">Jumlah</th>
              <th className="px-4 py-3">Referensi</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E3E5E8]">
            {filtered.map((p) => (
              <tr key={p.id} onClick={() => setSelected(p)} className="cursor-pointer hover:bg-slate-50">
                <td className="px-4 py-3 font-semibold text-[#0F1E36]">{p.tenant_name} <span className="font-normal text-[#5F6878]">· {p.room_number}</span></td>
                {isAll && <td className="px-4 py-3 text-[#5F6878]">{getPropertyName(state, p.property_id).replace(/^Kos Graha Asri\s*/i, "")}</td>}
                <td className="px-4 py-3 text-[#5F6878]">{periodLabel(p.period)}</td>
                <td className="px-4 py-3 font-semibold tabular">{rupiah(p.amount)}</td>
                <td className="px-4 py-3 font-mono text-[11.5px] text-slate-600">{p.reference || "—"}</td>
                <td className="px-4 py-3"><StatusBadge kind="pay" value={p.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
      <Drawer open={!!selected} onClose={() => setSelected(null)} title="Detail Transaksi">
        {selected && (
          <div className="space-y-4">
            <dl className="divide-y divide-[#E3E5E8] rounded-lg border border-[#E3E5E8] px-4">
              <KV label="Cabang">{getPropertyName(state, selected.property_id)}</KV>
              <KV label="Metode">{selected.method ? <span className="inline-flex items-center gap-2"><PaymentBrandLogo method={selected.method} size="sm" /> {METHOD[selected.method]}</span> : "Belum dipilih"}</KV>
              <KV label="Jumlah"><span className="font-bold tabular">{rupiah(selected.amount)}</span></KV>
              <KV label="Status"><StatusBadge kind="pay" value={selected.status} /></KV>
              <KV label="Referensi"><span className="font-mono text-[12px]">{selected.reference || "—"}</span></KV>
              {selected.va_number && <KV label="No. VA"><span className="font-mono text-[12px]">{formatVaDisplay(selected.va_number)}</span></KV>}
            </dl>
            <PaymentEvents events={selected.events} />
          </div>
        )}
      </Drawer>
    </div>
  );
}

function OwnerComplaints({ state, actor, exec, activeBranchId, navParams, onToast }) {
  const isAll = activeBranchId === "all";
  const [selectedId, setSelectedId] = useState(navParams?.complaintId || null);
  const [respForm, setRespForm] = useState({ status: "in_progress", note: "", resolution_note: "" });

  const items = state.complaints.filter((c) => c.owner_id === actor.owner_id && (isAll || c.property_id === activeBranchId));
  const selected = items.find((c) => c.id === selectedId) || null;

  return (
    <div className="animate-rise">
      <PageHeader eyebrow={isAll ? "Semua Cabang" : getPropertyName(state, activeBranchId)} title="Keluhan" description="Keluhan terikat pada cabang & room_id sehingga nomor kamar yang sama di cabang berbeda tidak tertukar." />
      <Panel bodyClassName="p-0">
        {items.length === 0 ? (
          <EmptyState icon={MessageSquareWarning} title="Tidak ada keluhan di cabang ini" />
        ) : (
          items.map((c) => (
            <button key={c.id} onClick={() => { setSelectedId(c.id); setRespForm({ status: c.status === "open" ? "in_progress" : c.status, note: "", resolution_note: "" }); }} className="flex w-full items-center justify-between gap-4 border-b border-[#E3E5E8] px-5 py-3.5 text-left last:border-0 hover:bg-slate-50 cursor-pointer">
              <div className="min-w-0">
                <p className="truncate text-[14px] font-semibold text-[#0F1E36]">{c.title}</p>
                <p className="mt-0.5 text-[12px] text-[#5F6878]">
                  <span className="font-mono">{c.code}</span> · {getPropertyName(state, c.property_id).replace(/^Kos Graha Asri\s*/i, "")} · Kamar {c.room_number} · {c.tenant_name}
                </p>
              </div>
              <StatusBadge kind="complaint" value={c.status} />
            </button>
          ))
        )}
      </Panel>
      <Drawer open={!!selected} onClose={() => setSelectedId(null)} title="Detail Keluhan">
        {selected && (
          <div className="space-y-5">
            <ComplaintBody c={selected} branchName={getPropertyName(state, selected.property_id)} />
            {selected.status !== "resolved" && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const res = exec((s) => domainService.respondComplaint(s, actor, selected.id, respForm.status, respForm.note, respForm.resolution_note || null));
                  if (!res.ok) onToast(res.message, "error");
                  else { onToast("Tanggapan dikirim ke penghuni", "success"); setRespForm({ ...respForm, note: "", resolution_note: "" }); }
                }}
                className="space-y-3 rounded-lg border border-[#E3E5E8] bg-[#F7F7F4] p-4"
              >
                <NativeSelect value={respForm.status} onChange={(e) => setRespForm({ ...respForm, status: e.target.value })}>
                  <option value="in_progress">Diproses</option>
                  <option value="resolved">Selesai</option>
                </NativeSelect>
                <Textarea required rows={3} placeholder="Tulis tanggapan…" value={respForm.note} onChange={(e) => setRespForm({ ...respForm, note: e.target.value })} />
                {respForm.status === "resolved" && <Input placeholder="Catatan penyelesaian singkat" value={respForm.resolution_note} onChange={(e) => setRespForm({ ...respForm, resolution_note: e.target.value })} />}
                <Button type="submit" variant="brand" className="w-full">Kirim Tanggapan</Button>
              </form>
            )}
          </div>
        )}
      </Drawer>
    </div>
  );
}

function OwnerAnnouncements({ state, actor, exec, activeBranchId, onToast }) {
  const today = todayIso();
  const isAll = activeBranchId === "all";
  const ownerProps = state.properties.filter((p) => p.owner_id === actor.owner_id);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ title: "", category: "general", publish_date: today, body: "", status: "published", target_scope: "all", property_ids: [] });

  const items = state.announcements.filter((a) => {
    if (a.owner_id !== actor.owner_id) return false;
    if (isAll) return true;
    return a.target_scope === "all" || a.property_ids.includes(activeBranchId);
  });

  const openNew = () => {
    setEditing(null);
    setForm({
      title: "",
      category: "general",
      publish_date: today,
      body: "",
      status: "published",
      target_scope: isAll ? "all" : "selected",
      property_ids: isAll ? [] : [activeBranchId],
    });
    setFormOpen(true);
  };

  const togglePropId = (pid) => {
    setForm((f) => ({
      ...f,
      property_ids: f.property_ids.includes(pid) ? f.property_ids.filter((x) => x !== pid) : [...f.property_ids, pid],
    }));
  };

  return (
    <div className="animate-rise">
      <PageHeader
        eyebrow={isAll ? "Semua Cabang" : getPropertyName(state, activeBranchId)}
        title="Pengumuman"
        description="Pilih target distribusi: seluruh cabang atau cabang tertentu saja."
        actions={<Button variant="brand" onClick={openNew}><Plus className="size-4" /> Buat pengumuman</Button>}
      />

      <div className="space-y-3">
        {items.map((a) => (
          <article key={a.id} className="rounded-lg border border-[#E3E5E8] bg-white p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0">
                <div className="mb-2 flex flex-wrap gap-1.5">
                  <Pill tone={a.status === "draft" ? "gray" : "green"}>{a.status === "draft" ? "Draf" : "Terbit"}</Pill>
                  <Pill tone="navy">
                    {a.target_scope === "all"
                      ? "Semua Cabang"
                      : a.property_ids.map((id) => getPropertyName(state, id).replace(/^Kos Graha Asri\s*/i, "")).join(", ")}
                  </Pill>
                  <Pill tone="gray">{ANN_CATEGORY[a.category]}</Pill>
                </div>
                <h3 className="text-[15.5px] font-bold text-[#0F1E36]">{a.title}</h3>
                <p className="mt-1 text-[13px] text-slate-600 line-clamp-2">{a.body}</p>
                <p className="mt-2 text-[12px] text-[#5F6878]">Terbit {fmtDate(a.publish_date)} · Dibaca {a.read_by.length} penghuni</p>
              </div>
              <div className="flex shrink-0 gap-1.5">
                <Button size="icon" variant="outline" onClick={() => { setEditing(a); setForm({ ...a }); setFormOpen(true); }}><Pencil className="size-3.5" /></Button>
                <Button size="icon" variant="outline" onClick={() => {
                  const res = exec((s) => domainService.deleteAnnouncement(s, actor, a.id));
                  if (!res.ok) onToast(res.message, "error");
                  else onToast("Pengumuman dihapus", "success");
                }}><Trash2 className="size-3.5 text-rose-600" /></Button>
              </div>
            </div>
          </article>
        ))}
      </div>

      <Modal open={formOpen} onClose={() => setFormOpen(false)} title={editing ? "Ubah Pengumuman" : "Buat Pengumuman"}>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const res = exec((s) => domainService.saveAnnouncement(s, actor, editing?.id || null, form));
            if (!res.ok) { onToast(res.message, "error"); return; }
            onToast("Pengumuman disimpan", "success");
            setFormOpen(false);
          }}
          className="space-y-4"
        >
          <Field label="Judul"><Input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></Field>
          <Field label="Target Cabang">
            <div className="space-y-2 rounded-lg border border-[#E3E5E8] bg-[#F7F7F4] p-3">
              <div className="flex gap-4">
                <label className="flex items-center gap-2 text-[13px] font-medium cursor-pointer">
                  <input type="radio" name="tscope" checked={form.target_scope === "all"} onChange={() => setForm({ ...form, target_scope: "all", property_ids: [] })} />
                  Semua cabang
                </label>
                <label className="flex items-center gap-2 text-[13px] font-medium cursor-pointer">
                  <input type="radio" name="tscope" checked={form.target_scope === "selected"} onChange={() => setForm({ ...form, target_scope: "selected" })} />
                  Cabang tertentu
                </label>
              </div>
              {form.target_scope === "selected" && (
                <div className="space-y-1.5 border-t border-[#E3E5E8] pt-2">
                  {ownerProps.map((p) => (
                    <CheckboxRow key={p.id} checked={form.property_ids.includes(p.id)} onChange={() => togglePropId(p.id)} label={p.name} />
                  ))}
                </div>
              )}
            </div>
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Kategori">
              <NativeSelect value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                {Object.entries(ANN_CATEGORY).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </NativeSelect>
            </Field>
            <Field label="Tanggal terbit"><Input type="date" required value={form.publish_date} onChange={(e) => setForm({ ...form, publish_date: e.target.value })} /></Field>
          </div>
          <Field label="Isi pengumuman"><Textarea required rows={4} value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} /></Field>
          <div className="flex justify-end gap-2 border-t border-[#E3E5E8] pt-4">
            <Button variant="outline" onClick={() => setFormOpen(false)}>Batal</Button>
            <Button type="submit" variant="brand">Simpan</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

function OwnerReminders({ state, actor, exec, onToast }) {
  const curSettings = state.reminderSettingsByOwner[actor.owner_id] || createDefaultReminderSettings();
  const [settings, setSettings] = useState(curSettings);

  const ownerLogs = state.notifications.filter((n) => n.owner_id === actor.owner_id);

  return (
    <div className="animate-rise space-y-5">
      <PageHeader
        eyebrow="Otomasi Akun"
        title="Pengingat & Log"
        description="Satu pengaturan jadwal pengingat otomatis berlaku untuk seluruh cabang dalam akun Anda."
        actions={
          <Button variant="brand" onClick={() => {
            const res = exec((s) => domainService.runRemindersNow(s, actor));
            if (res.ok) onToast(`${res.data} pengingat simulasi dikirim (mencantumkan nama cabang).`, "success");
          }}>
            <Play className="size-4" /> Jalankan Sekarang
          </Button>
        }
      />
      <Panel title="Jadwal Pengingat Akun (Berlaku Semua Cabang)">
        <div className="space-y-4">
          <CheckboxRow checked={settings.enabled} onChange={(v) => setSettings({ ...settings, enabled: v })} label="Aktifkan pengingat otomatis lintas semua cabang" />
          <CheckboxRow checked={settings.on_due_date} onChange={(v) => setSettings({ ...settings, on_due_date: v })} label="Kirim pengingat pada hari jatuh tempo" />
          <CheckboxRow checked={settings.use_email_fallback} onChange={(v) => setSettings({ ...settings, use_email_fallback: v })} label="Gunakan email cadangan bila WhatsApp gagal" />
          <Button variant="default" size="sm" onClick={() => {
            const res = exec((s) => domainService.saveReminderSettings(s, actor, settings));
            if (res.ok) onToast("Pengaturan pengingat disimpan", "success");
          }}>Simpan Jadwal</Button>
        </div>
      </Panel>
      <Panel title={`Log Notifikasi (${ownerLogs.length})`} bodyClassName="p-0 overflow-x-auto">
        <table className="w-full text-left text-[12.5px]">
          <thead className="border-b border-[#E3E5E8] bg-slate-50 text-[11px] font-semibold text-[#5F6878] uppercase">
            <tr><th className="px-4 py-2.5">Waktu</th><th className="px-4 py-2.5">Kanal</th><th className="px-4 py-2.5">Penerima</th><th className="px-4 py-2.5">Pesan (dengan konteks cabang)</th><th className="px-4 py-2.5">Status</th></tr>
          </thead>
          <tbody className="divide-y divide-[#E3E5E8]">
            {ownerLogs.slice(0, 15).map((n) => (
              <tr key={n.id}>
                <td className="px-4 py-2.5 whitespace-nowrap text-[#5F6878]">{fmtDateTime(n.created_at)}</td>
                <td className="px-4 py-2.5">{CHANNEL[n.channel] || n.channel}</td>
                <td className="px-4 py-2.5 font-medium text-[#0F1E36]">{n.recipient}</td>
                <td className="px-4 py-2.5 text-slate-600">{n.message}</td>
                <td className="px-4 py-2.5"><StatusBadge kind="notif" value={n.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
    </div>
  );
}

function OwnerReports({ state, actor, activeBranchId }) {
  const ownerProps = state.properties.filter((p) => p.owner_id === actor.owner_id);
  const [scope, setScope] = useState(activeBranchId || "all");
  useEffect(() => { setScope(activeBranchId); }, [activeBranchId]);

  const months = useMemo(() => Array.from({ length: 6 }).map((_, i) => toPeriod(shiftMonth(new Date(), -i))), []);
  const [period, setPeriod] = useState(months[0]);

  const isAll = scope === "all";
  const scopeProps = isAll ? ownerProps : ownerProps.filter((p) => p.id === scope);
  const scopeIds = new Set(scopeProps.map((p) => p.id));
  const pays = state.payments.filter((p) => p.owner_id === actor.owner_id && scopeIds.has(p.property_id) && p.period === period);
  const billed = pays.reduce((a, p) => a + p.amount, 0);
  const collected = pays.filter((p) => p.status === "paid").reduce((a, p) => a + p.amount, 0);
  const scopeRooms = state.rooms.filter((r) => r.owner_id === actor.owner_id && scopeIds.has(r.property_id));
  const occupied = scopeRooms.filter((r) => r.status === "occupied").length;

  return (
    <div className="animate-rise">
      <div className="print:hidden">
        <PageHeader
          eyebrow="Laporan"
          title="Laporan Bulanan"
          description="Pilih Semua Cabang (Gabungan) atau cabang tertentu, lalu cetak PDF."
          actions={
            <>
              <NativeSelect className="w-52" value={scope} onChange={(e) => setScope(e.target.value)}>
                <option value="all">Semua Cabang (Gabungan)</option>
                {ownerProps.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
              </NativeSelect>
              <NativeSelect className="w-40" value={period} onChange={(e) => setPeriod(e.target.value)}>
                {months.map((m) => <option key={m} value={m}>{periodLabel(m)}</option>)}
              </NativeSelect>
              <Button variant="brand" onClick={() => window.print()}><Printer className="size-4" /> Unduh PDF</Button>
            </>
          }
        />
      </div>
      <article className="rounded-xl border border-[#E3E5E8] bg-white p-6 sm:p-8 print:border-0 print:p-0">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E3E5E8] pb-5">
          <Logo useImage className="h-11" />
          <div className="sm:text-right">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#5F6878] uppercase">Laporan Bulanan</p>
            <p className="text-[18px] font-bold text-[#0F1E36]">{periodLabel(period)}</p>
            <p className="text-[12.5px] text-[#5F6878]">{isAll ? `Gabungan (${ownerProps.length} cabang)` : getPropertyName(state, scope)}</p>
          </div>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
          <div className="rounded-lg border border-[#E3E5E8] p-3.5"><p className="text-[11.5px] text-[#5F6878]">Okupansi</p><p className="mt-1 text-[16px] font-bold tabular">{occupied}/{scopeRooms.length} kamar</p></div>
          <div className="rounded-lg border border-[#E3E5E8] p-3.5"><p className="text-[11.5px] text-[#5F6878]">Ditagih</p><p className="mt-1 text-[16px] font-bold tabular">{rupiah(billed)}</p></div>
          <div className="rounded-lg border border-[#E3E5E8] p-3.5"><p className="text-[11.5px] text-[#5F6878]">Terkumpul</p><p className="mt-1 text-[16px] font-bold text-emerald-700 tabular">{rupiah(collected)}</p></div>
        </div>

        {isAll && (
          <div className="mt-6">
            <h3 className="mb-2 text-[14px] font-bold text-[#0F1E36]">Rekap Per Cabang</h3>
            <div className="overflow-x-auto rounded-lg border border-[#E3E5E8]">
              <table className="w-full text-left text-[12.5px]">
                <thead className="border-b border-[#E3E5E8] bg-slate-50 text-[11px] font-semibold text-[#5F6878] uppercase">
                  <tr><th className="px-4 py-2">Cabang</th><th className="px-4 py-2 text-right">Ditagih</th><th className="px-4 py-2 text-right">Terkumpul</th><th className="px-4 py-2 text-right">Belum Lunas</th></tr>
                </thead>
                <tbody className="divide-y divide-[#E3E5E8]">
                  {ownerProps.map((p) => {
                    const bp = pays.filter((x) => x.property_id === p.id);
                    const bBill = bp.reduce((a, x) => a + x.amount, 0);
                    const bPaid = bp.filter((x) => x.status === "paid").reduce((a, x) => a + x.amount, 0);
                    return (
                      <tr key={p.id}>
                        <td className="px-4 py-2 font-medium text-[#0F1E36]">{p.name}</td>
                        <td className="px-4 py-2 text-right tabular">{rupiah(bBill)}</td>
                        <td className="px-4 py-2 text-right font-semibold text-emerald-700 tabular">{rupiah(bPaid)}</td>
                        <td className="px-4 py-2 text-right text-rose-600 tabular">{rupiah(bBill - bPaid)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <h3 className="mt-6 mb-2 text-[14px] font-bold text-[#0F1E36]">Rincian Tagihan</h3>
        <div className="overflow-x-auto rounded-lg border border-[#E3E5E8]">
          <table className="w-full text-left text-[12.5px]">
            <thead className="border-b border-[#E3E5E8] bg-slate-50 text-[11px] font-semibold text-[#5F6878] uppercase">
              <tr><th className="px-4 py-2">Penghuni</th>{isAll && <th className="px-4 py-2">Cabang</th>}<th className="px-4 py-2">Kamar</th><th className="px-4 py-2">Jumlah</th><th className="px-4 py-2">Status</th></tr>
            </thead>
            <tbody className="divide-y divide-[#E3E5E8]">
              {pays.map((p) => (
                <tr key={p.id}>
                  <td className="px-4 py-2 font-medium">{p.tenant_name}</td>
                  {isAll && <td className="px-4 py-2 text-[#5F6878]">{getPropertyName(state, p.property_id).replace(/^Kos Graha Asri\s*/i, "")}</td>}
                  <td className="px-4 py-2">{p.room_number}</td>
                  <td className="px-4 py-2 tabular">{rupiah(p.amount)}</td>
                  <td className="px-4 py-2"><StatusBadge kind="pay" value={p.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </article>
    </div>
  );
}

/* Subscription + Custom Request History + Custom Checkout (CLEANLY FIXED) */
function OwnerSubscription({ state, actor, exec, onToast, onOpenCustom }) {
  const quota = getOwnerRoomQuota(state, actor.owner_id);
  const owner = state.owners.find((o) => o.user_id === actor.owner_id);
  const myRequests = state.custom_requests.filter((r) => r.owner_id === actor.owner_id);
  const [checkoutTarget, setCheckoutTarget] = useState(null);
  const [tx, setTx] = useState(null);

  const openCheckout = (planId) => {
    const check = domainService.validatePlanChange(state, actor, planId);
    if (!check.ok) {
      onToast(check.message, "error");
      return;
    }
    const kind = planId === "custom" ? "custom" : planId === quota.planId ? "renew" : check.room_limit > quota.limit ? "upgrade" : "downgrade";
    setCheckoutTarget({ plan_id: planId, plan_name: check.plan_name, amount: check.amount, kind, room_limit: check.room_limit });
    setTx(null);
  };

  const handleCreateTx = (selectedMethod) => {
    const meta = getMethodMeta(selectedMethod);
    const isQr = isQrMethod(selectedMethod);
    const isVa = isVaMethod(selectedMethod);
    const ref = makeRef("SUB");
    const nextTx = {
      id: uid("subtx"),
      plan_id: checkoutTarget.plan_id,
      plan_name: checkoutTarget.plan_name,
      amount: checkoutTarget.amount,
      kind: checkoutTarget.kind,
      method: selectedMethod,
      reference: ref,
      va_number: isVa ? makeVa(selectedMethod) : null,
      biller_code: selectedMethod === "mandiri_va" ? "70012" : null,
      qr_string: isQr ? `00020101021226KOSTRACKSUB${ref}${checkoutTarget.amount}` : null,
      expires_at: new Date(Date.now() + (meta.expiryMinutes || 15) * 60_000).toISOString(),
      status: "pending",
      gateway: "demo",
      created_at: new Date().toISOString(),
      paid_at: null,
    };
    setTx(nextTx);
    return true;
  };

  const handleSimWebhook = (paymentTx, outcome) => {
    if (!paymentTx) return;
    if (outcome === "settlement") {
      const paidTx = { ...paymentTx, status: "paid", paid_at: new Date().toISOString(), expires_at: null };
      const res = exec((s) => domainService.applySubscriptionPayment(s, actor, paidTx));
      if (!res.ok) {
        onToast(res.message, "error");
        return;
      }
      setTx(paidTx);
      onToast(`Langganan ${paidTx.plan_name} (${rupiah(paidTx.amount)}) berhasil diperpanjang!`, "success");
    } else if (outcome === "expire") {
      setTx({ ...paymentTx, status: "expired", expires_at: null });
      onToast("Simulasi webhook: tagihan langganan kedaluwarsa.", "info");
    } else {
      setTx({ ...paymentTx, status: "failed", expires_at: null });
      onToast("Simulasi webhook: pembayaran langganan gagal.", "error");
    }
  };

  const pct = quota.limit ? Math.min(100, Math.round((quota.used / quota.limit) * 100)) : 0;

  return (
    <div className="animate-rise space-y-6">
      <PageHeader
        eyebrow="Tagihan Akun"
        title="Langganan & Paket"
        description="Kuota dihitung dari total kamar di seluruh cabang. Data lama tidak pernah dihapus jika paket berakhir."
        actions={
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              const res = exec((s) => domainService.demoToggleExpired(s, actor));
              if (res.ok) onToast(`Status simulasi diubah menjadi: ${res.data === "expired" ? "Kedaluwarsa" : "Aktif"}`, "info");
            }}
          >
            <RefreshCw className="size-3.5" />
            {quota.status === "expired" ? "Aktifkan Lagi (Demo)" : "Uji Mode Kedaluwarsa"}
          </Button>
        }
      />

      {/* Current Subscription Summary */}
      <section className={cn("rounded-xl p-6 text-white", quota.status === "expired" ? "bg-rose-950" : "bg-[#0B1526]")}>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Pill tone={quota.status === "expired" ? "red" : quota.isCustom ? "orange" : "green"}>
                {quota.status === "expired" ? "Kedaluwarsa" : quota.isCustom ? "Custom Aktif" : quota.isTrial ? "Uji Coba 14 Hari" : "Aktif"}
              </Pill>
              <span className="text-[12px] text-slate-300">Berlaku s/d <b>{fmtDate(quota.expiresAt)}</b></span>
            </div>
            <h2 className="mt-2.5 text-[26px] font-extrabold tracking-tight">Paket {quota.planName}</h2>
            <p className="mt-1 text-[14px] text-slate-300">
              {rupiah(quota.price)}/bulan · Kuota <b className="text-white">{quota.limit} kamar</b> lintas {quota.activeBranchCount + quota.archivedBranchCount} cabang
            </p>
            {quota.sub.custom_note && quota.isCustom && (
              <p className="mt-2 rounded-md bg-white/10 px-3 py-1.5 text-[12px] text-orange-200">
                Catatan Admin: {quota.sub.custom_note}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-3 sm:min-w-[260px]">
            <div className="rounded-lg bg-white/10 p-3.5">
              <div className="flex items-center justify-between text-[12px]">
                <span className="text-slate-300">Pemakaian kamar</span>
                <span className="font-mono font-bold text-white">{quota.used} / {quota.limit}</span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/15">
                <div className={cn("h-full rounded-full", quota.atLimit ? "bg-rose-400" : "bg-[#E8602E]")} style={{ width: `${pct}%` }} />
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant="brand" className="flex-1" onClick={() => openCheckout(quota.planId)}>
                <CreditCard className="size-4" /> Perpanjang ({rupiah(quota.price)})
              </Button>
              {quota.isCustom && (
                <Button
                  variant="outline"
                  className="border-white/25 bg-transparent text-white hover:bg-white/10"
                  onClick={() => onOpenCustom({ estimated_rooms: quota.limit + 20, branch_count: Math.max(1, quota.activeBranchCount) })}
                >
                  Ubah Kuota
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Plan Cards */}
      <div>
        <h3 className="mb-3 text-[15px] font-bold text-[#0F1E36]">Pilihan Paket KOSTRACK</h3>
        <PlanCards
          plans={state.plans.filter((p) => p.active)}
          currentPlanId={quota.planId}
          currentUsed={quota.used}
          onPick={(p) => openCheckout(p.id)}
          onPickCustom={() => onOpenCustom({ estimated_rooms: Math.max(60, quota.used + 10), branch_count: Math.max(1, quota.activeBranchCount) })}
          cta={(p) => (p.id === quota.planId ? `Perpanjang ${p.name}` : p.room_limit > quota.limit ? `Upgrade ke ${p.name}` : `Pindah ke ${p.name}`)}
        />
      </div>

      {/* Owner's Custom Plan Requests */}
      <Panel
        title={`Riwayat Pengajuan Paket Custom (${myRequests.length})`}
        action={
          <Button size="sm" variant="outline" onClick={() => onOpenCustom({ estimated_rooms: 65, branch_count: Math.max(1, quota.activeBranchCount) })}>
            <Plus className="size-3.5" /> Ajukan Baru
          </Button>
        }
        bodyClassName="p-0"
      >
        {myRequests.length === 0 ? (
          <EmptyState icon={Sparkles} title="Belum ada pengajuan Paket Custom" description="Jika membutuhkan lebih dari 50 kamar, kirim pengajuan dan tim KOSTRACK akan menyiapkan harga khusus." />
        ) : (
          <div className="divide-y divide-[#E3E5E8]">
            {myRequests.map((r) => (
              <div key={r.id} className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[12px] font-bold text-[#0F1E36]">{r.code}</span>
                    <StatusBadge kind="custom_req" value={r.status} />
                  </div>
                  <p className="mt-1 text-[13px] text-slate-600">
                    {r.branch_count} cabang · estimasi <b>{r.estimated_rooms} kamar</b>
                    {r.status === "approved" && (
                      <span className="text-emerald-700 font-semibold">
                        {" "}→ Disetujui {r.approved_room_limit} kamar · {rupiah(r.approved_price)}/bln (s/d {fmtDate(r.approved_expires_at)})
                      </span>
                    )}
                  </p>
                  {r.admin_note && <p className="mt-0.5 text-[12px] text-[#5F6878]">Catatan tim: {r.admin_note}</p>}
                </div>
                <span className="text-[11.5px] text-[#5F6878] shrink-0">{fmtDateTime(r.updated_at)}</span>
              </div>
            ))}
          </div>
        )}
      </Panel>

      {/* Subscription Billing History */}
      <Panel title="Riwayat Transaksi Langganan" bodyClassName="p-0 overflow-x-auto">
        {(quota.sub.transactions || []).length === 0 ? (
          <EmptyState icon={Receipt} title="Belum ada transaksi langganan" />
        ) : (
          <table className="w-full text-left text-[13px]">
            <thead className="border-b border-[#E3E5E8] bg-slate-50 text-[11px] font-semibold text-[#5F6878] uppercase">
              <tr>
                <th className="px-4 py-3">Referensi</th>
                <th className="px-4 py-3">Paket</th>
                <th className="px-4 py-3">Jenis</th>
                <th className="px-4 py-3">Metode</th>
                <th className="px-4 py-3 text-right">Jumlah</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Tanggal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E3E5E8]">
              {(quota.sub.transactions || []).map((t) => (
                <tr key={t.id}>
                  <td className="px-4 py-3 font-mono text-[12px] font-semibold text-[#0F1E36]">{t.reference}</td>
                  <td className="px-4 py-3 font-medium">{t.plan_name}</td>
                  <td className="px-4 py-3 text-[#5F6878]">{SUB_KIND[t.kind] || t.kind}</td>
                  <td className="px-4 py-3">{t.method ? <PaymentBrandLogo method={t.method} size="sm" /> : "—"}</td>
                  <td className="px-4 py-3 text-right font-semibold tabular">{rupiah(t.amount)}</td>
                  <td className="px-4 py-3"><StatusBadge kind="pay" value={t.status} /></td>
                  <td className="px-4 py-3 text-[#5F6878]">{fmtDateTime(t.paid_at || t.created_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Panel>

      <PaymentGatewayModal
        open={!!checkoutTarget}
        onClose={() => setCheckoutTarget(null)}
        merchantName="KOSTRACK SaaS"
        merchantSub="Tagihan Langganan Akun Pemilik"
        orderTitle={checkoutTarget ? `${SUB_KIND[checkoutTarget.kind] || "Langganan"} · Paket ${checkoutTarget.plan_name}` : ""}
        items={
          checkoutTarget
            ? [
                {
                  label: `Paket ${checkoutTarget.plan_name} (1 Bulan)`,
                  sublabel: `Kuota maksimal ${checkoutTarget.room_limit} kamar lintas cabang`,
                  amount: checkoutTarget.amount,
                },
              ]
            : []
        }
        customer={{
          name: owner?.full_name,
          email: owner?.email,
          phone: owner?.phone,
          branch: `${quota.activeBranchCount} cabang aktif`,
        }}
        payment={tx}
        onCreatePayment={handleCreateTx}
        onSimulateWebhook={handleSimWebhook}
        onToast={onToast}
      />
    </div>
  );
}

/* ============================================================================
 * 8. ACCEPTANCE CRITERIA AUTOMATED TEST SUITE
 * ========================================================================== */

function CriteriaTests({ state }) {
  const [results, setResults] = useState(null);

  const runTests = () => {
    const out = [];
    const ownerActor = { role: "owner", user_id: "user_owner_demo", owner_id: "user_owner_demo" };
    const tenantActor = { role: "tenant", user_id: "user_tenant_demo", tenant_id: "t_rizky", owner_id: "user_owner_demo", property_id: "prop_1" };
    const adminActor = { role: "admin", user_id: "user_admin_kostrack", full_name: "Tim Internal KOSTRACK" };

    // 1. Multi-cabang satu akun
    const fresh = createSeedStateV2();
    const budiProps = fresh.properties.filter((p) => p.owner_id === "user_owner_demo");
    out.push({
      id: "T1",
      title: "Multi-cabang dalam satu akun pemilik",
      pass: budiProps.length >= 2,
      detail: `Budi Santoso mengelola ${budiProps.length} cabang (${budiProps.map((p) => p.name).join(", ")}).`,
    });

    // 2. Rekonsiliasi angka Semua Cabang vs jumlah tiap cabang
    const curPeriod = toPeriod(new Date());
    const sumPaid = budiProps.reduce(
      (acc, p) => acc + state.payments.filter((x) => x.property_id === p.id && x.period === curPeriod && x.status === "paid").reduce((a, b) => a + b.amount, 0),
      0
    );
    const allPaid = state.payments
      .filter((x) => x.owner_id === "user_owner_demo" && x.period === curPeriod && x.status === "paid")
      .reduce((a, b) => a + b.amount, 0);
    const sumCmp = budiProps.reduce(
      (acc, p) => acc + state.complaints.filter((c) => c.property_id === p.id && c.status !== "resolved").length,
      0
    );
    const allCmp = state.complaints.filter((c) => c.owner_id === "user_owner_demo" && c.status !== "resolved").length;
    out.push({
      id: "T2",
      title: "Rekonsiliasi angka 'Semua Cabang' == penjumlahan tiap cabang",
      pass: sumPaid === allPaid && sumCmp === allCmp,
      detail: `Pendapatan: ${rupiah(allPaid)} == ${rupiah(sumPaid)}; Keluhan aktif: ${allCmp} == ${sumCmp}.`,
    });

    // 3. Keunikan nomor kamar per cabang
    const dupSameBranch = domainService.saveRoom(fresh, ownerActor, null, { property_id: "prop_1", number: "101", type: "Standar", floor: 1, rent: 1200000, status: "available" });
    const sameDiffBranch = domainService.saveRoom(fresh, ownerActor, null, { property_id: "prop_2", number: "104", type: "Standar", floor: 1, rent: 1200000, status: "available" });
    const alreadyExistsInBoth =
      fresh.rooms.some((r) => r.property_id === "prop_1" && r.number === "101") &&
      fresh.rooms.some((r) => r.property_id === "prop_2" && r.number === "101");
    out.push({
      id: "T3",
      title: "Nomor kamar unik per cabang (boleh sama di cabang berbeda)",
      pass: !dupSameBranch.ok && dupSameBranch.status === 409 && sameDiffBranch.ok && alreadyExistsInBoth,
      detail: `Duplikat 101 di Gubeng ditolak (${dupSameBranch.status}); kamar 101 ada di Gubeng & Sukolilo; kamar 104 baru di Sukolilo diterima (${sameDiffBranch.status}).`,
    });

    // 4. Batas Premium 50/50 kamar
    const filled = domainService.demoFillToFiftyRooms(fresh, ownerActor);
    const try51 = filled.ok ? domainService.saveRoom(filled.state, ownerActor, null, { property_id: "prop_2", number: "999", type: "Standar", floor: 1, rent: 1200000, status: "available" }) : { ok: true };
    out.push({
      id: "T4",
      title: "Penolakan kamar ke-51 pada paket Premium + arahkan ke Custom",
      pass: !try51.ok && try51.code === "QUOTA_EXCEEDED" && try51.meta?.canRequestCustom === true,
      detail: `Kamar ke-51 ditolak (${try51.code}, canRequestCustom=${String(try51.meta?.canRequestCustom)}).`,
    });

    // 5. Alur Paket Custom end-to-end
    const reqRes = domainService.submitCustomRequest(filled.state, ownerActor, {
      full_name: "Budi Santoso",
      whatsapp: "081234567890",
      email: "budi.santoso@kostrack.id",
      branch_count: 3,
      estimated_rooms: 75,
      notes: "Uji otomatis",
    });
    const appRes = reqRes.ok
      ? domainService.adminUpdateCustomRequest(reqRes.state, adminActor, reqRes.data.id, "approved", {
          approved_room_limit: 80,
          approved_price: 119000,
          approved_expires_at: addDaysIso(todayIso(), 30),
          admin_note: "OK",
        })
      : { ok: false };
    const add51After = appRes.ok
      ? domainService.saveRoom(appRes.state, ownerActor, null, { property_id: "prop_2", number: "999", type: "Standar", floor: 1, rent: 1200000, status: "available" })
      : { ok: false };
    const checkCustomPrice = appRes.ok ? domainService.validatePlanChange(appRes.state, ownerActor, "custom") : { ok: false };
    out.push({
      id: "T5",
      title: "Alur Paket Custom (Ajukan → Setujui 80 kmt Rp 119rb → Tambah ke-51)",
      pass: reqRes.ok && appRes.ok && add51After.ok && checkCustomPrice.amount === 119000,
      detail: `Harga checkout Custom: ${rupiah(checkCustomPrice.amount || 0)}, kamar ke-51 status: ${add51After.status}.`,
    });

    // 6. Migrasi v1 -> v2
    const sampleV1 = createSampleV1State();
    const migrated = migrateStateV1ToV2(sampleV1);
    const keepRef = migrated.payments.some((p) => p.reference === "KT-LEGACY-998877" && p.property_id === "prop_1");
    const keepPrices =
      migrated.plans.find((p) => p.id === "basic")?.price === 29000 &&
      migrated.plans.find((p) => p.id === "standard")?.price === 49000 &&
      migrated.plans.find((p) => p.id === "premium")?.price === 79000;
    const removedAdminFlag = migrated.owners[0]?.is_admin === false;
    out.push({
      id: "T6",
      title: "Migrasi skema v1 → v2 utuh & harga paket diperbarui",
      pass: keepRef && keepPrices && removedAdminFlag,
      detail: `Ref lama terjaga=${keepRef}, harga 29k/49k/79k=${keepPrices}, is_admin owner dicabut=${removedAdminFlag}.`,
    });

    // 7. Isolasi pemilik & proteksi Admin
    const idorRead = domainService.getPropertyById(fresh, ownerActor, "prop_siti_1");
    const ownerHitAdmin = domainService.listCustomRequestsForAdmin(fresh, ownerActor);
    const tenantHitAdmin = domainService.listCustomRequestsForAdmin(fresh, tenantActor);
    const adminHitAdmin = domainService.listCustomRequestsForAdmin(fresh, adminActor);
    out.push({
      id: "T7",
      title: "Isolasi antar pemilik (anti-IDOR) & proteksi halaman Admin (403)",
      pass: !idorRead.ok && idorRead.status === 403 && ownerHitAdmin.status === 403 && tenantHitAdmin.status === 403 && adminHitAdmin.ok,
      detail: `Budi→Siti: ${idorRead.status}; Pemilik→Admin: ${ownerHitAdmin.status}; Penghuni→Admin: ${tenantHitAdmin.status}; Admin→Admin: ${adminHitAdmin.status}.`,
    });

    setResults(out);
  };

  return (
    <div className="animate-rise space-y-5">
      <PageHeader
        eyebrow="Verifikasi Sistem"
        title="Uji Kriteria Selesai (7 Skenario)"
        description="Menjalankan verifikasi langsung terhadap lapisan guard domainService dan migrasi v1 → v2 tanpa mengubah data aktif Anda."
        actions={
          <Button variant="brand" onClick={runTests}>
            <Play className="size-4" /> Jalankan Semua Uji
          </Button>
        }
      />

      {!results ? (
        <Panel>
          <EmptyState
            icon={ClipboardCheck}
            title="Siap menjalankan 7 pengujian kriteria"
            description="Klik 'Jalankan Semua Uji' untuk memverifikasi isolasi pemilik, keunikan nomor kamar, batas 50 kamar Premium, alur Custom, dan migrasi v1 → v2."
          />
        </Panel>
      ) : (
        <div className="space-y-3">
          {results.map((r) => (
            <div key={r.id} className={cn("flex items-start justify-between gap-4 rounded-xl border bg-white p-4", r.pass ? "border-emerald-200" : "border-rose-300 bg-rose-50")}>
              <div className="flex items-start gap-3">
                {r.pass ? (
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-600" />
                ) : (
                  <XCircle className="mt-0.5 size-5 shrink-0 text-rose-600" />
                )}
                <div>
                  <p className="text-[14px] font-bold text-[#0F1E36]">
                    <span className="mr-2 font-mono text-[12px] text-[#E8602E]">{r.id}</span>
                    {r.title}
                  </p>
                  <p className="mt-0.5 text-[12.5px] text-[#5F6878]">{r.detail}</p>
                </div>
              </div>
              <Pill tone={r.pass ? "green" : "red"}>{r.pass ? "LULUS" : "GAGAL"}</Pill>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * 9. OWNER SHELL (SIDEBAR + BRANCH SWITCHER HEADER)
 * ========================================================================== */

function OwnerShell({
  state,
  actor,
  exec,
  activeBranchId,
  setActiveBranchId,
  section,
  navigate,
  navParams,
  onSwitchSurface,
  onSelectOwner,
  onTryUnauthorizedAdmin,
  onReset,
  onToast,
  onOpenCustom,
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const owner = state.owners.find((o) => o.user_id === actor.owner_id);
  const ownerProps = state.properties.filter((p) => p.owner_id === actor.owner_id);
  const activeProps = ownerProps.filter((p) => !p.is_archived);
  const archivedProps = ownerProps.filter((p) => p.is_archived);
  const quota = getOwnerRoomQuota(state, actor.owner_id);

  // Safety: reset branch filter if switching owners left a foreign branch ID selected
  useEffect(() => {
    if (activeBranchId !== "all" && !ownerProps.some((p) => p.id === activeBranchId)) {
      setActiveBranchId("all");
    }
  }, [activeBranchId, ownerProps, setActiveBranchId]);

  const ownerNotifs = state.notifications.filter((n) => n.owner_id === actor.owner_id && n.audience === "owner");
  const curBranchObj = activeBranchId !== "all" ? ownerProps.find((p) => p.id === activeBranchId) : null;

  const navGroups = [
    {
      label: "Operasional",
      items: [
        { id: "overview", label: "Ringkasan", icon: LayoutDashboard },
        { id: "branches", label: "Cabang & Properti", icon: Building2 },
        { id: "rooms", label: "Kamar", icon: BedDouble },
        { id: "tenants", label: "Penghuni", icon: Users },
        { id: "payments", label: "Pembayaran", icon: CreditCard },
      ],
    },
    {
      label: "Komunikasi & Laporan",
      items: [
        { id: "complaints", label: "Keluhan", icon: MessageSquareWarning },
        { id: "announcements", label: "Pengumuman", icon: Megaphone },
        { id: "reminders", label: "Pengingat", icon: BellRing },
        { id: "reports", label: "Laporan", icon: FileBarChart },
      ],
    },
    {
      label: "Akun & Uji",
      items: [
        { id: "subscription", label: "Langganan", icon: Sparkles },
        { id: "tests", label: "Uji Kriteria", icon: ClipboardCheck },
      ],
    },
  ];

  const renderSidebarNav = (closeOnPick) => (
    <nav className="space-y-5 px-3 pb-6">
      {navGroups.map((grp) => (
        <div key={grp.label}>
          <p className="mb-1.5 px-3 text-[10px] font-bold tracking-[0.18em] text-slate-500 uppercase">{grp.label}</p>
          <div className="space-y-0.5">
            {grp.items.map(({ id, label, icon: Icon }) => {
              const active = section === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => { navigate(id); if (closeOnPick) setDrawerOpen(false); }}
                  className={cn(
                    "flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-[13.5px] font-medium transition-colors cursor-pointer",
                    active ? "bg-[#E8602E] text-white font-semibold" : "text-slate-300 hover:bg-white/10 hover:text-white"
                  )}
                >
                  <Icon className="size-4 shrink-0" />
                  <span className="truncate">{label}</span>
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );

  const renderContent = () => {
    switch (section) {
      case "branches":
        return <OwnerBranches state={state} actor={actor} exec={exec} activeBranchId={activeBranchId} setActiveBranchId={setActiveBranchId} navigate={navigate} onToast={onToast} />;
      case "rooms":
        return <OwnerRooms state={state} actor={actor} exec={exec} activeBranchId={activeBranchId} navigate={navigate} navParams={navParams} onToast={onToast} onOpenCustom={onOpenCustom} />;
      case "tenants":
        return <OwnerTenants state={state} actor={actor} exec={exec} activeBranchId={activeBranchId} onToast={onToast} />;
      case "payments":
        return <OwnerPayments state={state} actor={actor} activeBranchId={activeBranchId} navParams={navParams} />;
      case "complaints":
        return <OwnerComplaints state={state} actor={actor} exec={exec} activeBranchId={activeBranchId} navParams={navParams} onToast={onToast} />;
      case "announcements":
        return <OwnerAnnouncements state={state} actor={actor} exec={exec} activeBranchId={activeBranchId} onToast={onToast} />;
      case "reminders":
        return <OwnerReminders key={actor.owner_id} state={state} actor={actor} exec={exec} onToast={onToast} />;
      case "reports":
        return <OwnerReports state={state} actor={actor} activeBranchId={activeBranchId} />;
      case "subscription":
        return <OwnerSubscription state={state} actor={actor} exec={exec} onToast={onToast} onOpenCustom={onOpenCustom} />;
      case "tests":
        return <CriteriaTests state={state} />;
      default:
        return <OwnerOverview state={state} actor={actor} activeBranchId={activeBranchId} setActiveBranchId={setActiveBranchId} navigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F7F4]">
      <RoleSwitchBar
        surface="owner"
        actor={actor}
        state={state}
        onSwitch={onSwitchSurface}
        onSelectOwner={onSelectOwner}
        onTryUnauthorizedAdmin={onTryUnauthorizedAdmin}
        onReset={onReset}
      />

      <div className="flex">
        <aside className="sticky top-0 hidden h-screen w-[256px] shrink-0 flex-col border-r border-[#1E293B] bg-[#0B1526] lg:flex print:hidden">
          <button onClick={() => navigate("overview")} className="px-6 pt-6 pb-5 text-left cursor-pointer"><Logo tone="dark" /></button>
          <div className="mx-4 mb-4 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-[11.5px] text-slate-300">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-white">Paket {quota.planName}</span>
              <span className="font-mono text-orange-300">{quota.used}/{quota.limit}</span>
            </div>
            <p className="mt-0.5 text-[10.5px] text-slate-400">{ownerProps.length} cabang terdaftar</p>
          </div>
          <div className="flex-1 overflow-y-auto">{renderSidebarNav(false)}</div>
          <div className="border-t border-[#1E293B] px-5 py-4 text-[12px] text-slate-400 flex items-center justify-between">
            <div className="min-w-0">
              <p className="truncate font-semibold text-slate-200">{owner?.full_name}</p>
              <p className="truncate text-[10.5px]">is_admin: false</p>
            </div>
            <button onClick={() => onSwitchSurface("landing")} className="grid size-8 place-items-center rounded hover:bg-white/10 hover:text-white cursor-pointer" title="Kembali ke Beranda"><LogOut className="size-4" /></button>
          </div>
        </aside>

        <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)} side="left" widthClass="max-w-[280px]" title="Menu Pemilik">
          <div className="-m-5 min-h-full bg-[#0B1526] py-5 text-white">
            <div className="px-6 pb-5"><Logo tone="dark" /></div>
            {renderSidebarNav(true)}
          </div>
        </Drawer>

        <div className="min-w-0 flex-1">
          <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-[#E3E5E8] bg-white/95 px-4 backdrop-blur-md sm:px-6 lg:px-8 print:hidden">
            <button onClick={() => setDrawerOpen(true)} className="grid size-9 place-items-center rounded-md border border-[#E3E5E8] lg:hidden cursor-pointer"><Menu className="size-4 text-[#0F1E36]" /></button>
            <div className="flex min-w-0 flex-1 items-center gap-2.5">
              <div className="relative flex min-w-0 items-center">
                <Building2 className="pointer-events-none absolute left-2.5 size-4 text-[#E8602E]" />
                <select
                  aria-label="Pilih cabang aktif"
                  value={activeBranchId}
                  onChange={(e) => setActiveBranchId(e.target.value)}
                  className="h-9 max-w-[260px] sm:max-w-[340px] appearance-none rounded-md border border-[#D9DCE1] bg-[#F7F7F4] py-1 pr-8 pl-8 text-[13px] font-bold text-[#0F1E36] focus:border-[#0F1E36] focus:outline-none cursor-pointer truncate"
                >
                  <option value="all">Semua Cabang ({ownerProps.length} properti · {quota.used} kamar)</option>
                  <optgroup label="Cabang Aktif">
                    {activeProps.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} ({state.rooms.filter((r) => r.property_id === p.id).length} kamar)
                      </option>
                    ))}
                  </optgroup>
                  {archivedProps.length > 0 && (
                    <optgroup label="Diarsipkan (Baca-saja)">
                      {archivedProps.map((p) => (
                        <option key={p.id} value={p.id}>
                          [Arsip] {p.name} ({state.rooms.filter((r) => r.property_id === p.id).length} kamar)
                        </option>
                      ))}
                    </optgroup>
                  )}
                </select>
                <ChevronDown className="pointer-events-none absolute right-2 size-4 text-slate-500" />
              </div>
              <button onClick={() => navigate("branches")} className="hidden sm:inline-flex items-center gap-1 rounded-md px-2 py-1 text-[12px] font-semibold text-[#5F6878] hover:bg-slate-100 hover:text-[#0F1E36] cursor-pointer">
                Kelola
              </button>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button onClick={() => setNotifOpen(true)} className="relative grid size-9 place-items-center rounded-md border border-[#E3E5E8] bg-white hover:bg-slate-50 cursor-pointer" title="Notifikasi Pemilik">
                <Bell className="size-4 text-[#0F1E36]" />
                {ownerNotifs.length > 0 && <span className="absolute top-1.5 right-1.5 size-2 rounded-full bg-[#E8602E]" />}
              </button>
              <span className="hidden sm:grid size-9 place-items-center rounded-full bg-[#0F1E36] text-[12px] font-bold text-white">
                {initials(owner?.full_name)}
              </span>
            </div>
          </header>

          {curBranchObj?.is_archived && (
            <div className="border-b border-amber-200 bg-amber-50 px-6 py-2.5 text-[12.5px] text-amber-900">
              Cabang <b>{curBranchObj.name}</b> sedang diarsipkan (mode <b>baca-saja</b>). Pulihkan di menu Cabang & Properti untuk melakukan perubahan.
            </div>
          )}

          <main className="mx-auto max-w-[1200px] px-4 py-6 sm:px-6 lg:px-8">
            {renderContent()}
          </main>
        </div>
      </div>

      <Drawer open={notifOpen} onClose={() => setNotifOpen(false)} title="Notifikasi Pemilik" description="Aktivitas lintas seluruh cabang akun Anda.">
        {ownerNotifs.length === 0 ? (
          <EmptyState icon={Bell} title="Belum ada notifikasi" />
        ) : (
          <div className="space-y-2.5">
            {ownerNotifs.map((n) => (
              <div key={n.id} className="rounded-lg border border-[#E3E5E8] bg-[#F7F7F4] p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[13px] font-bold text-[#0F1E36]">{n.title}</p>
                  <StatusBadge kind="notif" value={n.status} />
                </div>
                <p className="mt-1 text-[12.5px] text-slate-600">{n.message}</p>
                <p className="mt-1 text-[11px] text-[#5F6878]">{fmtDateTime(n.created_at)}</p>
              </div>
            ))}
          </div>
        )}
      </Drawer>
    </div>
  );
}

/* ============================================================================
 * 10. TENANT PORTAL (STRICTLY SCOPED TO TENANT'S OWN BRANCH)
 * ========================================================================== */

function TenantHome({ state, tenant, navigate }) {
  const today = todayIso();
  const branch = state.properties.find((p) => p.id === tenant.property_id);
  const room = state.rooms.find((r) => r.id === tenant.room_id);
  const myPays = state.payments.filter((p) => p.tenant_id === tenant.id);
  const unpaid = myPays.filter((p) => p.status !== "paid").sort((a, b) => a.due_date.localeCompare(b.due_date))[0];
  const openComplaints = state.complaints.filter((c) => c.tenant_id === tenant.id && c.status !== "resolved").length;
  const unreadAnn = state.announcements.filter((a) => isAnnouncementVisibleToTenant(a, tenant, today) && !a.read_by.includes(tenant.id)).length;

  return (
    <div className="animate-rise space-y-5">
      <div className="rounded-2xl bg-[#0B1526] p-6 text-white">
        <p className="text-[11px] font-semibold tracking-[0.18em] text-orange-300 uppercase">Portal Penghuni · Cabang Terkunci</p>
        <h1 className="mt-1.5 text-[24px] font-bold">{greeting()}, {tenant.full_name.split(" ")[0]}</h1>
        <p className="mt-1 flex items-center gap-1.5 text-[13px] text-slate-300">
          <Building2 className="size-4 text-[#E8602E]" />
          <span><b>{branch?.name}</b> · Kamar {tenant.room_number} ({room?.type || "—"})</span>
        </p>
        <p className="mt-0.5 text-[12px] text-slate-400">{branch?.address}, {branch?.city}</p>
      </div>

      {unpaid ? (
        <div className="flex flex-col gap-3 rounded-xl border border-orange-200 bg-[#FFF3ED] p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[12px] font-bold text-[#D24F1F] uppercase">
              {unpaid.status === "overdue" ? "Tagihan Melewati Jatuh Tempo" : "Tagihan Belum Lunas"}
            </p>
            <p className="mt-0.5 text-[16px] font-extrabold text-[#0F1E36]">{periodLabel(unpaid.period)} · <span className="tabular">{rupiah(unpaid.amount)}</span></p>
            <p className="text-[12px] text-[#9A3412]">Jatuh tempo {fmtDate(unpaid.due_date)}</p>
          </div>
          <Button variant="brand" size="lg" onClick={() => navigate("bills", { payId: unpaid.id })}>
            <QrCode className="size-4" /> Bayar Sekarang
          </Button>
        </div>
      ) : (
        <div className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-900">
          <CheckCircle2 className="size-5 text-emerald-600 shrink-0" />
          <p className="text-[13.5px] font-semibold">Seluruh tagihan sewa Anda sudah lunas!</p>
        </div>
      )}

      <div className="grid gap-3 sm:grid-cols-3">
        <button onClick={() => navigate("bills")} className="rounded-xl border border-[#E3E5E8] bg-white p-4 text-left hover:border-[#0F1E36] cursor-pointer">
          <CreditCard className="size-5 text-[#E8602E]" />
          <p className="mt-3 text-[14px] font-bold text-[#0F1E36]">Tagihan & Kuitansi</p>
          <p className="text-[12px] text-[#5F6878]">{myPays.length} riwayat transaksi</p>
        </button>
        <button onClick={() => navigate("complaints")} className="rounded-xl border border-[#E3E5E8] bg-white p-4 text-left hover:border-[#0F1E36] cursor-pointer">
          <MessageSquareWarning className="size-5 text-[#0F1E36]" />
          <p className="mt-3 text-[14px] font-bold text-[#0F1E36]">Lapor Keluhan</p>
          <p className="text-[12px] text-[#5F6878]">{openComplaints} keluhan aktif</p>
        </button>
        <button onClick={() => navigate("announcements")} className="rounded-xl border border-[#E3E5E8] bg-white p-4 text-left hover:border-[#0F1E36] cursor-pointer">
          <Megaphone className="size-5 text-[#0F1E36]" />
          <p className="mt-3 text-[14px] font-bold text-[#0F1E36]">Pengumuman Cabang</p>
          <p className="text-[12px] text-[#5F6878]">{unreadAnn > 0 ? `${unreadAnn} belum dibaca` : "Semua sudah dibaca"}</p>
        </button>
      </div>

      <Panel title="Informasi Kamar & Kontak Pengelola">
        <dl className="divide-y divide-[#E3E5E8]">
          <KV label="Cabang">{branch?.name}</KV>
          <KV label="Kamar">{tenant.room_number} · {room?.type || "—"} (Lt {room?.floor || 1})</KV>
          <KV label="Sewa Bulanan"><span className="tabular">{rupiah(tenant.monthly_rent)}</span></KV>
          <KV label="Tanggal Jatuh Tempo">Setiap tanggal {tenant.due_day}</KV>
          <KV label="Telepon / WA Pengelola">{branch?.phone || "—"}</KV>
        </dl>
      </Panel>
    </div>
  );
}

function TenantBills({ state, actor, exec, tenant, navParams, onToast }) {
  const [payId, setPayId] = useState(navParams?.payId || null);
  const [receiptId, setReceiptId] = useState(navParams?.receiptId || null);

  useEffect(() => {
    if (navParams?.payId) setPayId(navParams.payId);
    if (navParams?.receiptId) setReceiptId(navParams.receiptId);
  }, [navParams?.payId, navParams?.receiptId]);

  const tPays = state.payments.filter((p) => p.tenant_id === tenant?.id).sort((a, b) => b.period.localeCompare(a.period));
  const activePay = tPays.find((p) => p.id === payId) || null;
  const receiptPay = tPays.find((p) => p.id === receiptId) || null;
  const branch = state.properties.find((p) => p.id === tenant?.property_id);

  if (receiptPay && receiptPay.status === "paid") {
    return (
      <div className="animate-rise">
        <div className="mb-4 flex justify-between print:hidden">
          <button onClick={() => setReceiptId(null)} className="inline-flex items-center gap-1 text-[13px] text-[#5F6878] hover:text-[#0F1E36] cursor-pointer">
            <ArrowLeft className="size-3.5" /> Kembali
          </button>
          <Button variant="brand" onClick={() => window.print()}>
            <Printer className="size-4" /> Unduh / Cetak PDF
          </Button>
        </div>
        <article className="relative mx-auto max-w-2xl overflow-hidden rounded-2xl border border-[#E3E5E8] bg-white shadow-sm print:border-0 print:shadow-none">
          <div className="h-2 bg-gradient-to-r from-[#0F1E36] via-[#0F1E36] to-[#E8602E]" />
          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E3E5E8] pb-5">
              <div>
                <Logo useImage className="h-11" />
                <p className="mt-2 text-[12.5px] font-bold text-[#0F1E36]">{branch?.name}</p>
                <p className="text-[11.5px] text-[#5F6878]">{branch?.address}, {branch?.city}</p>
              </div>
              <div className="sm:text-right">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300 bg-emerald-50 px-3 py-1 text-[11px] font-extrabold tracking-wider text-emerald-700 uppercase">
                  <CheckCircle2 className="size-3.5" /> LUNAS / VERIFIED
                </span>
                <p className="mt-2 font-mono text-[13.5px] font-bold text-[#0F1E36]">{receiptPay.reference}</p>
                <div className="mt-1 sm:flex sm:justify-end"><DemoBadge label="KUITANSI DEMO" /></div>
              </div>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2 text-[12.5px]">
              <div className="rounded-lg bg-[#F7F7F4] p-3.5">
                <p className="text-[10.5px] font-bold tracking-wider text-slate-400 uppercase">Diterima Dari</p>
                <p className="mt-1 font-bold text-[#0F1E36]">{receiptPay.tenant_name}</p>
                <p className="text-[#5F6878]">Kamar {receiptPay.room_number} · {tenant?.email}</p>
              </div>
              <div className="rounded-lg bg-[#F7F7F4] p-3.5">
                <p className="text-[10.5px] font-bold tracking-wider text-slate-400 uppercase">Detail Verifikasi Gateway</p>
                <div className="mt-1 flex items-center gap-2">
                  <PaymentBrandLogo method={receiptPay.method || "qris"} size="sm" />
                  <span className="font-semibold text-[#0F1E36]">{METHOD[receiptPay.method] || "QRIS"}</span>
                </div>
                <p className="mt-0.5 text-[#5F6878]">Terverifikasi {fmtDateTime(receiptPay.paid_at)}</p>
              </div>
            </div>

            <div className="mt-5 overflow-hidden rounded-lg border border-[#E3E5E8]">
              <table className="w-full text-left text-[13px]">
                <thead className="border-b border-[#E3E5E8] bg-slate-50 text-[11px] font-semibold text-[#5F6878] uppercase">
                  <tr>
                    <th className="px-4 py-2.5">Deskripsi</th>
                    <th className="px-4 py-2.5 text-right">Jumlah</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E3E5E8]">
                  <tr>
                    <td className="px-4 py-3">
                      <p className="font-semibold text-[#0F1E36]">Sewa Kamar {receiptPay.room_number} · {periodLabel(receiptPay.period)}</p>
                      <p className="text-[11.5px] text-[#5F6878]">{branch?.name}</p>
                    </td>
                    <td className="px-4 py-3 text-right font-semibold tabular">{rupiah(receiptPay.amount)}</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2.5 text-[#5F6878]">Biaya layanan payment gateway</td>
                    <td className="px-4 py-2.5 text-right font-semibold text-emerald-700">Rp 0</td>
                  </tr>
                  <tr className="bg-[#0F1E36] text-white">
                    <td className="px-4 py-3 font-bold">TOTAL DIBAYAR</td>
                    <td className="px-4 py-3 text-right text-[17px] font-extrabold tabular">{rupiah(receiptPay.amount)}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="mt-5 flex items-center justify-between gap-2 border-t border-dashed border-[#D9DCE1] pt-4 text-[11px] text-[#5F6878]">
              <span className="inline-flex items-center gap-1"><ShieldCheck className="size-3.5 text-emerald-600" /> Kuitansi sah diterbitkan otomatis dari callback webhook KOSTRACK Pay (Simulasi).</span>
              <span className="font-mono">{fmtDateTime(receiptPay.paid_at)}</span>
            </p>
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="animate-rise space-y-4">
      <PageHeader title="Tagihan & Pembayaran" description={`Cabang: ${branch?.name || "—"}`} />
      <Panel bodyClassName="p-0">
        {tPays.map((p) => (
          <div key={p.id} className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E3E5E8] px-5 py-3.5 last:border-0">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-[14px] font-semibold text-[#0F1E36]">{periodLabel(p.period)}</p>
                {p.method && <PaymentBrandLogo method={p.method} size="sm" />}
              </div>
              <p className="mt-0.5 text-[12px] text-[#5F6878]">Jatuh tempo {fmtDate(p.due_date)} {p.reference ? `· ${p.reference}` : ""}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-bold tabular text-[#0F1E36]">{rupiah(p.amount)}</span>
              <StatusBadge kind="pay" value={p.status} />
              {p.status !== "paid" ? (
                <Button size="sm" variant="brand" onClick={() => setPayId(p.id)}>Bayar</Button>
              ) : (
                <Button size="sm" variant="outline" onClick={() => setReceiptId(p.id)}>Kuitansi</Button>
              )}
            </div>
          </div>
        ))}
      </Panel>

      <PaymentGatewayModal
        open={!!activePay}
        onClose={() => setPayId(null)}
        merchantName={branch?.name || "KOSTRACK Kos"}
        merchantSub={`${branch?.city || "Surabaya"} · Pembayaran Sewa Bulanan`}
        orderTitle={activePay ? `Sewa Kamar ${activePay.room_number} · ${periodLabel(activePay.period)}` : ""}
        items={
          activePay
            ? [
                {
                  label: `Sewa Kamar ${activePay.room_number}`,
                  sublabel: `Periode ${periodLabel(activePay.period)} · Jatuh tempo ${fmtDate(activePay.due_date)}`,
                  amount: activePay.amount,
                },
              ]
            : []
        }
        customer={{
          name: tenant?.full_name,
          email: tenant?.email,
          phone: tenant?.phone,
          branch: branch?.name,
        }}
        payment={activePay}
        onCreatePayment={(selectedMethod) => {
          const res = exec((s) => domainService.createPaymentCheckout(s, actor, activePay.id, selectedMethod));
          if (!res.ok) {
            onToast(res.message, "error");
            return false;
          }
          onToast(`Kode ${METHOD[selectedMethod]} berhasil dibuat`, "info");
          return true;
        }}
        onSimulateWebhook={(paymentObj, outcome) => {
          const res = exec((s) => domainService.simulatePaymentWebhook(s, paymentObj.id, paymentObj.reference, outcome));
          if (!res.ok) {
            onToast(res.message, "error");
            return;
          }
          if (outcome === "settlement") onToast("Pembayaran terverifikasi via webhook!", "success");
          else if (outcome === "expire") onToast("Simulasi webhook: kode pembayaran kedaluwarsa.", "info");
          else onToast("Simulasi webhook: pembayaran gagal.", "error");
        }}
        onViewReceipt={() => {
          const id = activePay.id;
          setPayId(null);
          setReceiptId(id);
        }}
        onToast={onToast}
      />
    </div>
  );
}

function TenantComplaints({ state, actor, exec, tenant, onToast }) {
  const [formOpen, setFormOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [form, setForm] = useState({ title: "", category: "facilities", description: "" });
  const branch = state.properties.find((p) => p.id === tenant.property_id);

  const items = state.complaints.filter((c) => c.tenant_id === tenant.id);
  const selected = items.find((c) => c.id === selectedId) || null;

  return (
    <div className="animate-rise space-y-4">
      <PageHeader
        title="Keluhan Saya"
        description={`Laporan terikat pada ${branch?.name || "—"} · Kamar ${tenant.room_number}.`}
        actions={<Button variant="brand" onClick={() => setFormOpen(true)}><Plus className="size-4" /> Buat Keluhan</Button>}
      />
      <Panel bodyClassName="p-0">
        {items.length === 0 ? (
          <EmptyState icon={MessageSquareWarning} title="Belum ada keluhan" description="Ada masalah fasilitas atau listrik? Laporkan di sini." />
        ) : (
          items.map((c) => (
            <button key={c.id} onClick={() => setSelectedId(c.id)} className="flex w-full items-center justify-between gap-3 border-b border-[#E3E5E8] px-5 py-3.5 text-left last:border-0 hover:bg-slate-50 cursor-pointer">
              <div className="min-w-0">
                <p className="truncate text-[14px] font-semibold text-[#0F1E36]">{c.title}</p>
                <p className="text-[12px] text-[#5F6878]"><span className="font-mono">{c.code}</span> · {CATEGORY[c.category]} · {fmtDateTime(c.created_at)}</p>
              </div>
              <StatusBadge kind="complaint" value={c.status} />
            </button>
          ))
        )}
      </Panel>

      <Modal open={formOpen} onClose={() => setFormOpen(false)} title="Kirim Keluhan Baru">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const res = exec((s) => domainService.addComplaint(s, actor, form));
            if (!res.ok) onToast(res.message, "error");
            else {
              onToast(`Keluhan ${res.data.code} berhasil dikirim ke pengelola`, "success");
              setForm({ title: "", category: "facilities", description: "" });
              setFormOpen(false);
            }
          }}
          className="space-y-4"
        >
          <Field label="Judul masalah"><Input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="mis. Lampu kamar mandi berkedip" /></Field>
          <Field label="Kategori">
            <NativeSelect value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              {Object.entries(CATEGORY).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </NativeSelect>
          </Field>
          <Field label="Deskripsi"><Textarea required rows={4} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Jelaskan kronologi atau lokasi detail…" /></Field>
          <div className="flex justify-end gap-2 border-t border-[#E3E5E8] pt-4">
            <Button variant="outline" onClick={() => setFormOpen(false)}>Batal</Button>
            <Button type="submit" variant="brand">Kirim Keluhan</Button>
          </div>
        </form>
      </Modal>

      <Drawer open={!!selected} onClose={() => setSelectedId(null)} title="Progres Keluhan">
        {selected && <ComplaintBody c={selected} branchName={branch?.name || ""} />}
      </Drawer>
    </div>
  );
}

function TenantAnnouncements({ state, actor, exec, tenant, onToast }) {
  const today = todayIso();
  const branch = state.properties.find((p) => p.id === tenant.property_id);
  const items = state.announcements
    .filter((a) => isAnnouncementVisibleToTenant(a, tenant, today))
    .sort((a, b) => b.publish_date.localeCompare(a.publish_date));

  return (
    <div className="animate-rise space-y-4">
      <PageHeader
        title="Pengumuman"
        description={`Menampilkan pengumuman 'Semua Cabang' dan khusus ${branch?.name || "cabang Anda"}.`}
      />
      {items.length === 0 ? (
        <Panel><EmptyState icon={Megaphone} title="Belum ada pengumuman untuk cabang Anda" /></Panel>
      ) : (
        <div className="space-y-3">
          {items.map((a) => {
            const isRead = a.read_by.includes(tenant.id);
            return (
              <article key={a.id} className={cn("rounded-xl border bg-white p-5", !isRead ? "border-[#E8602E] ring-1 ring-[#E8602E]/40" : "border-[#E3E5E8]")}>
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {!isRead && <Pill tone="orange">Baru</Pill>}
                    <Pill tone="navy">{a.target_scope === "all" ? "Semua Cabang" : `Khusus ${branch?.name}`}</Pill>
                    <Pill tone="gray">{ANN_CATEGORY[a.category]}</Pill>
                  </div>
                  <span className="text-[11.5px] text-[#5F6878]">{fmtDate(a.publish_date)}</span>
                </div>
                <h3 className="text-[15.5px] font-bold text-[#0F1E36]">{a.title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-slate-700 whitespace-pre-line">{a.body}</p>
                {!isRead && (
                  <div className="mt-3 pt-3 border-t border-[#E3E5E8]">
                    <Button size="sm" variant="outline" onClick={() => {
                      const res = exec((s) => domainService.markAnnouncementRead(s, actor, a.id));
                      if (res.ok) onToast("Ditandai sudah dibaca", "success");
                    }}>
                      <CheckCheck className="size-3.5" /> Tandai Dibaca
                    </Button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

function TenantProfile({ state, actor, exec, tenant, onToast }) {
  const branch = state.properties.find((p) => p.id === tenant.property_id);
  const [form, setForm] = useState({
    full_name: tenant.full_name,
    phone: tenant.phone,
    notify_whatsapp: tenant.notify_whatsapp,
    notify_email: tenant.notify_email,
  });

  return (
    <div className="animate-rise space-y-5">
      <PageHeader title="Profil Penghuni" description="Kelola kontak & preferensi pengingat tagihan Anda." />
      <Panel title="Data Diri">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const res = exec((s) => domainService.updateTenant(s, actor, tenant.id, form));
            if (res.ok) onToast("Profil berhasil diperbarui", "success");
            else onToast(res.message, "error");
          }}
          className="space-y-4 max-w-lg"
        >
          <Field label="Nama lengkap"><Input required value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} /></Field>
          <Field label="Email (terkunci)"><Input disabled value={tenant.email} /></Field>
          <Field label="Nomor WhatsApp"><Input required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></Field>
          <div className="space-y-2 rounded-lg bg-[#F7F7F4] p-3.5">
            <CheckboxRow checked={form.notify_whatsapp} onChange={(v) => setForm({ ...form, notify_whatsapp: v })} label="Terima pengingat tagihan lewat WhatsApp" />
            <CheckboxRow checked={form.notify_email} onChange={(v) => setForm({ ...form, notify_email: v })} label="Terima salinan pengingat & kuitansi lewat Email" />
          </div>
          <Button type="submit" variant="brand">Simpan Perubahan</Button>
        </form>
      </Panel>
      <Panel title="Penempatan Kos">
        <dl className="divide-y divide-[#E3E5E8]">
          <KV label="Cabang">{branch?.name}</KV>
          <KV label="Kamar">Kamar {tenant.room_number}</KV>
          <KV label="Tanggal Masuk">{fmtDate(tenant.move_in_date)}</KV>
          <KV label="Status"><StatusBadge kind="tenant" value={tenant.status} /></KV>
        </dl>
      </Panel>
    </div>
  );
}

function TenantShell({ state, actor, exec, section, navigate, navParams, onSwitchSurface, onSelectTenant, onReset, onToast }) {
  const tenant = state.tenants.find((t) => t.id === actor.tenant_id) || state.tenants.find((t) => t.status === "active");
  const branch = state.properties.find((p) => p.id === tenant?.property_id);

  const navItems = [
    { id: "home", label: "Beranda", icon: Home },
    { id: "bills", label: "Tagihan", icon: Receipt },
    { id: "complaints", label: "Keluhan", icon: MessageSquareWarning },
    { id: "announcements", label: "Info", icon: Megaphone },
    { id: "profile", label: "Profil", icon: UserRound },
  ];

  const renderView = () => {
    if (!tenant) return <EmptyState title="Penghuni tidak ditemukan" />;
    switch (section) {
      case "bills": return <TenantBills state={state} actor={actor} exec={exec} tenant={tenant} navParams={navParams} onToast={onToast} />;
      case "complaints": return <TenantComplaints state={state} actor={actor} exec={exec} tenant={tenant} onToast={onToast} />;
      case "announcements": return <TenantAnnouncements state={state} actor={actor} exec={exec} tenant={tenant} onToast={onToast} />;
      case "profile": return <TenantProfile key={tenant.id} state={state} actor={actor} exec={exec} tenant={tenant} onToast={onToast} />;
      default: return <TenantHome state={state} tenant={tenant} navigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F7F4] pb-20 md:pb-10">
      <RoleSwitchBar surface="tenant" actor={actor} state={state} onSwitch={onSwitchSurface} onSelectTenant={onSelectTenant} onReset={onReset} />

      <header className="sticky top-0 z-20 border-b border-[#E3E5E8] bg-white/95 backdrop-blur-md print:hidden">
        <div className="mx-auto flex h-16 max-w-[960px] items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <Logo compact />
            <div className="hidden h-6 w-px bg-[#E3E5E8] sm:block" />
            <div className="hidden min-w-0 sm:block">
              <p className="truncate text-[13px] font-bold text-[#0F1E36]">{branch?.name}</p>
              <p className="text-[11px] text-[#5F6878]">Kamar {tenant?.room_number}</p>
            </div>
          </div>

          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => navigate(id)}
                className={cn(
                  "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[13px] font-semibold cursor-pointer",
                  section === id ? "bg-[#FFF3ED] text-[#D24F1F]" : "text-slate-600 hover:bg-slate-100"
                )}
              >
                <Icon className="size-4" /> {label}
              </button>
            ))}
          </nav>

          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#0F1E36] text-[11px] font-bold text-white">
            {initials(tenant?.full_name)}
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-[960px] px-4 py-6 sm:px-6">
        {renderView()}
      </main>

      <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-[#E3E5E8] bg-white md:hidden print:hidden">
        {navItems.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => navigate(id)}
            className={cn("flex flex-col items-center justify-center gap-1 py-2.5 text-[10.5px] font-semibold cursor-pointer", section === id ? "text-[#E8602E]" : "text-slate-500")}
          >
            <Icon className="size-4" />
            <span>{label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}

/* ============================================================================
 * 11. ADMIN INTERNAL PORTAL (PROTECTED BY STRICT ROLE === "admin" GUARD)
 * ========================================================================== */

function AdminPortal({ state, actor, exec, onSwitchSurface, onReset, onToast }) {
  const [tab, setTab] = useState("requests");
  const [statusFilter, setStatusFilter] = useState("all");
  const [approveTarget, setApproveTarget] = useState(null);
  const [rejectTarget, setRejectTarget] = useState(null);
  const [quotaTarget, setQuotaTarget] = useState(null);

  const [approveForm, setApproveForm] = useState({ approved_room_limit: 80, approved_price: 119000, approved_expires_at: addDaysIso(todayIso(), 30), admin_note: "" });
  const [rejectNote, setRejectNote] = useState("");
  const [quotaForm, setQuotaForm] = useState({ custom_room_limit: 80, custom_price: 119000, custom_expires_at: addDaysIso(todayIso(), 30), custom_note: "" });

  // STRICT BACKEND-STYLE AUTHORIZATION GUARD
  if (!actor || actor.role !== "admin") {
    return (
      <div className="min-h-screen bg-[#F7F7F4]">
        <RoleSwitchBar surface="admin" actor={actor} state={state} onSwitch={onSwitchSurface} onReset={onReset} />
        <main className="mx-auto max-w-lg px-5 py-20 animate-rise">
          <div className="rounded-2xl border border-rose-200 bg-white p-8 text-center shadow-sm">
            <span className="mx-auto grid size-14 place-items-center rounded-full bg-rose-100 text-rose-600">
              <ShieldAlert className="size-7" />
            </span>
            <p className="mt-4 font-mono text-[11.5px] font-bold tracking-wider text-rose-600 uppercase">HTTP 403 · FORBIDDEN_ADMIN</p>
            <h1 className="mt-2 text-[22px] font-extrabold text-[#0F1E36]">Akses Ditolak</h1>
            <p className="mt-2 text-[13.5px] leading-relaxed text-[#5F6878]">
              Halaman <b>Admin Internal KOSTRACK</b> dipisahkan sepenuhnya dari akun pemilik dan penghuni. Sesi Anda saat ini adalah <b>{actor?.role || "guest"}</b> (<code>is_admin: false</code>).
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              <Button variant="default" onClick={() => onSwitchSurface("owner")}>Kembali ke Dasbor Pemilik</Button>
              <Button variant="brand" onClick={() => onSwitchSurface("admin")}>Masuk sebagai Admin Demo</Button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  const reqCheck = domainService.listCustomRequestsForAdmin(state, actor);
  const allReqs = reqCheck.ok ? reqCheck.data : [];
  const filteredReqs = statusFilter === "all" ? allReqs : allReqs.filter((r) => r.status === statusFilter);
  const adminEmails = state.notifications.filter((n) => n.audience === "admin" || n.kind.startsWith("custom_request_"));

  return (
    <div className="min-h-screen bg-[#F7F7F4]">
      <RoleSwitchBar surface="admin" actor={actor} state={state} onSwitch={onSwitchSurface} onReset={onReset} />

      <header className="border-b border-[#E3E5E8] bg-[#0B1526] text-white">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-5">
          <div className="flex items-center gap-3">
            <Logo tone="dark" compact />
            <Pill tone="orange">INTERNAL ADMIN</Pill>
          </div>
          <div className="flex items-center gap-2 text-[12.5px] text-slate-300">
            <ShieldCheck className="size-4 text-emerald-400" />
            <span className="hidden sm:inline">{actor.full_name} (<code>role: admin</code>)</span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1200px] px-5 py-7 animate-rise space-y-6">
        <PageHeader
          eyebrow="KOSTRACK Internal Operations"
          title="Panel Admin Internal"
          description="Kelola pengajuan Paket Custom (>50 kamar), atur batas & harga khusus per akun pemilik, dan pantau email notifikasi."
        />

        <div className="flex flex-wrap gap-2 border-b border-[#E3E5E8] pb-3">
          {[
            ["requests", `Pengajuan Paket Custom (${allReqs.length})`, Sparkles],
            ["owners", `Akun Pemilik & Kuota (${state.owners.length})`, Users],
            ["logs", `Log Email Internal (${adminEmails.length})`, Mail],
            ["tests", "Uji Kriteria", ClipboardCheck],
          ].map(([id, label, Icon]) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-[13px] font-semibold cursor-pointer",
                tab === id ? "bg-[#0F1E36] text-white" : "bg-white border border-[#E3E5E8] text-slate-600 hover:bg-slate-50"
              )}
            >
              <Icon className="size-4" /> {label}
            </button>
          ))}
        </div>

        {tab === "requests" && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-1.5">
              {[
                ["all", "Semua"],
                ["new", "Baru"],
                ["contacted", "Dihubungi"],
                ["approved", "Disetujui"],
                ["rejected", "Ditolak"],
              ].map(([k, lbl]) => (
                <button
                  key={k}
                  onClick={() => setStatusFilter(k)}
                  className={cn("rounded-md border px-3 py-1 text-[12px] font-semibold cursor-pointer", statusFilter === k ? "border-[#E8602E] bg-[#FFF3ED] text-[#D24F1F]" : "border-[#E3E5E8] bg-white text-slate-600")}
                >
                  {lbl}
                </button>
              ))}
            </div>

            {filteredReqs.length === 0 ? (
              <Panel><EmptyState icon={Sparkles} title="Tidak ada pengajuan dengan filter ini" /></Panel>
            ) : (
              <div className="space-y-3">
                {filteredReqs.map((r) => (
                  <article key={r.id} className="rounded-xl border border-[#E3E5E8] bg-white p-5">
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-[13px] font-bold text-[#0F1E36]">{r.code}</span>
                          <StatusBadge kind="custom_req" value={r.status} />
                          <span className="text-[11.5px] text-[#5F6878]">{fmtDateTime(r.created_at)}</span>
                        </div>
                        <h3 className="text-[16px] font-bold text-[#0F1E36]">{r.full_name}</h3>
                        <p className="text-[13px] text-[#5F6878]">
                          WA: <b>{r.whatsapp}</b> · Email: <b>{r.email}</b> · <b>{r.branch_count} cabang</b> · Estimasi <b>{r.estimated_rooms} kamar</b>
                        </p>
                        {r.notes && <p className="rounded-md bg-[#F7F7F4] px-3 py-2 text-[12.5px] text-slate-700">“{r.notes}”</p>}
                        {r.status === "approved" && (
                          <div className="rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-[12.5px] text-emerald-900">
                            <b>Disetujui:</b> maks. {r.approved_room_limit} kamar · {rupiah(r.approved_price)}/bulan · berlaku s/d {fmtDate(r.approved_expires_at)}
                          </div>
                        )}
                        {r.admin_note && <p className="text-[12px] text-[#5F6878]"><b>Catatan internal:</b> {r.admin_note}</p>}
                      </div>

                      <div className="flex flex-wrap gap-2 shrink-0">
                        {r.status === "new" && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              const res = exec((s) => domainService.adminUpdateCustomRequest(s, actor, r.id, "contacted"));
                              if (res.ok) onToast(`${r.code} ditandai Sudah Dihubungi`, "success");
                              else onToast(res.message, "error");
                            }}
                          >
                            <Phone className="size-3.5" /> Tandai Dihubungi
                          </Button>
                        )}
                        {(r.status === "new" || r.status === "contacted") && (
                          <>
                            <Button
                              size="sm"
                              variant="success"
                              onClick={() => {
                                setApproveTarget(r);
                                setApproveForm({
                                  approved_room_limit: Math.max(60, Math.ceil(r.estimated_rooms / 10) * 10),
                                  approved_price: 119000,
                                  approved_expires_at: addDaysIso(todayIso(), 30),
                                  admin_note: "Disetujui sesuai kesepakatan bersama.",
                                });
                              }}
                            >
                              <Check className="size-3.5" /> Setujui & Atur Kuota
                            </Button>
                            <Button size="sm" variant="destructive" onClick={() => { setRejectTarget(r); setRejectNote(""); }}>
                              <X className="size-3.5" /> Tolak
                            </Button>
                          </>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === "owners" && (
          <Panel bodyClassName="p-0 overflow-x-auto">
            <table className="w-full text-left text-[13px]">
              <thead className="border-b border-[#E3E5E8] bg-slate-50 text-[11.5px] font-semibold text-[#5F6878] uppercase">
                <tr>
                  <th className="px-4 py-3">Pemilik Kos</th>
                  <th className="px-4 py-3">Cabang</th>
                  <th className="px-4 py-3">Paket</th>
                  <th className="px-4 py-3">Kuota Kamar</th>
                  <th className="px-4 py-3">Berlaku s/d</th>
                  <th className="px-4 py-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E3E5E8]">
                {state.owners.map((o) => {
                  const q = getOwnerRoomQuota(state, o.user_id);
                  return (
                    <tr key={o.user_id}>
                      <td className="px-4 py-3">
                        <p className="font-bold text-[#0F1E36]">{o.full_name}</p>
                        <p className="text-[11.5px] text-[#5F6878]">{o.email} · {o.phone}</p>
                      </td>
                      <td className="px-4 py-3 tabular">{q.activeBranchCount} aktif / {q.archivedBranchCount} arsip</td>
                      <td className="px-4 py-3">
                        <Pill tone={q.isCustom ? "orange" : "navy"}>{q.planName}</Pill>
                      </td>
                      <td className="px-4 py-3 font-mono font-bold text-[#0F1E36]">{q.used} / {q.limit}</td>
                      <td className="px-4 py-3 text-[#5F6878]">{fmtDate(q.expiresAt)}</td>
                      <td className="px-4 py-3 text-right">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setQuotaTarget(o);
                            setQuotaForm({
                              custom_room_limit: Math.max(80, q.used + 20),
                              custom_price: q.isCustom ? q.price : 129000,
                              custom_expires_at: addDaysIso(todayIso(), 30),
                              custom_note: "Penyesuaian manual admin KOSTRACK",
                            });
                          }}
                        >
                          Atur Custom
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </Panel>
        )}

        {tab === "logs" && (
          <Panel bodyClassName="p-0 overflow-x-auto">
            <table className="w-full text-left text-[12.5px]">
              <thead className="border-b border-[#E3E5E8] bg-slate-50 text-[11px] font-semibold text-[#5F6878] uppercase">
                <tr>
                  <th className="px-4 py-2.5">Waktu</th>
                  <th className="px-4 py-2.5">Tujuan</th>
                  <th className="px-4 py-2.5">Subjek</th>
                  <th className="px-4 py-2.5">Isi</th>
                  <th className="px-4 py-2.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E3E5E8]">
                {adminEmails.map((n) => (
                  <tr key={n.id}>
                    <td className="px-4 py-2.5 whitespace-nowrap text-[#5F6878]">{fmtDateTime(n.created_at)}</td>
                    <td className="px-4 py-2.5 font-mono text-[11.5px]">{n.recipient}</td>
                    <td className="px-4 py-2.5 font-semibold text-[#0F1E36]">{n.title}</td>
                    <td className="px-4 py-2.5 text-slate-600">{n.message}</td>
                    <td className="px-4 py-2.5"><StatusBadge kind="notif" value={n.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Panel>
        )}

        {tab === "tests" && <CriteriaTests state={state} />}
      </main>

      {/* Approve Custom Request Modal */}
      <Modal open={!!approveTarget} onClose={() => setApproveTarget(null)} title={`Setujui Paket Custom · ${approveTarget?.code}`}>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const res = exec((s) => domainService.adminUpdateCustomRequest(s, actor, approveTarget.id, "approved", approveForm));
            if (!res.ok) { onToast(res.message, "error"); return; }
            onToast(`Paket Custom disetujui! Batas kamar ${approveTarget.full_name} langsung dinaikkan ke ${approveForm.approved_room_limit}.`, "success");
            setApproveTarget(null);
          }}
          className="space-y-4"
        >
          <p className="text-[13px] text-[#5F6878]">Pemilik: <b className="text-[#0F1E36]">{approveTarget?.full_name}</b> (estimasi {approveTarget?.estimated_rooms} kamar)</p>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Batas kamar (>50)"><Input type="number" min={51} required value={approveForm.approved_room_limit} onChange={(e) => setApproveForm({ ...approveForm, approved_room_limit: Number(e.target.value) })} /></Field>
            <Field label="Harga khusus / bulan (Rp)"><Input type="number" min={10000} step={1000} required value={approveForm.approved_price} onChange={(e) => setApproveForm({ ...approveForm, approved_price: Number(e.target.value) })} /></Field>
          </div>
          <Field label="Masa berlaku sampai"><Input type="date" required value={approveForm.approved_expires_at} onChange={(e) => setApproveForm({ ...approveForm, approved_expires_at: e.target.value })} /></Field>
          <Field label="Catatan kesepakatan"><Textarea rows={2} value={approveForm.admin_note} onChange={(e) => setApproveForm({ ...approveForm, admin_note: e.target.value })} /></Field>
          <div className="flex justify-end gap-2 border-t border-[#E3E5E8] pt-4">
            <Button variant="outline" onClick={() => setApproveTarget(null)}>Batal</Button>
            <Button type="submit" variant="success">Setujui & Aktifkan</Button>
          </div>
        </form>
      </Modal>

      {/* Reject Modal */}
      <Modal open={!!rejectTarget} onClose={() => setRejectTarget(null)} title={`Tolak Pengajuan · ${rejectTarget?.code}`} maxWidth="max-w-md">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const res = exec((s) => domainService.adminUpdateCustomRequest(s, actor, rejectTarget.id, "rejected", { admin_note: rejectNote }));
            if (!res.ok) { onToast(res.message, "error"); return; }
            onToast(`Pengajuan ${rejectTarget.code} ditolak`, "info");
            setRejectTarget(null);
          }}
          className="space-y-4"
        >
          <Field label="Alasan penolakan"><Textarea required rows={3} value={rejectNote} onChange={(e) => setRejectNote(e.target.value)} /></Field>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setRejectTarget(null)}>Batal</Button>
            <Button type="submit" variant="destructive">Tolak Pengajuan</Button>
          </div>
        </form>
      </Modal>

      {/* Direct Owner Custom Quota Modal */}
      <Modal open={!!quotaTarget} onClose={() => setQuotaTarget(null)} title={`Atur Paket Custom · ${quotaTarget?.full_name}`}>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const res = exec((s) => domainService.adminUpdateOwnerQuota(s, actor, quotaTarget.user_id, quotaForm));
            if (!res.ok) { onToast(res.message, "error"); return; }
            onToast(`Kuota Custom ${quotaTarget.full_name} diperbarui`, "success");
            setQuotaTarget(null);
          }}
          className="space-y-4"
        >
          <div className="grid grid-cols-2 gap-3">
            <Field label="Batas kamar (>50)"><Input type="number" min={51} required value={quotaForm.custom_room_limit} onChange={(e) => setQuotaForm({ ...quotaForm, custom_room_limit: Number(e.target.value) })} /></Field>
            <Field label="Harga / bulan (Rp)"><Input type="number" min={10000} step={1000} required value={quotaForm.custom_price} onChange={(e) => setQuotaForm({ ...quotaForm, custom_price: Number(e.target.value) })} /></Field>
          </div>
          <Field label="Berlaku s/d"><Input type="date" required value={quotaForm.custom_expires_at} onChange={(e) => setQuotaForm({ ...quotaForm, custom_expires_at: e.target.value })} /></Field>
          <Field label="Catatan"><Textarea rows={2} value={quotaForm.custom_note} onChange={(e) => setQuotaForm({ ...quotaForm, custom_note: e.target.value })} /></Field>
          <div className="flex justify-end gap-2 border-t border-[#E3E5E8] pt-4">
            <Button variant="outline" onClick={() => setQuotaTarget(null)}>Batal</Button>
            <Button type="submit" variant="brand">Simpan Kuota Custom</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

/* ============================================================================
 * 12. CUSTOM PLAN REQUEST MODAL (>50 KAMAR)
 * ========================================================================== */

function CustomRequestModal({ open, onClose, defaultValues = {}, onSubmit, onToast }) {
  const [form, setForm] = useState({
    full_name: "",
    whatsapp: "",
    email: "",
    branch_count: 2,
    estimated_rooms: 60,
    notes: "",
  });
  const [err, setErr] = useState("");
  const [submitted, setSubmitted] = useState(null);

  useEffect(() => {
    if (!open) return;
    setErr("");
    setSubmitted(null);
    setForm({
      full_name: defaultValues.full_name || "",
      whatsapp: defaultValues.whatsapp || "",
      email: defaultValues.email || "",
      branch_count: defaultValues.branch_count || 2,
      estimated_rooms: defaultValues.estimated_rooms || 60,
      notes: "",
    });
  }, [open, defaultValues]);

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Ajukan Paket Custom (>50 Kamar)"
      description="Tim internal KOSTRACK akan menghubungi Anda untuk menyepakati batas kamar dan harga khusus."
    >
      {submitted ? (
        <div className="space-y-4 text-center py-2">
          <div className="mx-auto grid size-14 place-items-center rounded-full bg-emerald-100 text-emerald-600">
            <CheckCircle2 className="size-8" />
          </div>
          <div>
            <h3 className="text-[18px] font-bold text-[#0F1E36]">Pengajuan Terkirim!</h3>
            <p className="mt-1 font-mono text-[13px] font-bold text-[#E8602E]">{submitted.code}</p>
            <p className="mt-2 text-[13px] text-[#5F6878]">
              Notifikasi email (simulasi) telah dicatat untuk <b>tim@kostrack.id</b>. Pantau statusnya di menu Langganan atau Panel Admin Internal.
            </p>
          </div>
          <Button variant="brand" onClick={onClose} className="w-full">Selesai</Button>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setErr("");
            const res = onSubmit?.(form);
            if (!res?.ok) {
              setErr(res?.message || "Gagal mengirim pengajuan.");
              return;
            }
            setSubmitted(res.data);
            onToast?.(`Pengajuan Paket Custom ${res.data.code} berhasil dikirim`, "success");
          }}
          className="grid gap-4 sm:grid-cols-2"
        >
          {err && (
            <div className="sm:col-span-2 rounded-md border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-[12.5px] font-medium text-rose-700">
              {err}
            </div>
          )}
          <Field label="Nama lengkap" className="sm:col-span-2">
            <Input required value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} placeholder="Nama Anda / pengelola" />
          </Field>
          <Field label="Nomor WhatsApp">
            <Input required value={form.whatsapp} onChange={(e) => setForm({ ...form, whatsapp: e.target.value })} placeholder="0812xxxxxxxx" />
          </Field>
          <Field label="Email">
            <Input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="anda@domain.com" />
          </Field>
          <Field label="Jumlah cabang">
            <Input required type="number" min={1} value={form.branch_count} onChange={(e) => setForm({ ...form, branch_count: Number(e.target.value) })} />
          </Field>
          <Field label="Perkiraan jumlah kamar (>50)" hint="Untuk ≤50 kamar, gunakan paket Premium">
            <Input required type="number" min={1} value={form.estimated_rooms} onChange={(e) => setForm({ ...form, estimated_rooms: Number(e.target.value) })} />
          </Field>
          <Field label="Catatan tambahan" className="sm:col-span-2">
            <Textarea rows={3} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Ceritakan rencana penambahan cabang atau kebutuhan laporan khusus…" />
          </Field>
          <div className="sm:col-span-2 flex justify-end gap-2 border-t border-[#E3E5E8] pt-4">
            <Button variant="outline" onClick={onClose}>Batal</Button>
            <Button type="submit" variant="brand">Kirim Pengajuan</Button>
          </div>
        </form>
      )}
    </Modal>
  );
}

/* ============================================================================
 * 13. MAIN APP COMPONENT
 * ========================================================================== */

export default function App() {
  const [state, setState] = useState(loadState);
  const stateRef = useRef(state);
  useEffect(() => { stateRef.current = state; }, [state]);

  const [surface, setSurface] = useState("owner");
  const [actor, setActor] = useState({ role: "owner", user_id: "user_owner_demo", owner_id: "user_owner_demo" });
  const [activeBranchId, setActiveBranchId] = useState("all");
  const [ownerSection, setOwnerSection] = useState("overview");
  const [tenantSection, setTenantSection] = useState("home");
  const [navParams, setNavParams] = useState({});
  const [toasts, setToasts] = useState([]);
  const [customModalOpen, setCustomModalOpen] = useState(false);
  const [customDefaults, setCustomDefaults] = useState({});

  useEffect(() => {
    const id = "kostrack-fonts";
    if (!document.getElementById(id)) {
      const link = document.createElement("link");
      link.id = id;
      link.rel = "stylesheet";
      link.href = "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap";
      document.head.appendChild(link);
    }
  }, []);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY_V2, JSON.stringify(state)); } catch { /* storage full or blocked: keep running */ }
  }, [state]);

  const showToast = useCallback((message, type = "info") => {
    const id = uid("toast");
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 4200);
  }, []);

  const dismissToast = useCallback((id) => setToasts((prev) => prev.filter((t) => t.id !== id)), []);

  const exec = useCallback((fn) => {
    const res = fn(stateRef.current);
    if (res.ok && res.state) {
      stateRef.current = res.state;
      setState(res.state);
    }
    return res;
  }, []);

  const navigateOwner = useCallback((section, params = {}) => {
    setOwnerSection(section);
    setNavParams(params);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const navigateTenant = useCallback((section, params = {}) => {
    setTenantSection(section);
    setNavParams(params);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleDemoSignIn = useCallback((targetRole) => {
    if (targetRole === "owner") {
      setActor({ role: "owner", user_id: "user_owner_demo", owner_id: "user_owner_demo" });
      setActiveBranchId("all");
      setOwnerSection("overview");
      setSurface("owner");
      showToast("Masuk sebagai Pemilik: Budi Santoso (2 cabang)", "success");
    } else if (targetRole === "tenant") {
      setActor({ role: "tenant", user_id: "user_tenant_demo", tenant_id: "t_rizky", owner_id: "user_owner_demo", property_id: "prop_1" });
      setTenantSection("home");
      setSurface("tenant");
      showToast("Masuk sebagai Penghuni: Rizky Pratama (Gubeng)", "success");
    } else if (targetRole === "admin") {
      setActor({ role: "admin", user_id: "user_admin_kostrack", full_name: "Tim Internal KOSTRACK" });
      setSurface("admin");
      showToast("Masuk sebagai Admin Internal KOSTRACK", "success");
    }
    window.scrollTo({ top: 0 });
  }, [showToast]);

  const handleSelectOwner = useCallback((ownerId) => {
    const o = stateRef.current.owners.find((x) => x.user_id === ownerId);
    if (!o) return;
    setActor({ role: "owner", user_id: o.user_id, owner_id: o.user_id });
    setActiveBranchId("all");
    setOwnerSection("overview");
    showToast(`Beralih akun pemilik: ${o.full_name} (data terisolasi)`, "info");
  }, [showToast]);

  const handleSelectTenant = useCallback((tenantId) => {
    const t = stateRef.current.tenants.find((x) => x.id === tenantId);
    if (!t) return;
    setActor({ role: "tenant", user_id: t.user_id || t.id, tenant_id: t.id, owner_id: t.owner_id, property_id: t.property_id });
    setTenantSection("home");
    showToast(`Beralih penghuni: ${t.full_name} (${getPropertyName(stateRef.current, t.property_id)})`, "info");
  }, [showToast]);

  const handleTryUnauthorizedAdmin = useCallback(() => {
    setSurface("admin");
    showToast("Menguji akses halaman Admin dengan sesi Pemilik (seharusnya 403 Ditolak)", "error");
  }, [showToast]);

  const handleOpenCustom = useCallback((defaults = {}) => {
    const curOwner = actor.role === "owner" ? stateRef.current.owners.find((o) => o.user_id === actor.owner_id) : null;
    setCustomDefaults({
      full_name: defaults.full_name || curOwner?.full_name || "",
      whatsapp: defaults.whatsapp || curOwner?.phone || "",
      email: defaults.email || curOwner?.email || "",
      branch_count: defaults.branch_count || 2,
      estimated_rooms: defaults.estimated_rooms || 60,
    });
    setCustomModalOpen(true);
  }, [actor]);

  const handleReset = useCallback(() => {
    const fresh = createSeedStateV2();
    stateRef.current = fresh;
    setState(fresh);
    localStorage.setItem(STORAGE_KEY_V2, JSON.stringify(fresh));
    setActor({ role: "owner", user_id: "user_owner_demo", owner_id: "user_owner_demo" });
    setActiveBranchId("all");
    setOwnerSection("overview");
    setSurface("owner");
    showToast("Data contoh V2 dikembalikan ke kondisi awal", "info");
  }, [showToast]);

  const renderSurface = () => {
    switch (surface) {
      case "landing":
        return (
          <LandingPage
            plans={state.plans}
            go={setSurface}
            onDemoSignIn={handleDemoSignIn}
            onOpenCustom={() => handleOpenCustom()}
          />
        );
      case "pricing":
        return <PricingPage plans={state.plans} go={setSurface} onDemoSignIn={handleDemoSignIn} onOpenCustom={() => handleOpenCustom()} />;
      case "login":
      case "register":
      case "forgot":
        return <AuthScreen mode={surface} go={setSurface} onDemoSignIn={handleDemoSignIn} onAuthSuccess={(m) => handleDemoSignIn(m === "admin" ? "admin" : "owner")} />;
      case "admin":
        return <AdminPortal state={state} actor={actor} exec={exec} onSwitchSurface={(t) => (t === "landing" ? setSurface("landing") : handleDemoSignIn(t))} onReset={handleReset} onToast={showToast} />;
      case "tenant":
        return <TenantShell state={state} actor={actor} exec={exec} section={tenantSection} navigate={navigateTenant} navParams={navParams} onSwitchSurface={(t) => (t === "landing" ? setSurface("landing") : handleDemoSignIn(t))} onSelectTenant={handleSelectTenant} onReset={handleReset} onToast={showToast} />;
      default:
        return <OwnerShell state={state} actor={actor} exec={exec} activeBranchId={activeBranchId} setActiveBranchId={setActiveBranchId} section={ownerSection} navigate={navigateOwner} navParams={navParams} onSwitchSurface={(t) => (t === "landing" ? setSurface("landing") : handleDemoSignIn(t))} onSelectOwner={handleSelectOwner} onTryUnauthorizedAdmin={handleTryUnauthorizedAdmin} onReset={handleReset} onToast={showToast} onOpenCustom={handleOpenCustom} />;
    }
  };

  return (
    <div className="kostrack-root min-h-screen bg-[#F7F7F4] text-[#1C2230]">
      <style>{`
        .kostrack-root { font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; -webkit-font-smoothing: antialiased; }
        .kostrack-root .font-mono { font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace; }
        .tabular { font-variant-numeric: tabular-nums; }
        @keyframes rise { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .animate-rise { animation: rise 0.36s cubic-bezier(0.22, 1, 0.36, 1) both; }
        @keyframes pulse-dot { 0%, 100% { opacity: 1; } 50% { opacity: 0.35; } }
        .animate-pulse-dot { animation: pulse-dot 1.6s ease-in-out infinite; }
        @keyframes scan-line { 0%, 100% { top: 10px; } 50% { top: calc(100% - 12px); } }
        .animate-scan { animation: scan-line 2.4s ease-in-out infinite; }
        @media print { body { background: #FFFFFF !important; } }
      `}</style>
      {renderSurface()}
      <CustomRequestModal
        open={customModalOpen}
        onClose={() => setCustomModalOpen(false)}
        defaultValues={customDefaults}
        onSubmit={(payload) => exec((s) => domainService.submitCustomRequest(s, actor, payload))}
        onToast={showToast}
      />
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}