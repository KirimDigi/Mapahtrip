export type StatusPengajuan =
  | 'Menunggu Verifikasi'
  | 'Sedang Diproses'
  | 'Apply Hari Ini'
  | 'Siap Ambil'
  | 'Selesai'
  | 'Ditolak';

export type KonsjenKota = 'Jakarta' | 'Surabaya' | 'Denpasar' | 'Medan' | 'Makassar';

export type StaffName =
  | 'Rizky'
  | 'Rizky Muhammad'
  | 'Nanami Kay'
  | 'Yulia'
  | 'Heru'
  | 'Latifah'
  | 'Ulla'
  | 'Admin'
  | 'Admin (Owner)';

export type PaketVisa = 'Reguler' | 'Premium' | 'TAC';

export interface BerkasChecklist {
  formVisa: boolean;
  ktp: boolean;
  ektln: boolean;
  coe: boolean;
  foto: boolean;
  pasporFisik: boolean;
  suratTugas?: boolean;
}

export interface Pengajuan {
  id: string;
  noPengajuan: string;
  namaPemohon: string;
  noPaspor: string;
  maskedPaspor: string;
  noTelp: string;
  konsjen: KonsjenKota;
  staffPic: StaffName;
  program: string;
  paket: PaketVisa;
  tglBerkasMasuk: string;
  tglApply: string;
  tglEstimasiSelesai: string;
  tglSelesai?: string;
  tglKirim?: string;
  status: StatusPengajuan;
  noResi?: string;
  affiliateCode?: string;
  dibayarPemohon: number;
  nominalKeluar: number;
  cashback: number;
  feeBersih: number;
  referralFee: number;
  berkas: BerkasChecklist;
  catatan?: string;
  alasanPenolakan?: string;
  createdAt?: string;
  fotoBase64?: string;
  fotoSizeKB?: number;
  fotoUrl?: string;
  uploadedDocs?: Record<string, { name: string; base64: string; sizeKB?: number; url?: string }>;
  statusPembayaran?: 'Lunas' | 'Menunggu Pembayaran';
  metodePembayaran?: string;
  tglBayarPemohon?: string;
  buktiBayarPemohon?: string;
  buktiBayarNama?: string;
  buktiBayarUrl?: string;
  accessKey?: string;
  payoutStatus?: 'Belum Ditransfer' | 'Berhasil Ditransfer';
  payoutTanggal?: string;
  payoutNoRef?: string;
  payoutBuktiUrl?: string;
  payoutBy?: string;
  payoutCatatan?: string;
  staffFee?: number;
  staffPayoutStatus?: 'Belum Ditransfer' | 'Berhasil Ditransfer';
  staffPayoutTanggal?: string;
  staffPayoutNoRef?: string;
  staffPayoutBuktiUrl?: string;
  staffPayoutBy?: string;
  staffPayoutCatatan?: string;
}

export interface AffiliatePayout {
  id: string;
  pengajuanId: string;
  noPengajuan: string;
  namaPemohon: string;
  affiliateCode: string;
  mitraNama: string;
  mitraBank: string;
  mitraRekening: string;
  mitraAtasNama: string;
  nominal: number;
  tanggalTransfer: string;
  waktuTransfer: string;
  noRef: string;
  buktiTransferUrl?: string;
  catatanOwner?: string;
  status: 'Berhasil Ditransfer';
  transferredBy: string;
}

export interface StaffPayoutRecord {
  id: string;
  pengajuanId: string;
  noPengajuan: string;
  namaPemohon: string;
  programVisa: string;
  staffNama: string;
  staffRole?: string;
  staffBank: string;
  staffRekening: string;
  staffAtasNama: string;
  staffNoWa?: string;
  nominal: number;
  tanggalTransfer: string;
  waktuTransfer: string;
  noRef: string;
  buktiTransferUrl?: string;
  catatanOwner?: string;
  status: 'Berhasil Ditransfer';
  transferredBy: string;
}

export interface KonsjenMaster {
  id: string;
  kota: KonsjenKota;
  lokasi: string;
  alamat?: string;
  staffPicDefault: StaffName;
  biayaKonsulat: number;
  estimasiHariKerja: number;
  statusOnline: boolean;
  totalApply?: number;
  totalSelesai?: number;
}

export interface StaffMaster {
  id: string;
  nama: string;
  inisial: string;
  username?: string;
  email?: string;
  noWa?: string;
  pin?: string;
  konsjenTugas: KonsjenKota[];
  role: string;
  avatarUrl?: string;
  aktif: boolean;
  bankName?: string;
  noRekening?: string;
  atasNamaRekening?: string;
  defaultFeePerPaspor?: number;
  alamat?: string;
}

export interface AffiliateMaster {
  code: string;
  namaAffiliate: string;
  jumlahPemohon: number;
  totalKomisi: number;
  status: 'Aktif' | 'Nonaktif';
}

export interface AffiliateUser {
  id: string;
  nama: string;
  email: string;
  noWa?: string;
  affiliateCode: string;
  kategori?: string;
  password?: string;
  createdAt: string;
  statusMitra?: string;
  lembaga?: string;
  alamat?: string;
  provinsi?: string;
  jenisIdentitas?: string;
  nomorIdentitas?: string;
  akunIg?: string;
  followerIg?: string;
  namaBank?: string;
  nomorRekening?: string;
  atasNamaRekening?: string;
  fotoDiri?: string;
  isProfileComplete?: boolean;
  totalBonus?: number;
  isDemo?: boolean;
}

export interface StaffFeedback {
  id: string;
  namaStaf: string;
  roleStaf: string;
  kategori?: 'Fitur Baru' | 'Kendala / Bug' | 'Alur Kerja JVAC' | 'Tampilan / UI' | 'Lainnya';
  judul?: string;
  pesan: string;
  tanggal: string;
  status: 'Baru' | 'Diproses' | 'Selesai';
  balasanOwner?: string;
  likes?: number;
  avatarUrl?: string;
}
