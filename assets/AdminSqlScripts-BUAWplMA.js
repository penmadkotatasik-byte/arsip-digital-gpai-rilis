import{c as U,r as p,j as a,S as w,q as P}from"./index-DCCxjEmQ.js";import{M as F,k as h}from"./documentTemplateUtils-LtzMitQa.js";import{P as X}from"./pemeriksaanAiSql-D-i5y_n7.js";import{A as m}from"./SKMTScanner-E6SXy8Xw.js";import{D as j,a as N}from"./shield-check-DmphW_TD.js";import{C as c}from"./circle-check-BlIBWDrt.js";import{C as A}from"./copy-tb4COl_j.js";import{C as x}from"./x-Cpo6-PhA.js";import{T as M}from"./terminal-CqttYDPD.js";import{C as O}from"./AdminDashboard-dONJbcgO.js";import{S as f}from"./search-CEB7mbEY.js";import{L as y}from"./layers-BgeiffUG.js";import{C as B}from"./code-xml-DnKKvxdY.js";import"./_commonjs-dynamic-modules-TDtrdbi3.js";/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W=[["path",{d:"M10 12.5 8 15l2 2.5",key:"1tg20x"}],["path",{d:"m14 12.5 2 2.5-2 2.5",key:"yinavb"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z",key:"1mlx9k"}]],v=U("file-code",W),s=[{id:"all-in-one-latest",partNumber:"MASTER SQL",title:"Paket Lengkap Seluruh Perubahan SQL Editor Terbaru (All-in-One)",subtitle:"Gabungan seluruh perubahan tabel, penambahan kolom baru, perbaikan error 42703, bucket storage, trigger sinkronisasi, dan indeks performa dalam satu skrip idempoten.",category:"GABUNGAN",badgeText:"DIREKOMENDASIKAN • SEMUA PERUBAHAN",badgeColor:"bg-emerald-100 text-emerald-800 border-emerald-300",updatedAtLabel:"Update Terbaru 2026",affectedObjects:["public.pegawai","public.potensi_gtk (pegawai_id langsung dari pegawai)","public.potensi_akademik (View)","public.akun_pegawai","public.entry_dokumen (status_verifikasi, alasan_penolakan, catatan_penolakan, wa_notified_at)","public.terlambat","public.progres","public.entry_sacnning","public.whatapp_settings (custom_template, template_entry_ditolak, template_terlambat_entry)","public.manajemen_dokumen_template","public.manajemen_dokumen_download (kode_unik, qr_payload)","public.manajemen_dokumen_qrcode (QR Code Unik 7 Karakter & Siap Scan Dokumen)","storage.buckets (potensi_gtk, potensi_akademik, foto_pegawai, template_dokumen)"],changeHighlights:["Memperbaiki error 42703 (column entry_dokumen.file_name does not exist) dan menambahkan kolom status_verifikasi, alasan_penolakan, catatan_penolakan, serta wa_notified_at pada tabel public.entry_dokumen.","Menghubungkan tabel potensi_gtk / potensi_akademik secara langsung ke ID pegawai pada tabel pegawai (kolom pegawai_id & no_akun) tanpa melalui tabel akun_pegawai (Manajerial GTK).","Menambahkan kolom custom_template, template_entry_ditolak (Template Hasil Verifikasi Upload Dokumen Entry Ditolak), & template_terlambat_entry beserta kebijakan RLS lengkap (SELECT, INSERT, UPDATE, DELETE) pada tabel public.whatapp_settings dan public.entry_dokumen.","Menambahkan tabel manajemen_dokumen_template, manajemen_dokumen_download, manajemen_dokumen_qrcode (dengan fungsi fn_generate_kode_unik_7(), trigger otomatis pegawai ber-NRG, backfill otomatis, & siap scan dokumen), serta bucket storage template_dokumen + RLS lengkap.","Menambahkan tabel akun_pegawai (10 kolom + foto & foto_path), trigger sinkronisasi delta otomatis, dan bucket foto_pegawai.","Menambahkan indeks B-Tree & GIN Trigram (pg_trgm) untuk mencegah statement timeout (57014) dan HTTP 503 pada Supabase."],fileName:"00_master_all_latest_changes_supabase.sql",sql:`-- =====================================================================================
-- MASTER SKRIP SQL EDITOR SUPABASE (ALL-IN-ONE) — E-ARSIP, POTENSI AKADEMIK & GTK
-- Aman dijalankan berulang kali (100% Idempotent / Non-Destructive Migration)
-- Cara pakai: Salin seluruh isi skrip ini -> Buka Supabase SQL Editor -> Paste -> Run
-- =====================================================================================

BEGIN;

-- 0. Aktifkan Ekstensi Pencarian Cepat (pg_trgm)
CREATE EXTENSION IF NOT EXISTS pg_trgm;

-- =====================================================================================
-- BAGIAN 1: PERBAIKAN TABEL entry_dokumen (FIX ERROR 42703, ALASAN PENOLAKAN & RLS)
-- =====================================================================================
ALTER TABLE public.entry_dokumen ADD COLUMN IF NOT EXISTS file_name TEXT;
ALTER TABLE public.entry_dokumen ADD COLUMN IF NOT EXISTS file_path TEXT;
ALTER TABLE public.entry_dokumen ADD COLUMN IF NOT EXISTS rekening_gaji TEXT;
ALTER TABLE public.entry_dokumen ADD COLUMN IF NOT EXISTS status_verifikasi TEXT DEFAULT 'Menunggu';
ALTER TABLE public.entry_dokumen ADD COLUMN IF NOT EXISTS catatan_penolakan TEXT;
ALTER TABLE public.entry_dokumen ADD COLUMN IF NOT EXISTS alasan_penolakan TEXT;
ALTER TABLE public.entry_dokumen ADD COLUMN IF NOT EXISTS wa_notified_at TIMESTAMPTZ;
ALTER TABLE public.entry_dokumen ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ DEFAULT NOW();
ALTER TABLE public.entry_dokumen ADD COLUMN IF NOT EXISTS link_update TEXT;
ALTER TABLE public.entry_dokumen ADD COLUMN IF NOT EXISTS link_drive TEXT;
ALTER TABLE public.entry_dokumen ADD COLUMN IF NOT EXISTS status_kepegawaian TEXT;
ALTER TABLE public.entry_dokumen ADD COLUMN IF NOT EXISTS ai_status TEXT;
ALTER TABLE public.entry_dokumen ADD COLUMN IF NOT EXISTS ai_skor INTEGER;
ALTER TABLE public.entry_dokumen ADD COLUMN IF NOT EXISTS ai_ringkasan TEXT;
ALTER TABLE public.entry_dokumen ADD COLUMN IF NOT EXISTS ai_alasan_penolakan TEXT;
ALTER TABLE public.entry_dokumen ADD COLUMN IF NOT EXISTS ai_kriteria JSONB;
ALTER TABLE public.entry_dokumen ADD COLUMN IF NOT EXISTS ai_hasil_lengkap JSONB;
ALTER TABLE public.entry_dokumen ADD COLUMN IF NOT EXISTS ai_model TEXT;
ALTER TABLE public.entry_dokumen ADD COLUMN IF NOT EXISTS ai_checked_at TIMESTAMPTZ;
CREATE INDEX IF NOT EXISTS idx_entry_dokumen_ai_status ON public.entry_dokumen (ai_status);
CREATE INDEX IF NOT EXISTS idx_entry_dokumen_ai_checked_at ON public.entry_dokumen (ai_checked_at DESC);

UPDATE public.entry_dokumen
SET alasan_penolakan = catatan_penolakan
WHERE alasan_penolakan IS NULL AND catatan_penolakan IS NOT NULL;

UPDATE public.entry_dokumen
SET catatan_penolakan = alasan_penolakan
WHERE catatan_penolakan IS NULL AND alasan_penolakan IS NOT NULL;

ALTER TABLE public.entry_dokumen ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public Select entry_dokumen" ON public.entry_dokumen;
CREATE POLICY "Public Select entry_dokumen" ON public.entry_dokumen FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Public Insert entry_dokumen" ON public.entry_dokumen;
CREATE POLICY "Public Insert entry_dokumen" ON public.entry_dokumen FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "Public Update entry_dokumen" ON public.entry_dokumen;
CREATE POLICY "Public Update entry_dokumen" ON public.entry_dokumen FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public Delete entry_dokumen" ON public.entry_dokumen;
CREATE POLICY "Public Delete entry_dokumen" ON public.entry_dokumen FOR DELETE TO anon, authenticated USING (true);

-- =====================================================================================
-- BAGIAN 2: TABEL pegawai (KOLOM STATUS POTENSI 5 TAHUN TERAKHIR)
-- =====================================================================================
ALTER TABLE public.pegawai ADD COLUMN IF NOT EXISTS pelatihan_5_tahun VARCHAR(10) DEFAULT NULL;
ALTER TABLE public.pegawai ADD COLUMN IF NOT EXISTS prestasi_5_tahun VARCHAR(10) DEFAULT NULL;

-- =====================================================================================
-- BAGIAN 3: TABEL potensi_gtk / potensi_akademik (LANGSUNG MENGAMBIL ID DARI TABEL pegawai)
-- =====================================================================================
CREATE TABLE IF NOT EXISTS public.potensi_gtk (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    pegawai_id VARCHAR(50),
    no_akun VARCHAR(50) NOT NULL,
    nrg VARCHAR(50) DEFAULT '-',
    nip VARCHAR(50) DEFAULT '-',
    nama_lengkap VARCHAR(255) NOT NULL,
    jenjang_sekolah VARCHAR(50) DEFAULT '-',
    nama_sekolah VARCHAR(255) DEFAULT '-',
    kategori VARCHAR(30) NOT NULL CHECK (kategori IN ('PELATIHAN', 'PRESTASI')),
    status_jawaban VARCHAR(10) NOT NULL DEFAULT 'YA' CHECK (status_jawaban IN ('YA', 'TIDAK')),
    jenis_pelatihan VARCHAR(100),
    nama_kegiatan TEXT,
    tanggal_mulai DATE,
    tanggal_berakhir DATE,
    tanggal_pelatihan_teks TEXT,
    panitia_pelaksana TEXT,
    tingkat_kejuaraan VARCHAR(100),
    keterangan_juara VARCHAR(255),
    nama_kejuaraan TEXT,
    panitia_penerbit TEXT,
    tanggal_pelaksanaan DATE,
    tanggal_pelaksanaan_teks TEXT,
    file_url TEXT DEFAULT '-',
    file_path TEXT,
    file_name TEXT,
    file_size_kb NUMERIC(10, 2) CHECK (file_size_kb IS NULL OR file_size_kb <= 200),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.potensi_gtk ADD COLUMN IF NOT EXISTS pegawai_id VARCHAR(50);
UPDATE public.potensi_gtk SET pegawai_id = no_akun WHERE pegawai_id IS NULL AND no_akun IS NOT NULL;
ALTER TABLE public.potensi_gtk ADD COLUMN IF NOT EXISTS status_jawaban VARCHAR(10) NOT NULL DEFAULT 'YA';
ALTER TABLE public.potensi_gtk DROP CONSTRAINT IF EXISTS potensi_gtk_status_jawaban_check;
ALTER TABLE public.potensi_gtk ADD CONSTRAINT potensi_gtk_status_jawaban_check CHECK (status_jawaban IN ('YA', 'TIDAK'));
ALTER TABLE public.potensi_gtk ALTER COLUMN file_url DROP NOT NULL;
ALTER TABLE public.potensi_gtk ALTER COLUMN file_url SET DEFAULT '-';

CREATE OR REPLACE VIEW public."Potensi_gtk" AS
SELECT * FROM public.potensi_gtk;

CREATE OR REPLACE VIEW public.potensi_akademik AS
SELECT * FROM public.potensi_gtk;

CREATE OR REPLACE FUNCTION public.fn_sync_identitas_potensi_gtk()
RETURNS TRIGGER AS $$
DECLARE
    v_peg RECORD;
    v_lookup_key TEXT;
BEGIN
    v_lookup_key := COALESCE(NULLIF(TRIM(NEW.pegawai_id), ''), NULLIF(TRIM(NEW.no_akun), ''));

    SELECT
        CAST(p.no_akun AS TEXT) AS ref_id,
        p.nrg,
        p.nip,
        p.nama_lengkap,
        p.jenjang_sekolah,
        p.nama_sekolah
    INTO v_peg
    FROM public.pegawai p
    WHERE CAST(p.no_akun AS TEXT) = v_lookup_key
    LIMIT 1;

    IF FOUND THEN
        NEW.pegawai_id := COALESCE(NULLIF(NEW.pegawai_id, ''), v_peg.ref_id);
        NEW.no_akun := COALESCE(NULLIF(NEW.no_akun, ''), v_peg.ref_id);
        NEW.nrg := COALESCE(NULLIF(v_peg.nrg, ''), NEW.nrg, '-');
        NEW.nip := COALESCE(NULLIF(v_peg.nip, ''), NEW.nip, '-');
        NEW.nama_lengkap := COALESCE(NULLIF(v_peg.nama_lengkap, ''), NEW.nama_lengkap, '-');
        NEW.jenjang_sekolah := COALESCE(NULLIF(v_peg.jenjang_sekolah, ''), NEW.jenjang_sekolah, '-');
        NEW.nama_sekolah := COALESCE(NULLIF(v_peg.nama_sekolah, ''), NEW.nama_sekolah, '-');
    ELSE
        NEW.pegawai_id := COALESCE(NULLIF(NEW.pegawai_id, ''), NEW.no_akun);
        NEW.no_akun := COALESCE(NULLIF(NEW.no_akun, ''), NEW.pegawai_id);
    END IF;

    NEW.status_jawaban := COALESCE(UPPER(NULLIF(NEW.status_jawaban, '')), 'YA');

    IF NEW.kategori = 'PELATIHAN' THEN
        UPDATE public.pegawai
        SET pelatihan_5_tahun = NEW.status_jawaban
        WHERE CAST(no_akun AS TEXT) = COALESCE(NEW.pegawai_id, NEW.no_akun);
    ELSIF NEW.kategori = 'PRESTASI' THEN
        UPDATE public.pegawai
        SET prestasi_5_tahun = NEW.status_jawaban
        WHERE CAST(no_akun AS TEXT) = COALESCE(NEW.pegawai_id, NEW.no_akun);
    END IF;

    NEW.updated_at := NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS trg_sync_identitas_potensi_gtk ON public.potensi_gtk;
CREATE TRIGGER trg_sync_identitas_potensi_gtk
BEFORE INSERT OR UPDATE ON public.potensi_gtk
FOR EACH ROW
EXECUTE FUNCTION public.fn_sync_identitas_potensi_gtk();

DROP VIEW IF EXISTS public.v_potensi_gtk_lengkap;
CREATE VIEW public.v_potensi_gtk_lengkap AS
SELECT
    pg.id,
    COALESCE(pg.pegawai_id, pg.no_akun) AS pegawai_id,
    pg.no_akun,
    COALESCE(pg.nrg, p.nrg, '-') AS nrg,
    COALESCE(pg.nip, p.nip, '-') AS nip,
    COALESCE(pg.nama_lengkap, p.nama_lengkap, '-') AS nama_lengkap,
    p.jenis_kelamin,
    p.status_pegawai,
    p.golongan,
    COALESCE(pg.jenjang_sekolah, p.jenjang_sekolah, '-') AS jenjang_sekolah,
    COALESCE(pg.nama_sekolah, p.nama_sekolah, '-') AS nama_sekolah,
    pg.kategori,
    COALESCE(pg.status_jawaban, 'YA') AS status_jawaban,
    p.pelatihan_5_tahun,
    p.prestasi_5_tahun,
    pg.jenis_pelatihan,
    pg.nama_kegiatan,
    pg.tanggal_mulai,
    pg.tanggal_berakhir,
    pg.tanggal_pelatihan_teks,
    pg.panitia_pelaksana,
    pg.tingkat_kejuaraan,
    pg.keterangan_juara,
    pg.nama_kejuaraan,
    pg.panitia_penerbit,
    pg.tanggal_pelaksanaan,
    pg.tanggal_pelaksanaan_teks,
    pg.file_url,
    pg.file_path,
    pg.file_name,
    pg.file_size_kb,
    pg.created_at,
    pg.updated_at
FROM public.potensi_gtk pg
LEFT JOIN public.pegawai p
  ON CAST(p.no_akun AS TEXT) = COALESCE(NULLIF(pg.pegawai_id, ''), CAST(pg.no_akun AS TEXT));

ALTER TABLE public.potensi_gtk ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "potensi_gtk_select_policy" ON public.potensi_gtk;
CREATE POLICY "potensi_gtk_select_policy" ON public.potensi_gtk FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "potensi_gtk_insert_policy" ON public.potensi_gtk;
CREATE POLICY "potensi_gtk_insert_policy" ON public.potensi_gtk FOR INSERT TO anon, authenticated WITH CHECK (status_jawaban IN ('YA', 'TIDAK'));

DROP POLICY IF EXISTS "potensi_gtk_update_policy" ON public.potensi_gtk;
CREATE POLICY "potensi_gtk_update_policy" ON public.potensi_gtk FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (status_jawaban IN ('YA', 'TIDAK'));

DROP POLICY IF EXISTS "potensi_gtk_delete_policy" ON public.potensi_gtk;
CREATE POLICY "potensi_gtk_delete_policy" ON public.potensi_gtk FOR DELETE TO anon, authenticated USING (true);

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES
  ('potensi_gtk', 'potensi_gtk', true, 204800, ARRAY['application/pdf']),
  ('potensi_akademik', 'potensi_akademik', true, 204800, ARRAY['application/pdf'])
ON CONFLICT (id) DO UPDATE
SET public = true, file_size_limit = 204800, allowed_mime_types = ARRAY['application/pdf'];

DROP POLICY IF EXISTS "Public Select Bukti Potensi GTK" ON storage.objects;
CREATE POLICY "Public Select Bukti Potensi GTK" ON storage.objects FOR SELECT TO anon, authenticated USING (bucket_id IN ('potensi_gtk', 'potensi_akademik'));

DROP POLICY IF EXISTS "Public Insert Bukti Potensi GTK" ON storage.objects;
CREATE POLICY "Public Insert Bukti Potensi GTK" ON storage.objects FOR INSERT TO anon, authenticated WITH CHECK (bucket_id IN ('potensi_gtk', 'potensi_akademik'));

DROP POLICY IF EXISTS "Public Update Bukti Potensi GTK" ON storage.objects;
CREATE POLICY "Public Update Bukti Potensi GTK" ON storage.objects FOR UPDATE TO anon, authenticated USING (bucket_id IN ('potensi_gtk', 'potensi_akademik'));

DROP POLICY IF EXISTS "Public Delete Bukti Potensi GTK" ON storage.objects;
CREATE POLICY "Public Delete Bukti Potensi GTK" ON storage.objects FOR DELETE TO anon, authenticated USING (bucket_id IN ('potensi_gtk', 'potensi_akademik'));

-- =====================================================================================
-- BAGIAN 4: TABEL akun_pegawai, TRIGGER DELTA & STORAGE BUCKET foto_pegawai
-- =====================================================================================
CREATE TABLE IF NOT EXISTS public.akun_pegawai (
    id BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
    no_akun TEXT UNIQUE NOT NULL,
    nrg TEXT,
    nip TEXT,
    nama_lengkap TEXT NOT NULL,
    jenis_kelamin TEXT,
    status_pegawai TEXT,
    golongan TEXT,
    jenjang_sekolah TEXT,
    nama_sekolah TEXT,
    foto TEXT,
    foto_path TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.akun_pegawai ADD COLUMN IF NOT EXISTS foto TEXT;
ALTER TABLE public.akun_pegawai ADD COLUMN IF NOT EXISTS foto_path TEXT;
ALTER TABLE public.akun_pegawai ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ DEFAULT NOW();

CREATE OR REPLACE FUNCTION public.sync_pegawai_to_akun_pegawai()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF (TG_OP = 'INSERT') OR (TG_OP = 'UPDATE') THEN
    INSERT INTO public.akun_pegawai (
      no_akun, nrg, nip, nama_lengkap, jenis_kelamin,
      status_pegawai, golongan, jenjang_sekolah, nama_sekolah, updated_at
    ) VALUES (
      NEW.no_akun,
      COALESCE(NEW.nrg, '-'),
      COALESCE(NEW.nip, '-'),
      COALESCE(NEW.nama_lengkap, NEW.no_akun),
      COALESCE(NEW.jenis_kelamin, '-'),
      COALESCE(NEW.status_pegawai, '-'),
      COALESCE(NEW.golongan, '-'),
      COALESCE(NEW.jenjang_sekolah, '-'),
      COALESCE(NEW.nama_sekolah, '-'),
      NOW()
    )
    ON CONFLICT (no_akun) DO UPDATE SET
      nrg = EXCLUDED.nrg,
      nip = EXCLUDED.nip,
      nama_lengkap = EXCLUDED.nama_lengkap,
      jenis_kelamin = EXCLUDED.jenis_kelamin,
      status_pegawai = EXCLUDED.status_pegawai,
      golongan = EXCLUDED.golongan,
      jenjang_sekolah = EXCLUDED.jenjang_sekolah,
      nama_sekolah = EXCLUDED.nama_sekolah,
      updated_at = NOW()
    WHERE
      public.akun_pegawai.nrg IS DISTINCT FROM EXCLUDED.nrg OR
      public.akun_pegawai.nip IS DISTINCT FROM EXCLUDED.nip OR
      public.akun_pegawai.nama_lengkap IS DISTINCT FROM EXCLUDED.nama_lengkap OR
      public.akun_pegawai.jenis_kelamin IS DISTINCT FROM EXCLUDED.jenis_kelamin OR
      public.akun_pegawai.status_pegawai IS DISTINCT FROM EXCLUDED.status_pegawai OR
      public.akun_pegawai.golongan IS DISTINCT FROM EXCLUDED.golongan OR
      public.akun_pegawai.jenjang_sekolah IS DISTINCT FROM EXCLUDED.jenjang_sekolah OR
      public.akun_pegawai.nama_sekolah IS DISTINCT FROM EXCLUDED.nama_sekolah;
    RETURN NEW;
  ELSIF (TG_OP = 'DELETE') THEN
    DELETE FROM public.akun_pegawai WHERE no_akun = OLD.no_akun;
    RETURN OLD;
  END IF;
  RETURN NULL;
END;
$$;

DROP TRIGGER IF EXISTS trg_sync_pegawai_to_akun ON public.pegawai;
DROP TRIGGER IF EXISTS trg_sync_pegawai_to_akun_ins_del ON public.pegawai;
CREATE TRIGGER trg_sync_pegawai_to_akun_ins_del
AFTER INSERT OR DELETE ON public.pegawai
FOR EACH ROW EXECUTE FUNCTION public.sync_pegawai_to_akun_pegawai();

DROP TRIGGER IF EXISTS trg_sync_pegawai_to_akun_upd ON public.pegawai;
CREATE TRIGGER trg_sync_pegawai_to_akun_upd
AFTER UPDATE ON public.pegawai
FOR EACH ROW
WHEN (
  OLD.no_akun IS DISTINCT FROM NEW.no_akun OR
  OLD.nrg IS DISTINCT FROM NEW.nrg OR
  OLD.nip IS DISTINCT FROM NEW.nip OR
  OLD.nama_lengkap IS DISTINCT FROM NEW.nama_lengkap OR
  OLD.jenis_kelamin IS DISTINCT FROM NEW.jenis_kelamin OR
  OLD.status_pegawai IS DISTINCT FROM NEW.status_pegawai OR
  OLD.golongan IS DISTINCT FROM NEW.golongan OR
  OLD.jenjang_sekolah IS DISTINCT FROM NEW.jenjang_sekolah OR
  OLD.nama_sekolah IS DISTINCT FROM NEW.nama_sekolah
)
EXECUTE FUNCTION public.sync_pegawai_to_akun_pegawai();

ALTER TABLE public.akun_pegawai ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public read akun_pegawai" ON public.akun_pegawai;
CREATE POLICY "Allow public read akun_pegawai" ON public.akun_pegawai FOR SELECT TO public USING (true);

DROP POLICY IF EXISTS "Allow public insert akun_pegawai" ON public.akun_pegawai;
CREATE POLICY "Allow public insert akun_pegawai" ON public.akun_pegawai FOR INSERT TO public WITH CHECK (true);

DROP POLICY IF EXISTS "Allow public update akun_pegawai" ON public.akun_pegawai;
CREATE POLICY "Allow public update akun_pegawai" ON public.akun_pegawai FOR UPDATE TO public USING (true);

DROP POLICY IF EXISTS "Allow public delete akun_pegawai" ON public.akun_pegawai;
CREATE POLICY "Allow public delete akun_pegawai" ON public.akun_pegawai FOR DELETE TO public USING (true);

INSERT INTO storage.buckets (id, name, public)
VALUES ('foto_pegawai', 'foto_pegawai', true)
ON CONFLICT (id) DO UPDATE SET public = true;

DROP POLICY IF EXISTS "Public Select foto_pegawai" ON storage.objects;
CREATE POLICY "Public Select foto_pegawai" ON storage.objects FOR SELECT TO public USING (bucket_id = 'foto_pegawai');

DROP POLICY IF EXISTS "Public Insert foto_pegawai" ON storage.objects;
CREATE POLICY "Public Insert foto_pegawai" ON storage.objects FOR INSERT TO public WITH CHECK (bucket_id = 'foto_pegawai');

DROP POLICY IF EXISTS "Public Update foto_pegawai" ON storage.objects;
CREATE POLICY "Public Update foto_pegawai" ON storage.objects FOR UPDATE TO public USING (bucket_id = 'foto_pegawai');

DROP POLICY IF EXISTS "Public Delete foto_pegawai" ON storage.objects;
CREATE POLICY "Public Delete foto_pegawai" ON storage.objects FOR DELETE TO public USING (bucket_id = 'foto_pegawai');

-- =====================================================================================
-- BAGIAN 5: INDEKS PERFORMA DATABASE (ANTI TIMEOUT 57014 & HTTP 503)
-- =====================================================================================
CREATE INDEX IF NOT EXISTS idx_pegawai_nama_lengkap ON public.pegawai (nama_lengkap);
CREATE INDEX IF NOT EXISTS idx_pegawai_nama_trgm ON public.pegawai USING gin (nama_lengkap gin_trgm_ops);
CREATE INDEX IF NOT EXISTS idx_pegawai_jenjang_sekolah ON public.pegawai (jenjang_sekolah);
CREATE INDEX IF NOT EXISTS idx_pegawai_status_pegawai ON public.pegawai (status_pegawai);
CREATE INDEX IF NOT EXISTS idx_pegawai_nama_sekolah ON public.pegawai (nama_sekolah);
CREATE INDEX IF NOT EXISTS idx_pegawai_nrg ON public.pegawai (nrg) WHERE nrg IS NOT NULL AND nrg <> '';
CREATE INDEX IF NOT EXISTS idx_pegawai_nip ON public.pegawai (nip) WHERE nip IS NOT NULL AND nip <> '';
CREATE INDEX IF NOT EXISTS idx_pegawai_jenjang_status ON public.pegawai (jenjang_sekolah, status_pegawai);

CREATE UNIQUE INDEX IF NOT EXISTS idx_akun_pegawai_no_akun ON public.akun_pegawai (no_akun);
CREATE INDEX IF NOT EXISTS idx_akun_pegawai_jenjang ON public.akun_pegawai (jenjang_sekolah);
CREATE INDEX IF NOT EXISTS idx_akun_pegawai_nama ON public.akun_pegawai (nama_lengkap);

CREATE INDEX IF NOT EXISTS idx_potensi_gtk_pegawai_id ON public.potensi_gtk (pegawai_id);
CREATE INDEX IF NOT EXISTS idx_potensi_gtk_no_akun ON public.potensi_gtk (no_akun);
CREATE INDEX IF NOT EXISTS idx_potensi_gtk_kategori_created ON public.potensi_gtk (kategori, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_entry_dokumen_periode_no_akun ON public.entry_dokumen (periode, no_akun);
CREATE INDEX IF NOT EXISTS idx_entry_dokumen_no_akun_created ON public.entry_dokumen (no_akun, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_entry_dokumen_status_periode ON public.entry_dokumen (status_verifikasi, periode);

-- =====================================================================================
-- BAGIAN 6: CUSTOM TEMPLATE PESAN WHATSAPP & DATA ENTRY DITOLAK + RLS (public.whatapp_settings)
-- =====================================================================================
CREATE TABLE IF NOT EXISTS public.whatapp_settings (
    id INTEGER PRIMARY KEY DEFAULT 1,
    api_token TEXT,
    sender_number TEXT,
    group_id TEXT,
    whatsapp_group TEXT,
    custom_template TEXT,
    template_belum_entry TEXT,
    template_verval_disetujui TEXT,
    template_verval_ditolak TEXT,
    template_entry_ditolak TEXT,
    template_grup_broadcast TEXT,
    template_terlambat_entry TEXT,
    auto_send_on_verval BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL,
    CONSTRAINT single_row CHECK (id = 1)
);

ALTER TABLE public.whatapp_settings ADD COLUMN IF NOT EXISTS custom_template TEXT;
ALTER TABLE public.whatapp_settings ADD COLUMN IF NOT EXISTS template_belum_entry TEXT;
ALTER TABLE public.whatapp_settings ADD COLUMN IF NOT EXISTS template_verval_disetujui TEXT;
ALTER TABLE public.whatapp_settings ADD COLUMN IF NOT EXISTS template_verval_ditolak TEXT;
ALTER TABLE public.whatapp_settings ADD COLUMN IF NOT EXISTS template_entry_ditolak TEXT;
ALTER TABLE public.whatapp_settings ADD COLUMN IF NOT EXISTS template_grup_broadcast TEXT;
ALTER TABLE public.whatapp_settings ADD COLUMN IF NOT EXISTS template_terlambat_entry TEXT;
ALTER TABLE public.whatapp_settings ADD COLUMN IF NOT EXISTS whatsapp_group TEXT;
ALTER TABLE public.whatapp_settings ADD COLUMN IF NOT EXISTS group_id TEXT;
ALTER TABLE public.whatapp_settings ADD COLUMN IF NOT EXISTS sender_number TEXT;
ALTER TABLE public.whatapp_settings ADD COLUMN IF NOT EXISTS api_token TEXT;
ALTER TABLE public.whatapp_settings ADD COLUMN IF NOT EXISTS auto_send_on_verval BOOLEAN DEFAULT FALSE;
ALTER TABLE public.whatapp_settings ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL;

ALTER TABLE public.whatapp_settings ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow read for all users" ON public.whatapp_settings;
DROP POLICY IF EXISTS "Allow update for all users" ON public.whatapp_settings;
DROP POLICY IF EXISTS "Allow insert for all users" ON public.whatapp_settings;
DROP POLICY IF EXISTS "Allow delete for all users" ON public.whatapp_settings;

CREATE POLICY "Allow read for all users" ON public.whatapp_settings FOR SELECT TO public USING (true);
CREATE POLICY "Allow update for all users" ON public.whatapp_settings FOR UPDATE TO public USING (true) WITH CHECK (true);
CREATE POLICY "Allow insert for all users" ON public.whatapp_settings FOR INSERT TO public WITH CHECK (true);
CREATE POLICY "Allow delete for all users" ON public.whatapp_settings FOR DELETE TO public USING (true);

-- =====================================================================================
-- BAGIAN 7: MANAJEMEN DOKUMEN (TEMPLATE DOCX, SETTING TARGET USER, LIST BYNAME & RLS)
-- =====================================================================================
CREATE TABLE IF NOT EXISTS public.manajemen_dokumen_template (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    judul_dokumen TEXT NOT NULL,
    deskripsi TEXT DEFAULT '',
    file_name TEXT NOT NULL,
    file_path TEXT,
    file_url TEXT,
    file_base64 TEXT,
    file_size_kb NUMERIC(10, 2) DEFAULT 0,
    detected_tags JSONB DEFAULT '[]'::jsonb,
    tag_mappings JSONB DEFAULT '{}'::jsonb,
    paper_size TEXT NOT NULL DEFAULT 'A4' CHECK (paper_size IN ('A4', 'F4', 'LETTER', 'LEGAL')),
    paper_orientation TEXT NOT NULL DEFAULT 'portrait' CHECK (paper_orientation IN ('portrait', 'landscape')),
    allow_docx BOOLEAN NOT NULL DEFAULT TRUE,
    allow_pdf BOOLEAN NOT NULL DEFAULT TRUE,
    is_active BOOLEAN NOT NULL DEFAULT FALSE,
    target_mode TEXT NOT NULL DEFAULT 'ALL' CHECK (target_mode IN ('ALL', 'JENJANG', 'KECAMATAN', 'JENIS_TPG')),
    target_jenjang JSONB DEFAULT '[]'::jsonb,
    target_kecamatan JSONB DEFAULT '[]'::jsonb,
    target_jenis_tpg JSONB DEFAULT '[]'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

ALTER TABLE public.manajemen_dokumen_template ADD COLUMN IF NOT EXISTS deskripsi TEXT DEFAULT '';
ALTER TABLE public.manajemen_dokumen_template ADD COLUMN IF NOT EXISTS file_path TEXT;
ALTER TABLE public.manajemen_dokumen_template ADD COLUMN IF NOT EXISTS file_url TEXT;
ALTER TABLE public.manajemen_dokumen_template ADD COLUMN IF NOT EXISTS file_base64 TEXT;
ALTER TABLE public.manajemen_dokumen_template ADD COLUMN IF NOT EXISTS file_size_kb NUMERIC(10, 2) DEFAULT 0;
ALTER TABLE public.manajemen_dokumen_template ADD COLUMN IF NOT EXISTS detected_tags JSONB DEFAULT '[]'::jsonb;
ALTER TABLE public.manajemen_dokumen_template ADD COLUMN IF NOT EXISTS tag_mappings JSONB DEFAULT '{}'::jsonb;
ALTER TABLE public.manajemen_dokumen_template ADD COLUMN IF NOT EXISTS paper_size TEXT NOT NULL DEFAULT 'A4';
ALTER TABLE public.manajemen_dokumen_template ADD COLUMN IF NOT EXISTS paper_orientation TEXT NOT NULL DEFAULT 'portrait';
ALTER TABLE public.manajemen_dokumen_template ADD COLUMN IF NOT EXISTS allow_docx BOOLEAN NOT NULL DEFAULT TRUE;
ALTER TABLE public.manajemen_dokumen_template ADD COLUMN IF NOT EXISTS allow_pdf BOOLEAN NOT NULL DEFAULT TRUE;
ALTER TABLE public.manajemen_dokumen_template ADD COLUMN IF NOT EXISTS is_active BOOLEAN NOT NULL DEFAULT FALSE;
ALTER TABLE public.manajemen_dokumen_template ADD COLUMN IF NOT EXISTS target_mode TEXT NOT NULL DEFAULT 'ALL';
ALTER TABLE public.manajemen_dokumen_template ADD COLUMN IF NOT EXISTS target_jenjang JSONB DEFAULT '[]'::jsonb;
ALTER TABLE public.manajemen_dokumen_template ADD COLUMN IF NOT EXISTS target_kecamatan JSONB DEFAULT '[]'::jsonb;
ALTER TABLE public.manajemen_dokumen_template ADD COLUMN IF NOT EXISTS target_jenis_tpg JSONB DEFAULT '[]'::jsonb;
ALTER TABLE public.manajemen_dokumen_template ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL;

CREATE TABLE IF NOT EXISTS public.manajemen_dokumen_download (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    template_id UUID REFERENCES public.manajemen_dokumen_template(id) ON DELETE CASCADE,
    judul_dokumen TEXT NOT NULL,
    no_akun TEXT NOT NULL,
    nama_lengkap TEXT NOT NULL,
    nrg TEXT DEFAULT '-',
    nip TEXT DEFAULT '-',
    nuptk TEXT DEFAULT '-',
    status_pegawai TEXT DEFAULT '-',
    jenis_tpg TEXT DEFAULT '-',
    golongan TEXT DEFAULT '-',
    jenjang_sekolah TEXT DEFAULT '-',
    nama_sekolah TEXT DEFAULT '-',
    kecamatan_sekolah TEXT DEFAULT '-',
    file_format TEXT NOT NULL CHECK (file_format IN ('DOCX', 'PDF')),
    kode_unik VARCHAR(7),
    qr_payload TEXT,
    downloaded_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

ALTER TABLE public.manajemen_dokumen_download ADD COLUMN IF NOT EXISTS kode_unik VARCHAR(7);
ALTER TABLE public.manajemen_dokumen_download ADD COLUMN IF NOT EXISTS qr_payload TEXT;

-- =====================================================================================
-- BAGIAN 8: TABEL KHUSUS QR CODE UNIK PEGAWAI BER-NRG (SIAP SCAN DOKUMEN) & RLS
-- =====================================================================================
CREATE TABLE IF NOT EXISTS public.manajemen_dokumen_qrcode (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    no_akun TEXT NOT NULL UNIQUE,
    nrg TEXT NOT NULL DEFAULT '-',
    nip TEXT DEFAULT '-',
    nuptk TEXT DEFAULT '-',
    nama_lengkap TEXT NOT NULL,
    status_pegawai TEXT DEFAULT '-',
    jenis_tpg TEXT DEFAULT '-',
    golongan TEXT DEFAULT '-',
    jenjang_sekolah TEXT DEFAULT '-',
    nama_sekolah TEXT DEFAULT '-',
    kecamatan_sekolah TEXT DEFAULT '-',
    kode_unik VARCHAR(7) NOT NULL UNIQUE CHECK (char_length(kode_unik) = 7),
    qr_payload TEXT NOT NULL UNIQUE,
    status_validasi TEXT NOT NULL DEFAULT 'AKTIF' CHECK (status_validasi IN ('AKTIF', 'NONAKTIF', 'TERVERIFIKASI')),
    scan_count INTEGER NOT NULL DEFAULT 0,
    last_scanned_at TIMESTAMPTZ,
    last_scanned_by TEXT,
    last_template_id UUID,
    last_judul_dokumen TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE OR REPLACE FUNCTION public.fn_generate_kode_unik_7()
RETURNS VARCHAR(7)
LANGUAGE plpgsql
AS $$
DECLARE
    v_upper TEXT := 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    v_lower TEXT := 'abcdefghijklmnopqrstuvwxyz';
    v_digit TEXT := '123456789';
    v_sym   TEXT := '@#%&*!$?';
    v_all   TEXT := 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz123456789@#%&*!$?';
    v_chars TEXT[];
    v_code  TEXT;
    v_i     INT;
    v_j     INT;
    v_tmp   TEXT;
    v_tries INT := 0;
BEGIN
    LOOP
        v_tries := v_tries + 1;
        v_chars := ARRAY[
            substr(v_upper, 1 + floor(random() * length(v_upper))::int, 1),
            substr(v_lower, 1 + floor(random() * length(v_lower))::int, 1),
            substr(v_digit, 1 + floor(random() * length(v_digit))::int, 1),
            substr(v_sym,   1 + floor(random() * length(v_sym))::int, 1),
            substr(v_all,   1 + floor(random() * length(v_all))::int, 1),
            substr(v_all,   1 + floor(random() * length(v_all))::int, 1),
            substr(v_all,   1 + floor(random() * length(v_all))::int, 1)
        ];

        FOR v_i IN REVERSE 7..2 LOOP
            v_j := 1 + floor(random() * v_i)::int;
            v_tmp := v_chars[v_i];
            v_chars[v_i] := v_chars[v_j];
            v_chars[v_j] := v_tmp;
        END LOOP;

        v_code := array_to_string(v_chars, '');

        IF NOT EXISTS (SELECT 1 FROM public.manajemen_dokumen_qrcode WHERE kode_unik = v_code) THEN
            RETURN v_code::VARCHAR(7);
        END IF;

        IF v_tries > 100 THEN
            RAISE EXCEPTION 'Gagal membuat kode unik 7 karakter yang belum terpakai.';
        END IF;
    END LOOP;
END;
$$;

CREATE OR REPLACE FUNCTION public.fn_auto_assign_qrcode_pegawai_nrg()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_no_akun TEXT;
    v_nrg TEXT;
    v_kode VARCHAR(7);
    v_jenis_tpg TEXT;
BEGIN
    v_no_akun := TRIM(COALESCE(CAST(NEW.no_akun AS TEXT), ''));
    v_nrg := TRIM(COALESCE(CAST(NEW.nrg AS TEXT), ''));

    IF v_no_akun <> '' AND v_nrg <> '' AND LOWER(v_nrg) NOT IN ('-', '0', 'null', 'undefined') THEN
        v_jenis_tpg := CASE
            WHEN UPPER(COALESCE(NEW.status_pegawai, '')) LIKE '%PARUH WAKTU%' OR UPPER(COALESCE(NEW.golongan, '')) LIKE '%PARUH WAKTU%' THEN 'PARUH WAKTU'
            WHEN UPPER(COALESCE(NEW.status_pegawai, '')) = 'PNS' OR (UPPER(COALESCE(NEW.status_pegawai, '')) LIKE '%PNS%' AND UPPER(COALESCE(NEW.status_pegawai, '')) NOT LIKE '%NON%') THEN 'PNS'
            WHEN UPPER(COALESCE(NEW.status_pegawai, '')) LIKE '%PPPK%' OR UPPER(COALESCE(NEW.status_pegawai, '')) LIKE '%P3K%' THEN 'PPPK'
            ELSE 'NON ASN'
        END;

        IF NOT EXISTS (SELECT 1 FROM public.manajemen_dokumen_qrcode WHERE no_akun = v_no_akun) THEN
            v_kode := public.fn_generate_kode_unik_7();
            INSERT INTO public.manajemen_dokumen_qrcode (
                no_akun, nrg, nip, nuptk, nama_lengkap, status_pegawai, jenis_tpg,
                golongan, jenjang_sekolah, nama_sekolah, kecamatan_sekolah,
                kode_unik, qr_payload, status_validasi, updated_at
            ) VALUES (
                v_no_akun,
                v_nrg,
                COALESCE(NULLIF(TRIM(CAST(NEW.nip AS TEXT)), ''), '-'),
                COALESCE(NULLIF(TRIM(CAST(NEW.nuptk AS TEXT)), ''), '-'),
                COALESCE(NULLIF(TRIM(NEW.nama_lengkap), ''), v_no_akun),
                COALESCE(NULLIF(TRIM(NEW.status_pegawai), ''), '-'),
                v_jenis_tpg,
                COALESCE(NULLIF(TRIM(NEW.golongan), ''), '-'),
                COALESCE(NULLIF(TRIM(NEW.jenjang_sekolah), ''), '-'),
                COALESCE(NULLIF(TRIM(NEW.nama_sekolah), ''), '-'),
                COALESCE(NULLIF(TRIM(NEW.kecamatan_sekolah), ''), '-'),
                v_kode,
                v_no_akun || '-' || v_kode,
                'AKTIF',
                NOW()
            )
            ON CONFLICT (no_akun) DO NOTHING;
        ELSE
            UPDATE public.manajemen_dokumen_qrcode
            SET nrg = v_nrg,
                nip = COALESCE(NULLIF(TRIM(CAST(NEW.nip AS TEXT)), ''), nip),
                nuptk = COALESCE(NULLIF(TRIM(CAST(NEW.nuptk AS TEXT)), ''), nuptk),
                nama_lengkap = COALESCE(NULLIF(TRIM(NEW.nama_lengkap), ''), nama_lengkap),
                status_pegawai = COALESCE(NULLIF(TRIM(NEW.status_pegawai), ''), status_pegawai),
                jenis_tpg = v_jenis_tpg,
                golongan = COALESCE(NULLIF(TRIM(NEW.golongan), ''), golongan),
                jenjang_sekolah = COALESCE(NULLIF(TRIM(NEW.jenjang_sekolah), ''), jenjang_sekolah),
                nama_sekolah = COALESCE(NULLIF(TRIM(NEW.nama_sekolah), ''), nama_sekolah),
                kecamatan_sekolah = COALESCE(NULLIF(TRIM(NEW.kecamatan_sekolah), ''), kecamatan_sekolah),
                updated_at = NOW()
            WHERE no_akun = v_no_akun;
        END IF;
    END IF;

    RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_auto_qrcode_pegawai_nrg ON public.pegawai;
CREATE TRIGGER trg_auto_qrcode_pegawai_nrg
AFTER INSERT OR UPDATE OF nrg, no_akun, nama_lengkap, nama_sekolah, jenjang_sekolah, kecamatan_sekolah, status_pegawai, golongan
ON public.pegawai
FOR EACH ROW
EXECUTE FUNCTION public.fn_auto_assign_qrcode_pegawai_nrg();

DO $$
DECLARE
    r RECORD;
    v_kode VARCHAR(7);
    v_jenis_tpg TEXT;
BEGIN
    FOR r IN
        SELECT
            TRIM(CAST(p.no_akun AS TEXT)) AS no_akun,
            TRIM(CAST(p.nrg AS TEXT)) AS nrg,
            COALESCE(NULLIF(TRIM(CAST(p.nip AS TEXT)), ''), '-') AS nip,
            COALESCE(NULLIF(TRIM(CAST(p.nuptk AS TEXT)), ''), '-') AS nuptk,
            COALESCE(NULLIF(TRIM(p.nama_lengkap), ''), TRIM(CAST(p.no_akun AS TEXT))) AS nama_lengkap,
            COALESCE(NULLIF(TRIM(p.status_pegawai), ''), '-') AS status_pegawai,
            COALESCE(NULLIF(TRIM(p.golongan), ''), '-') AS golongan,
            COALESCE(NULLIF(TRIM(p.jenjang_sekolah), ''), '-') AS jenjang_sekolah,
            COALESCE(NULLIF(TRIM(p.nama_sekolah), ''), '-') AS nama_sekolah,
            COALESCE(NULLIF(TRIM(p.kecamatan_sekolah), ''), '-') AS kecamatan_sekolah
        FROM public.pegawai p
        WHERE p.no_akun IS NOT NULL
          AND TRIM(CAST(p.no_akun AS TEXT)) <> ''
          AND p.nrg IS NOT NULL
          AND TRIM(CAST(p.nrg AS TEXT)) NOT IN ('', '-', '0', 'null', 'NULL')
          AND NOT EXISTS (
              SELECT 1 FROM public.manajemen_dokumen_qrcode q
              WHERE q.no_akun = TRIM(CAST(p.no_akun AS TEXT))
          )
    LOOP
        v_kode := public.fn_generate_kode_unik_7();
        v_jenis_tpg := CASE
            WHEN UPPER(r.status_pegawai) LIKE '%PARUH WAKTU%' OR UPPER(r.golongan) LIKE '%PARUH WAKTU%' THEN 'PARUH WAKTU'
            WHEN UPPER(r.status_pegawai) = 'PNS' OR (UPPER(r.status_pegawai) LIKE '%PNS%' AND UPPER(r.status_pegawai) NOT LIKE '%NON%') THEN 'PNS'
            WHEN UPPER(r.status_pegawai) LIKE '%PPPK%' OR UPPER(r.status_pegawai) LIKE '%P3K%' THEN 'PPPK'
            ELSE 'NON ASN'
        END;

        INSERT INTO public.manajemen_dokumen_qrcode (
            no_akun, nrg, nip, nuptk, nama_lengkap, status_pegawai, jenis_tpg,
            golongan, jenjang_sekolah, nama_sekolah, kecamatan_sekolah,
            kode_unik, qr_payload, status_validasi
        ) VALUES (
            r.no_akun, r.nrg, r.nip, r.nuptk, r.nama_lengkap, r.status_pegawai, v_jenis_tpg,
            r.golongan, r.jenjang_sekolah, r.nama_sekolah, r.kecamatan_sekolah,
            v_kode, r.no_akun || '-' || v_kode, 'AKTIF'
        )
        ON CONFLICT (no_akun) DO NOTHING;
    END LOOP;
END;
$$;

CREATE INDEX IF NOT EXISTS idx_manajemen_dokumen_template_active ON public.manajemen_dokumen_template (is_active, target_mode);
CREATE INDEX IF NOT EXISTS idx_manajemen_dokumen_download_template ON public.manajemen_dokumen_download (template_id, downloaded_at DESC);
CREATE INDEX IF NOT EXISTS idx_manajemen_dokumen_download_no_akun ON public.manajemen_dokumen_download (no_akun, downloaded_at DESC);
CREATE INDEX IF NOT EXISTS idx_manajemen_dokumen_download_downloaded_at ON public.manajemen_dokumen_download (downloaded_at DESC);
CREATE UNIQUE INDEX IF NOT EXISTS idx_manajemen_dokumen_qrcode_no_akun ON public.manajemen_dokumen_qrcode (no_akun);
CREATE UNIQUE INDEX IF NOT EXISTS idx_manajemen_dokumen_qrcode_kode_unik ON public.manajemen_dokumen_qrcode (kode_unik);
CREATE UNIQUE INDEX IF NOT EXISTS idx_manajemen_dokumen_qrcode_payload ON public.manajemen_dokumen_qrcode (qr_payload);
CREATE INDEX IF NOT EXISTS idx_manajemen_dokumen_qrcode_nrg ON public.manajemen_dokumen_qrcode (nrg);
CREATE INDEX IF NOT EXISTS idx_manajemen_dokumen_qrcode_status ON public.manajemen_dokumen_qrcode (status_validasi);

ALTER TABLE public.manajemen_dokumen_template ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public Select manajemen_dokumen_template" ON public.manajemen_dokumen_template;
CREATE POLICY "Public Select manajemen_dokumen_template" ON public.manajemen_dokumen_template FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "Public Insert manajemen_dokumen_template" ON public.manajemen_dokumen_template;
CREATE POLICY "Public Insert manajemen_dokumen_template" ON public.manajemen_dokumen_template FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "Public Update manajemen_dokumen_template" ON public.manajemen_dokumen_template;
CREATE POLICY "Public Update manajemen_dokumen_template" ON public.manajemen_dokumen_template FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "Public Delete manajemen_dokumen_template" ON public.manajemen_dokumen_template;
CREATE POLICY "Public Delete manajemen_dokumen_template" ON public.manajemen_dokumen_template FOR DELETE TO anon, authenticated USING (true);

ALTER TABLE public.manajemen_dokumen_download ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public Select manajemen_dokumen_download" ON public.manajemen_dokumen_download;
CREATE POLICY "Public Select manajemen_dokumen_download" ON public.manajemen_dokumen_download FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "Public Insert manajemen_dokumen_download" ON public.manajemen_dokumen_download;
CREATE POLICY "Public Insert manajemen_dokumen_download" ON public.manajemen_dokumen_download FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "Public Update manajemen_dokumen_download" ON public.manajemen_dokumen_download;
CREATE POLICY "Public Update manajemen_dokumen_download" ON public.manajemen_dokumen_download FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "Public Delete manajemen_dokumen_download" ON public.manajemen_dokumen_download;
CREATE POLICY "Public Delete manajemen_dokumen_download" ON public.manajemen_dokumen_download FOR DELETE TO anon, authenticated USING (true);

ALTER TABLE public.manajemen_dokumen_qrcode ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public Select manajemen_dokumen_qrcode" ON public.manajemen_dokumen_qrcode;
CREATE POLICY "Public Select manajemen_dokumen_qrcode" ON public.manajemen_dokumen_qrcode FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "Public Insert manajemen_dokumen_qrcode" ON public.manajemen_dokumen_qrcode;
CREATE POLICY "Public Insert manajemen_dokumen_qrcode" ON public.manajemen_dokumen_qrcode FOR INSERT TO anon, authenticated WITH CHECK (char_length(kode_unik) = 7);
DROP POLICY IF EXISTS "Public Update manajemen_dokumen_qrcode" ON public.manajemen_dokumen_qrcode;
CREATE POLICY "Public Update manajemen_dokumen_qrcode" ON public.manajemen_dokumen_qrcode FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (char_length(kode_unik) = 7);
DROP POLICY IF EXISTS "Public Delete manajemen_dokumen_qrcode" ON public.manajemen_dokumen_qrcode;
CREATE POLICY "Public Delete manajemen_dokumen_qrcode" ON public.manajemen_dokumen_qrcode FOR DELETE TO anon, authenticated USING (true);

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
    'template_dokumen',
    'template_dokumen',
    true,
    5242880,
    ARRAY[
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/msword',
      'application/octet-stream'
    ]
)
ON CONFLICT (id) DO UPDATE
SET public = true,
    file_size_limit = 5242880;

DROP POLICY IF EXISTS "Public Select template_dokumen" ON storage.objects;
CREATE POLICY "Public Select template_dokumen" ON storage.objects FOR SELECT TO anon, authenticated USING (bucket_id = 'template_dokumen');
DROP POLICY IF EXISTS "Public Insert template_dokumen" ON storage.objects;
CREATE POLICY "Public Insert template_dokumen" ON storage.objects FOR INSERT TO anon, authenticated WITH CHECK (bucket_id = 'template_dokumen');
DROP POLICY IF EXISTS "Public Update template_dokumen" ON storage.objects;
CREATE POLICY "Public Update template_dokumen" ON storage.objects FOR UPDATE TO anon, authenticated USING (bucket_id = 'template_dokumen');
DROP POLICY IF EXISTS "Public Delete template_dokumen" ON storage.objects;
CREATE POLICY "Public Delete template_dokumen" ON storage.objects FOR DELETE TO anon, authenticated USING (bucket_id = 'template_dokumen');

COMMIT;

ANALYZE public.pegawai;
ANALYZE public.akun_pegawai;
ANALYZE public.potensi_gtk;
ANALYZE public.entry_dokumen;
ANALYZE public.manajemen_dokumen_template;
ANALYZE public.manajemen_dokumen_download;
ANALYZE public.manajemen_dokumen_qrcode;
NOTIFY pgrst, 'reload schema';
`},{id:"fix-entry-dokumen-42703",partNumber:"BAGIAN 1",title:"Perbaikan Tabel entry_dokumen (Fix Error 42703, Alasan Penolakan Entry & RLS)",subtitle:"Menambahkan kolom file_name, file_path, rekening_gaji, status_verifikasi, catatan_penolakan, alasan_penolakan, wa_notified_at, dan link_update pada tabel entry_dokumen beserta kebijakan RLS.",category:"PERBAIKAN_KOLOM",badgeText:"PERBAIKAN ERROR 42703 & DATA ENTRY DITOLAK",badgeColor:"bg-rose-100 text-rose-800 border-rose-300",updatedAtLabel:"Wajib untuk Verifikasi & Alasan Penolakan Entry",affectedObjects:["public.entry_dokumen (file_name, file_path, rekening_gaji, status_verifikasi, catatan_penolakan, alasan_penolakan, wa_notified_at)","idx_entry_dokumen_periode_no_akun","idx_entry_dokumen_status_periode"],changeHighlights:["Mengatasi error PostgreSQL 42703: column entry_dokumen.file_name does not exist pada halaman Entry User dan Dabel Data.","Menambahkan kolom status_verifikasi, catatan_penolakan, alasan_penolakan, dan wa_notified_at untuk menyimpan hasil verifikasi upload dokumen entry yang ditolak beserta alasan penolakannya di database.","Menambahkan composite index (periode, no_akun) dan (status_verifikasi, periode) serta kebijakan RLS lengkap agar penyimpanan alasan penolakan hasil entry berjalan instan."],fileName:"01_fix_entry_dokumen_columns.sql",sql:`-- =====================================================================================
-- BAGIAN 1: PERBAIKAN TABEL entry_dokumen (FIX ERROR 42703, ALASAN PENOLAKAN & RLS)
-- Jalankan skrip ini di Supabase SQL Editor untuk memastikan seluruh kolom entry_dokumen lengkap
-- =====================================================================================

-- 1. Tambahkan kolom-kolom terbaru pada tabel entry_dokumen jika belum ada
ALTER TABLE public.entry_dokumen ADD COLUMN IF NOT EXISTS file_name TEXT;
ALTER TABLE public.entry_dokumen ADD COLUMN IF NOT EXISTS file_path TEXT;
ALTER TABLE public.entry_dokumen ADD COLUMN IF NOT EXISTS rekening_gaji TEXT;
ALTER TABLE public.entry_dokumen ADD COLUMN IF NOT EXISTS status_verifikasi TEXT DEFAULT 'Menunggu';
ALTER TABLE public.entry_dokumen ADD COLUMN IF NOT EXISTS catatan_penolakan TEXT;
ALTER TABLE public.entry_dokumen ADD COLUMN IF NOT EXISTS alasan_penolakan TEXT;
ALTER TABLE public.entry_dokumen ADD COLUMN IF NOT EXISTS wa_notified_at TIMESTAMPTZ;
ALTER TABLE public.entry_dokumen ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ DEFAULT NOW();
ALTER TABLE public.entry_dokumen ADD COLUMN IF NOT EXISTS link_update TEXT;
ALTER TABLE public.entry_dokumen ADD COLUMN IF NOT EXISTS link_drive TEXT;
ALTER TABLE public.entry_dokumen ADD COLUMN IF NOT EXISTS status_kepegawaian TEXT;

-- Sinkronisasi catatan_penolakan <-> alasan_penolakan
UPDATE public.entry_dokumen
SET alasan_penolakan = catatan_penolakan
WHERE alasan_penolakan IS NULL AND catatan_penolakan IS NOT NULL;

UPDATE public.entry_dokumen
SET catatan_penolakan = alasan_penolakan
WHERE catatan_penolakan IS NULL AND alasan_penolakan IS NOT NULL;

-- 2. Buat indeks komposit untuk mempercepat filter periode, status penolakan, dan pengecekan dabel data
CREATE INDEX IF NOT EXISTS idx_entry_dokumen_periode_no_akun
  ON public.entry_dokumen (periode, no_akun);

CREATE INDEX IF NOT EXISTS idx_entry_dokumen_no_akun_created
  ON public.entry_dokumen (no_akun, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_entry_dokumen_status_periode
  ON public.entry_dokumen (status_verifikasi, periode);

-- 3. Pastikan Row Level Security (RLS) aktif dan kebijakan akses tersedia
ALTER TABLE public.entry_dokumen ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public Select entry_dokumen" ON public.entry_dokumen;
CREATE POLICY "Public Select entry_dokumen"
  ON public.entry_dokumen FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Public Insert entry_dokumen" ON public.entry_dokumen;
CREATE POLICY "Public Insert entry_dokumen"
  ON public.entry_dokumen FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "Public Update entry_dokumen" ON public.entry_dokumen;
CREATE POLICY "Public Update entry_dokumen"
  ON public.entry_dokumen FOR UPDATE
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

DROP POLICY IF EXISTS "Public Delete entry_dokumen" ON public.entry_dokumen;
CREATE POLICY "Public Delete entry_dokumen"
  ON public.entry_dokumen FOR DELETE
  TO anon, authenticated
  USING (true);

ANALYZE public.entry_dokumen;
`},{id:"potensi-gtk-and-storage",partNumber:"BAGIAN 2",title:"Tabel potensi_gtk / potensi_akademik (ID Langsung dari Tabel pegawai) & Storage Bukti PDF",subtitle:"Skrip pembuatan tabel potensi_gtk & view potensi_akademik yang mengambil pegawai_id langsung dari tabel pegawai (tanpa melalui akun_pegawai / Manajerial GTK), kolom pelatihan_5_tahun & prestasi_5_tahun, serta bucket storage potensi_gtk.",category:"FITUR_BARU",badgeText:"HALAMAN POTENSI AKADEMIK (GTK)",badgeColor:"bg-indigo-100 text-indigo-800 border-indigo-300",updatedAtLabel:"Relasi Langsung Tabel pegawai",affectedObjects:["public.potensi_gtk (pegawai_id, no_akun)","public.potensi_akademik (View)",'public."Potensi_gtk" (View)',"public.v_potensi_gtk_lengkap (View Tanpa akun_pegawai)","public.pegawai (pelatihan_5_tahun, prestasi_5_tahun)","storage.buckets (potensi_gtk, potensi_akademik)"],changeHighlights:["Mengambil pegawai_id dan identitas langsung dari tabel pegawai (tanpa melalui tabel Manajerial GTK / akun_pegawai).","Menyimpan hasil input Pelatihan (Workshop, Diklat, Seminar) & Prestasi (Kabupaten/Kota, Provinsi, Nasional, Internasional) serta jawaban YA/TIDAK.","Menyediakan bucket storage potensi_gtk & potensi_akademik khusus file PDF maksimal 200 KB (204.800 bytes) lengkap dengan RLS."],fileName:"02_potensi_gtk_table_rls_storage.sql",sql:`-- =====================================================================================
-- BAGIAN 2: TABEL "potensi_gtk" / "potensi_akademik" (RELASI LANGSUNG TABEL PEGAWAI)
-- Mengambil ID Pegawai langsung dari tabel public.pegawai tanpa melalui akun_pegawai
-- Lengkap dengan Kolom Penyimpanan Status Jawaban "YA" dan "TIDAK" (5 Tahun Terakhir)
-- =====================================================================================

-- 1. Buat Tabel Utama potensi_gtk (Mengambil ID Pegawai langsung dari tabel pegawai)
CREATE TABLE IF NOT EXISTS public.potensi_gtk (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    pegawai_id VARCHAR(50),
    no_akun VARCHAR(50) NOT NULL,
    nrg VARCHAR(50) DEFAULT '-',
    nip VARCHAR(50) DEFAULT '-',
    nama_lengkap VARCHAR(255) NOT NULL,
    jenjang_sekolah VARCHAR(50) DEFAULT '-',
    nama_sekolah VARCHAR(255) DEFAULT '-',
    kategori VARCHAR(30) NOT NULL CHECK (kategori IN ('PELATIHAN', 'PRESTASI')),
    status_jawaban VARCHAR(10) NOT NULL DEFAULT 'YA' CHECK (status_jawaban IN ('YA', 'TIDAK')),

    -- Atribut Khusus Peningkatan Kompetensi / Pelatihan Pegawai
    jenis_pelatihan VARCHAR(100), -- Workshop, Diklat, Seminar
    nama_kegiatan TEXT,           -- Capitalize Each Word Otomatis
    tanggal_mulai DATE,
    tanggal_berakhir DATE,
    tanggal_pelatihan_teks TEXT,  -- Format Indonesia: Mulai tanggal s.d. Berakhir tanggal
    panitia_pelaksana TEXT,

    -- Atribut Khusus Prestasi Pegawai
    tingkat_kejuaraan VARCHAR(100), -- Kabupaten/Kota, Provinsi, Nasional, Internasional
    keterangan_juara VARCHAR(255),  -- Juara ke...
    nama_kejuaraan TEXT,
    panitia_penerbit TEXT,
    tanggal_pelaksanaan DATE,
    tanggal_pelaksanaan_teks TEXT,  -- Format Indonesia

    -- Atribut File Bukti PDF (Maksimal 200 KB; bernilai '-' jika status_jawaban = 'TIDAK')
    file_url TEXT DEFAULT '-',
    file_path TEXT,
    file_name TEXT,
    file_size_kb NUMERIC(10, 2) CHECK (file_size_kb IS NULL OR file_size_kb <= 200),

    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 1.b. Migrasi Otomatis Kolom pegawai_id & status_jawaban (YA / TIDAK) untuk Tabel yang Sudah Ada
ALTER TABLE public.potensi_gtk
ADD COLUMN IF NOT EXISTS pegawai_id VARCHAR(50);

UPDATE public.potensi_gtk
SET pegawai_id = no_akun
WHERE pegawai_id IS NULL AND no_akun IS NOT NULL;

ALTER TABLE public.potensi_gtk
ADD COLUMN IF NOT EXISTS status_jawaban VARCHAR(10) NOT NULL DEFAULT 'YA';

ALTER TABLE public.potensi_gtk
DROP CONSTRAINT IF EXISTS potensi_gtk_status_jawaban_check;

ALTER TABLE public.potensi_gtk
ADD CONSTRAINT potensi_gtk_status_jawaban_check CHECK (status_jawaban IN ('YA', 'TIDAK'));

ALTER TABLE public.potensi_gtk
ALTER COLUMN file_url DROP NOT NULL;

ALTER TABLE public.potensi_gtk
ALTER COLUMN file_url SET DEFAULT '-';

-- Tambahkan juga kolom status Ya/Tidak pada tabel pegawai agar terkoneksi dua arah secara langsung
ALTER TABLE public.pegawai
ADD COLUMN IF NOT EXISTS pelatihan_5_tahun VARCHAR(10) DEFAULT NULL,
ADD COLUMN IF NOT EXISTS prestasi_5_tahun VARCHAR(10) DEFAULT NULL;

-- Buat View Alias "Potensi_gtk" & "potensi_akademik"
CREATE OR REPLACE VIEW public."Potensi_gtk" AS
SELECT * FROM public.potensi_gtk;

CREATE OR REPLACE VIEW public.potensi_akademik AS
SELECT * FROM public.potensi_gtk;

-- 2. Buat Index untuk Koneksi Langsung ke Tabel pegawai & Performa Pencarian Cepat
CREATE INDEX IF NOT EXISTS idx_potensi_gtk_pegawai_id ON public.potensi_gtk(pegawai_id);
CREATE INDEX IF NOT EXISTS idx_potensi_gtk_no_akun ON public.potensi_gtk(no_akun);
CREATE INDEX IF NOT EXISTS idx_potensi_gtk_kategori ON public.potensi_gtk(kategori);
CREATE INDEX IF NOT EXISTS idx_potensi_gtk_status_jawaban ON public.potensi_gtk(status_jawaban);
CREATE INDEX IF NOT EXISTS idx_potensi_gtk_nama ON public.potensi_gtk(nama_lengkap);
CREATE INDEX IF NOT EXISTS idx_potensi_gtk_jenjang ON public.potensi_gtk(jenjang_sekolah);
CREATE INDEX IF NOT EXISTS idx_potensi_gtk_created ON public.potensi_gtk(created_at DESC);

-- 3. Trigger Otomatis: Mengambil Identitas Pegawai & Sinkronisasi Langsung dari Tabel public.pegawai
CREATE OR REPLACE FUNCTION public.fn_sync_identitas_potensi_gtk()
RETURNS TRIGGER AS $$
DECLARE
    v_peg RECORD;
    v_lookup_key TEXT;
BEGIN
    v_lookup_key := COALESCE(NULLIF(TRIM(NEW.pegawai_id), ''), NULLIF(TRIM(NEW.no_akun), ''));

    SELECT
        CAST(p.no_akun AS TEXT) AS ref_id,
        p.nrg,
        p.nip,
        p.nama_lengkap,
        p.jenjang_sekolah,
        p.nama_sekolah
    INTO v_peg
    FROM public.pegawai p
    WHERE CAST(p.no_akun AS TEXT) = v_lookup_key
    LIMIT 1;

    IF FOUND THEN
        NEW.pegawai_id := COALESCE(NULLIF(NEW.pegawai_id, ''), v_peg.ref_id);
        NEW.no_akun := COALESCE(NULLIF(NEW.no_akun, ''), v_peg.ref_id);
        NEW.nrg := COALESCE(NULLIF(v_peg.nrg, ''), NEW.nrg, '-');
        NEW.nip := COALESCE(NULLIF(v_peg.nip, ''), NEW.nip, '-');
        NEW.nama_lengkap := COALESCE(NULLIF(v_peg.nama_lengkap, ''), NEW.nama_lengkap, '-');
        NEW.jenjang_sekolah := COALESCE(NULLIF(v_peg.jenjang_sekolah, ''), NEW.jenjang_sekolah, '-');
        NEW.nama_sekolah := COALESCE(NULLIF(v_peg.nama_sekolah, ''), NEW.nama_sekolah, '-');
    ELSE
        NEW.pegawai_id := COALESCE(NULLIF(NEW.pegawai_id, ''), NEW.no_akun);
        NEW.no_akun := COALESCE(NULLIF(NEW.no_akun, ''), NEW.pegawai_id);
    END IF;

    NEW.status_jawaban := COALESCE(UPPER(NULLIF(NEW.status_jawaban, '')), 'YA');

    -- Sinkronkan jawaban YA / TIDAK langsung ke kolom tabel pegawai
    IF NEW.kategori = 'PELATIHAN' THEN
        UPDATE public.pegawai
        SET pelatihan_5_tahun = NEW.status_jawaban
        WHERE CAST(no_akun AS TEXT) = COALESCE(NEW.pegawai_id, NEW.no_akun);
    ELSIF NEW.kategori = 'PRESTASI' THEN
        UPDATE public.pegawai
        SET prestasi_5_tahun = NEW.status_jawaban
        WHERE CAST(no_akun AS TEXT) = COALESCE(NEW.pegawai_id, NEW.no_akun);
    END IF;

    NEW.updated_at := NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS trg_sync_identitas_potensi_gtk ON public.potensi_gtk;
CREATE TRIGGER trg_sync_identitas_potensi_gtk
BEFORE INSERT OR UPDATE ON public.potensi_gtk
FOR EACH ROW
EXECUTE FUNCTION public.fn_sync_identitas_potensi_gtk();

-- 4. View Relasional Langsung (potensi_gtk + pegawai, TANPA melalui akun_pegawai / Manajerial GTK)
DROP VIEW IF EXISTS public.v_potensi_gtk_lengkap;
CREATE VIEW public.v_potensi_gtk_lengkap AS
SELECT
    pg.id,
    COALESCE(pg.pegawai_id, pg.no_akun) AS pegawai_id,
    pg.no_akun,
    COALESCE(pg.nrg, p.nrg, '-') AS nrg,
    COALESCE(pg.nip, p.nip, '-') AS nip,
    COALESCE(pg.nama_lengkap, p.nama_lengkap, '-') AS nama_lengkap,
    p.jenis_kelamin,
    p.status_pegawai,
    p.golongan,
    COALESCE(pg.jenjang_sekolah, p.jenjang_sekolah, '-') AS jenjang_sekolah,
    COALESCE(pg.nama_sekolah, p.nama_sekolah, '-') AS nama_sekolah,
    pg.kategori,
    COALESCE(pg.status_jawaban, 'YA') AS status_jawaban,
    p.pelatihan_5_tahun,
    p.prestasi_5_tahun,
    pg.jenis_pelatihan,
    pg.nama_kegiatan,
    pg.tanggal_mulai,
    pg.tanggal_berakhir,
    pg.tanggal_pelatihan_teks,
    pg.panitia_pelaksana,
    pg.tingkat_kejuaraan,
    pg.keterangan_juara,
    pg.nama_kejuaraan,
    pg.panitia_penerbit,
    pg.tanggal_pelaksanaan,
    pg.tanggal_pelaksanaan_teks,
    pg.file_url,
    pg.file_path,
    pg.file_name,
    pg.file_size_kb,
    pg.created_at,
    pg.updated_at
FROM public.potensi_gtk pg
LEFT JOIN public.pegawai p
  ON CAST(p.no_akun AS TEXT) = COALESCE(NULLIF(pg.pegawai_id, ''), CAST(pg.no_akun AS TEXT));

-- 5. Aktifkan Row Level Security (RLS) pada Tabel potensi_gtk
ALTER TABLE public.potensi_gtk ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "potensi_gtk_select_policy" ON public.potensi_gtk;
DROP POLICY IF EXISTS "potensi_gtk_insert_policy" ON public.potensi_gtk;
DROP POLICY IF EXISTS "potensi_gtk_update_policy" ON public.potensi_gtk;
DROP POLICY IF EXISTS "potensi_gtk_delete_policy" ON public.potensi_gtk;

CREATE POLICY "potensi_gtk_select_policy"
ON public.potensi_gtk FOR SELECT
TO anon, authenticated
USING (true);

CREATE POLICY "potensi_gtk_insert_policy"
ON public.potensi_gtk FOR INSERT
TO anon, authenticated
WITH CHECK (status_jawaban IN ('YA', 'TIDAK'));

CREATE POLICY "potensi_gtk_update_policy"
ON public.potensi_gtk FOR UPDATE
TO anon, authenticated
USING (true)
WITH CHECK (status_jawaban IN ('YA', 'TIDAK'));

CREATE POLICY "potensi_gtk_delete_policy"
ON public.potensi_gtk FOR DELETE
TO anon, authenticated
USING (true);

-- 6. Buat Bucket Storage 'potensi_gtk' & 'potensi_akademik' untuk Bukti PDF (Maks 200 KB) & RLS Storage
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES
  ('potensi_gtk', 'potensi_gtk', true, 204800, ARRAY['application/pdf']),
  ('potensi_akademik', 'potensi_akademik', true, 204800, ARRAY['application/pdf'])
ON CONFLICT (id) DO UPDATE
SET public = true,
    file_size_limit = 204800,
    allowed_mime_types = ARRAY['application/pdf'];

DROP POLICY IF EXISTS "Public Select Bukti Potensi GTK" ON storage.objects;
DROP POLICY IF EXISTS "Public Insert Bukti Potensi GTK" ON storage.objects;
DROP POLICY IF EXISTS "Public Update Bukti Potensi GTK" ON storage.objects;
DROP POLICY IF EXISTS "Public Delete Bukti Potensi GTK" ON storage.objects;

CREATE POLICY "Public Select Bukti Potensi GTK"
ON storage.objects FOR SELECT
TO anon, authenticated
USING (bucket_id IN ('potensi_gtk', 'potensi_akademik'));

CREATE POLICY "Public Insert Bukti Potensi GTK"
ON storage.objects FOR INSERT
TO anon, authenticated
WITH CHECK (bucket_id IN ('potensi_gtk', 'potensi_akademik'));

CREATE POLICY "Public Update Bukti Potensi GTK"
ON storage.objects FOR UPDATE
TO anon, authenticated
USING (bucket_id IN ('potensi_gtk', 'potensi_akademik'));

CREATE POLICY "Public Delete Bukti Potensi GTK"
ON storage.objects FOR DELETE
TO anon, authenticated
USING (bucket_id IN ('potensi_gtk', 'potensi_akademik'));
`},{id:"manajerial-gtk-akun-pegawai",partNumber:"BAGIAN 3",title:"Tabel akun_pegawai & Storage Pas Foto GTK (Manajerial GTK)",subtitle:"Pembuatan tabel akun_pegawai (10 kolom + foto & foto_path), trigger sinkronisasi delta otomatis dari tabel pegawai, serta bucket storage foto_pegawai.",category:"FITUR_BARU",badgeText:"MANAJERIAL GTK & FOTO",badgeColor:"bg-blue-100 text-blue-800 border-blue-300",updatedAtLabel:"Sinkronisasi Delta Otomatis",affectedObjects:["public.akun_pegawai (foto, foto_path)","public.sync_pegawai_to_akun_pegawai()","storage.buckets (foto_pegawai)"],changeHighlights:["Menyediakan kolom foto dan foto_path pada akun_pegawai tanpa menimpa foto saat data pegawai disinkronkan ulang.","Trigger UPDATE bersyarat (WHEN clause + IS DISTINCT FROM) agar update kolom lain di tabel pegawai tidak membebani Disk I/O.","Konfigurasi bucket publik foto_pegawai beserta kebijakan RLS SELECT, INSERT, UPDATE, dan DELETE."],fileName:"03_akun_pegawai_manajerial_gtk.sql",sql:`-- =====================================================================================
-- BAGIAN 3: TABEL akun_pegawai, TRIGGER SINKRONISASI DELTA & STORAGE foto_pegawai
-- Fitur: MANAJERIAL GTK & UPLOAD PAS FOTO PEGAWAI
-- =====================================================================================

-- 1. Buat Tabel akun_pegawai jika belum ada
CREATE TABLE IF NOT EXISTS public.akun_pegawai (
    id BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
    no_akun TEXT UNIQUE NOT NULL,
    nrg TEXT,
    nip TEXT,
    nama_lengkap TEXT NOT NULL,
    jenis_kelamin TEXT,
    status_pegawai TEXT,
    golongan TEXT,
    jenjang_sekolah TEXT,
    nama_sekolah TEXT,
    foto TEXT,
    foto_path TEXT,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- Pastikan kolom foto, foto_path, dan updated_at tersedia
ALTER TABLE public.akun_pegawai ADD COLUMN IF NOT EXISTS foto TEXT;
ALTER TABLE public.akun_pegawai ADD COLUMN IF NOT EXISTS foto_path TEXT;
ALTER TABLE public.akun_pegawai ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ DEFAULT now();

-- 2. Indeks Performa Pencarian Cepat
CREATE UNIQUE INDEX IF NOT EXISTS idx_akun_pegawai_no_akun ON public.akun_pegawai(no_akun);
CREATE INDEX IF NOT EXISTS idx_akun_pegawai_nrg ON public.akun_pegawai(nrg);
CREATE INDEX IF NOT EXISTS idx_akun_pegawai_nip ON public.akun_pegawai(nip);
CREATE INDEX IF NOT EXISTS idx_akun_pegawai_nama ON public.akun_pegawai(nama_lengkap);
CREATE INDEX IF NOT EXISTS idx_akun_pegawai_jenjang ON public.akun_pegawai(jenjang_sekolah);

-- 3. Aktifkan Row Level Security (RLS) pada tabel akun_pegawai
ALTER TABLE public.akun_pegawai ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public read akun_pegawai" ON public.akun_pegawai;
CREATE POLICY "Allow public read akun_pegawai" ON public.akun_pegawai FOR SELECT TO public USING (true);

DROP POLICY IF EXISTS "Allow public insert akun_pegawai" ON public.akun_pegawai;
CREATE POLICY "Allow public insert akun_pegawai" ON public.akun_pegawai FOR INSERT TO public WITH CHECK (true);

DROP POLICY IF EXISTS "Allow public update akun_pegawai" ON public.akun_pegawai;
CREATE POLICY "Allow public update akun_pegawai" ON public.akun_pegawai FOR UPDATE TO public USING (true);

DROP POLICY IF EXISTS "Allow public delete akun_pegawai" ON public.akun_pegawai;
CREATE POLICY "Allow public delete akun_pegawai" ON public.akun_pegawai FOR DELETE TO public USING (true);

-- 4. Buat Storage Bucket untuk foto_pegawai
INSERT INTO storage.buckets (id, name, public)
VALUES ('foto_pegawai', 'foto_pegawai', true)
ON CONFLICT (id) DO UPDATE SET public = true;

DROP POLICY IF EXISTS "Public Select foto_pegawai" ON storage.objects;
CREATE POLICY "Public Select foto_pegawai" ON storage.objects FOR SELECT TO public USING (bucket_id = 'foto_pegawai');

DROP POLICY IF EXISTS "Public Insert foto_pegawai" ON storage.objects;
CREATE POLICY "Public Insert foto_pegawai" ON storage.objects FOR INSERT TO public WITH CHECK (bucket_id = 'foto_pegawai');

DROP POLICY IF EXISTS "Public Update foto_pegawai" ON storage.objects;
CREATE POLICY "Public Update foto_pegawai" ON storage.objects FOR UPDATE TO public USING (bucket_id = 'foto_pegawai');

DROP POLICY IF EXISTS "Public Delete foto_pegawai" ON storage.objects;
CREATE POLICY "Public Delete foto_pegawai" ON storage.objects FOR DELETE TO public USING (bucket_id = 'foto_pegawai');

-- 5. Trigger Sinkronisasi Delta Otomatis dari pegawai -> akun_pegawai
CREATE OR REPLACE FUNCTION public.sync_pegawai_to_akun_pegawai()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF (TG_OP = 'INSERT') OR (TG_OP = 'UPDATE') THEN
    INSERT INTO public.akun_pegawai (
      no_akun, nrg, nip, nama_lengkap, jenis_kelamin,
      status_pegawai, golongan, jenjang_sekolah, nama_sekolah, updated_at
    ) VALUES (
      NEW.no_akun,
      COALESCE(NEW.nrg, '-'),
      COALESCE(NEW.nip, '-'),
      COALESCE(NEW.nama_lengkap, NEW.no_akun),
      COALESCE(NEW.jenis_kelamin, '-'),
      COALESCE(NEW.status_pegawai, '-'),
      COALESCE(NEW.golongan, '-'),
      COALESCE(NEW.jenjang_sekolah, '-'),
      COALESCE(NEW.nama_sekolah, '-'),
      NOW()
    )
    ON CONFLICT (no_akun) DO UPDATE SET
      nrg = EXCLUDED.nrg,
      nip = EXCLUDED.nip,
      nama_lengkap = EXCLUDED.nama_lengkap,
      jenis_kelamin = EXCLUDED.jenis_kelamin,
      status_pegawai = EXCLUDED.status_pegawai,
      golongan = EXCLUDED.golongan,
      jenjang_sekolah = EXCLUDED.jenjang_sekolah,
      nama_sekolah = EXCLUDED.nama_sekolah,
      updated_at = NOW()
    WHERE
      public.akun_pegawai.nrg IS DISTINCT FROM EXCLUDED.nrg OR
      public.akun_pegawai.nip IS DISTINCT FROM EXCLUDED.nip OR
      public.akun_pegawai.nama_lengkap IS DISTINCT FROM EXCLUDED.nama_lengkap OR
      public.akun_pegawai.jenis_kelamin IS DISTINCT FROM EXCLUDED.jenis_kelamin OR
      public.akun_pegawai.status_pegawai IS DISTINCT FROM EXCLUDED.status_pegawai OR
      public.akun_pegawai.golongan IS DISTINCT FROM EXCLUDED.golongan OR
      public.akun_pegawai.jenjang_sekolah IS DISTINCT FROM EXCLUDED.jenjang_sekolah OR
      public.akun_pegawai.nama_sekolah IS DISTINCT FROM EXCLUDED.nama_sekolah;
    RETURN NEW;
  ELSIF (TG_OP = 'DELETE') THEN
    DELETE FROM public.akun_pegawai WHERE no_akun = OLD.no_akun;
    RETURN OLD;
  END IF;
  RETURN NULL;
END;
$$;

DROP TRIGGER IF EXISTS trg_sync_pegawai_to_akun ON public.pegawai;
DROP TRIGGER IF EXISTS trg_sync_pegawai_to_akun_ins_del ON public.pegawai;
CREATE TRIGGER trg_sync_pegawai_to_akun_ins_del
AFTER INSERT OR DELETE ON public.pegawai
FOR EACH ROW EXECUTE FUNCTION public.sync_pegawai_to_akun_pegawai();

DROP TRIGGER IF EXISTS trg_sync_pegawai_to_akun_upd ON public.pegawai;
CREATE TRIGGER trg_sync_pegawai_to_akun_upd
AFTER UPDATE ON public.pegawai
FOR EACH ROW
WHEN (
  OLD.no_akun IS DISTINCT FROM NEW.no_akun OR
  OLD.nrg IS DISTINCT FROM NEW.nrg OR
  OLD.nip IS DISTINCT FROM NEW.nip OR
  OLD.nama_lengkap IS DISTINCT FROM NEW.nama_lengkap OR
  OLD.jenis_kelamin IS DISTINCT FROM NEW.jenis_kelamin OR
  OLD.status_pegawai IS DISTINCT FROM NEW.status_pegawai OR
  OLD.golongan IS DISTINCT FROM NEW.golongan OR
  OLD.jenjang_sekolah IS DISTINCT FROM NEW.jenjang_sekolah OR
  OLD.nama_sekolah IS DISTINCT FROM NEW.nama_sekolah
)
EXECUTE FUNCTION public.sync_pegawai_to_akun_pegawai();

-- 6. Sinkronisasi Delta Awal (Mempertahankan foto & foto_path yang sudah ada)
INSERT INTO public.akun_pegawai (
  no_akun, nrg, nip, nama_lengkap, jenis_kelamin,
  status_pegawai, golongan, jenjang_sekolah, nama_sekolah, updated_at
)
SELECT
  CAST(no_akun AS TEXT),
  COALESCE(CAST(nrg AS TEXT), '-'),
  COALESCE(CAST(nip AS TEXT), '-'),
  COALESCE(CAST(nama_lengkap AS TEXT), CAST(no_akun AS TEXT)),
  COALESCE(CAST(jenis_kelamin AS TEXT), '-'),
  COALESCE(CAST(status_pegawai AS TEXT), '-'),
  COALESCE(CAST(golongan AS TEXT), '-'),
  COALESCE(CAST(jenjang_sekolah AS TEXT), '-'),
  COALESCE(CAST(nama_sekolah AS TEXT), '-'),
  NOW()
FROM public.pegawai
WHERE no_akun IS NOT NULL AND TRIM(CAST(no_akun AS TEXT)) <> ''
ON CONFLICT (no_akun) DO UPDATE SET
  nrg = EXCLUDED.nrg,
  nip = EXCLUDED.nip,
  nama_lengkap = EXCLUDED.nama_lengkap,
  jenis_kelamin = EXCLUDED.jenis_kelamin,
  status_pegawai = EXCLUDED.status_pegawai,
  golongan = EXCLUDED.golongan,
  jenjang_sekolah = EXCLUDED.jenjang_sekolah,
  nama_sekolah = EXCLUDED.nama_sekolah,
  updated_at = NOW()
WHERE
  public.akun_pegawai.nrg IS DISTINCT FROM EXCLUDED.nrg OR
  public.akun_pegawai.nip IS DISTINCT FROM EXCLUDED.nip OR
  public.akun_pegawai.nama_lengkap IS DISTINCT FROM EXCLUDED.nama_lengkap OR
  public.akun_pegawai.jenis_kelamin IS DISTINCT FROM EXCLUDED.jenis_kelamin OR
  public.akun_pegawai.status_pegawai IS DISTINCT FROM EXCLUDED.status_pegawai OR
  public.akun_pegawai.golongan IS DISTINCT FROM EXCLUDED.golongan OR
  public.akun_pegawai.jenjang_sekolah IS DISTINCT FROM EXCLUDED.jenjang_sekolah OR
  public.akun_pegawai.nama_sekolah IS DISTINCT FROM EXCLUDED.nama_sekolah;
`},{id:"optimasi-indeks-supabase",partNumber:"BAGIAN 4",title:"Optimasi Kinerja PostgreSQL & Indeks Anti-Timeout (Error 57014 & HTTP 503)",subtitle:"Pembuatan indeks B-Tree, Partial Index, dan GIN Trigram (pg_trgm) pada tabel pegawai, pensiun, potensi_gtk, entry_dokumen, verval_dokumen, dan terlambat.",category:"OPTIMASI",badgeText:"OPTIMASI SUPABASE HEALTH",badgeColor:"bg-amber-100 text-amber-800 border-amber-300",updatedAtLabel:"Pencegahan Timeout & 503",affectedObjects:["Extension pg_trgm","idx_pegawai_nama_trgm","idx_pegawai_jenjang_status","idx_pensiun_no_akun","idx_verval_dokumen_no_akun"],changeHighlights:["Mempercepat pencarian nama guru (ILIKE) dengan GIN Trigram Index sehingga tidak melakukan Full Sequential Scan.","Menambahkan Partial Index pada kolom nrg, nip, kepala_sekolah, dan status_mengajar.","Menjalankan ANALYZE pada seluruh tabel utama agar PostgreSQL Query Planner menggunakan indeks terbaru."],fileName:"04_optimasi_indeks_kinerja_supabase.sql",sql:`-- =====================================================================================
-- BAGIAN 4: OPTIMASI INDEKS KINERJA POSTGRESQL (ANTI STATEMENT TIMEOUT 57014 & HTTP 503)
-- =====================================================================================

BEGIN;

-- 1. Aktifkan ekstensi pg_trgm untuk pencarian teks cepat (ILIKE '%...%')
CREATE EXTENSION IF NOT EXISTS pg_trgm;

-- 2. Indeks Kinerja pada Tabel Utama public.pegawai (Single Source of Truth)
CREATE INDEX IF NOT EXISTS idx_pegawai_nama_lengkap ON public.pegawai (nama_lengkap);
CREATE INDEX IF NOT EXISTS idx_pegawai_nama_trgm ON public.pegawai USING gin (nama_lengkap gin_trgm_ops);
CREATE INDEX IF NOT EXISTS idx_pegawai_jenjang_sekolah ON public.pegawai (jenjang_sekolah);
CREATE INDEX IF NOT EXISTS idx_pegawai_status_pegawai ON public.pegawai (status_pegawai);
CREATE INDEX IF NOT EXISTS idx_pegawai_nama_sekolah ON public.pegawai (nama_sekolah);
CREATE INDEX IF NOT EXISTS idx_pegawai_nrg ON public.pegawai (nrg) WHERE nrg IS NOT NULL AND nrg <> '';
CREATE INDEX IF NOT EXISTS idx_pegawai_nip ON public.pegawai (nip) WHERE nip IS NOT NULL AND nip <> '';
CREATE INDEX IF NOT EXISTS idx_pegawai_jenjang_status ON public.pegawai (jenjang_sekolah, status_pegawai);
CREATE INDEX IF NOT EXISTS idx_pegawai_kepala_sekolah ON public.pegawai (kepala_sekolah) WHERE kepala_sekolah = 'Ya';
CREATE INDEX IF NOT EXISTS idx_pegawai_status_mengajar ON public.pegawai (status_mengajar) WHERE status_mengajar = 'BELUM';

-- 3. Indeks pada Tabel Pendukung (pensiun, potensi_gtk, entry_dokumen, verval_dokumen, terlambat)
CREATE INDEX IF NOT EXISTS idx_pensiun_no_akun ON public.pensiun (no_akun);
CREATE INDEX IF NOT EXISTS idx_pensiun_nrg ON public.pensiun (nrg) WHERE nrg IS NOT NULL AND nrg <> '';

CREATE INDEX IF NOT EXISTS idx_potensi_gtk_pegawai_id ON public.potensi_gtk (pegawai_id);
CREATE INDEX IF NOT EXISTS idx_potensi_gtk_no_akun ON public.potensi_gtk (no_akun);
CREATE INDEX IF NOT EXISTS idx_potensi_gtk_kategori_created ON public.potensi_gtk (kategori, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_entry_dokumen_periode_no_akun ON public.entry_dokumen (periode, no_akun);
CREATE INDEX IF NOT EXISTS idx_entry_dokumen_no_akun_created ON public.entry_dokumen (no_akun, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_verval_dokumen_no_akun ON public.verval_dokumen (no_akun);
CREATE INDEX IF NOT EXISTS idx_verval_dokumen_created_at ON public.verval_dokumen (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_terlambat_periode_no_akun ON public.terlambat (periode, no_akun);

COMMIT;

-- 4. Perbarui Statistik Query Planner PostgreSQL
ANALYZE public.pegawai;
ANALYZE public.akun_pegawai;
ANALYZE public.pensiun;
ANALYZE public.potensi_gtk;
ANALYZE public.entry_dokumen;
ANALYZE public.verval_dokumen;
`},{id:"terlambat-dan-progres",partNumber:"BAGIAN 5",title:"Tabel terlambat & Tabel progres (Akses Terlambat & Progres Pencairan TPG)",subtitle:"Pembuatan dan pembaruan struktur tabel terlambat (composite primary key no_akun + periode) serta tabel progres pencairan per status pegawai dan periode.",category:"TABEL_PENDUKUNG",badgeText:"MONITORING & PROGRES",badgeColor:"bg-purple-100 text-purple-800 border-purple-300",updatedAtLabel:"Modul Absensi & Laporan",affectedObjects:["public.terlambat (no_akun, periode, waktu_tutup, keterangan)","public.progres (status_pegawai, periode, proses_entry, terbit_sp2d)"],changeHighlights:["Menambahkan kolom periode, waktu_tutup (TEXT), dan keterangan pada tabel terlambat dengan Primary Key gabungan (no_akun, periode).","Memastikan tabel progres mendukung constraint UNIQUE(status_pegawai, periode) untuk koordinasi status pencairan TPG."],fileName:"05_tabel_terlambat_dan_progres.sql",sql:`-- =====================================================================================
-- BAGIAN 5: TABEL terlambat & TABEL progres (AKSES TERLAMBAT & PROGRES PENCAIRAN)
-- =====================================================================================

-- A. TABEL TERLAMBAT
CREATE TABLE IF NOT EXISTS public.terlambat (
    no_akun BIGINT REFERENCES public.pegawai(no_akun),
    nama_lengkap TEXT,
    nrg TEXT,
    jenjang TEXT,
    nama_sekolah TEXT,
    absen_siaga TEXT,
    link_arsip TEXT,
    waktu_tutup TEXT,
    keterangan TEXT,
    periode TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.terlambat ADD COLUMN IF NOT EXISTS periode TEXT;
ALTER TABLE public.terlambat ALTER COLUMN waktu_tutup TYPE TEXT;
ALTER TABLE public.terlambat ADD COLUMN IF NOT EXISTS keterangan TEXT;

ALTER TABLE public.terlambat DROP CONSTRAINT IF EXISTS terlambat_pkey;
ALTER TABLE public.terlambat ADD PRIMARY KEY (no_akun, periode);

ALTER TABLE public.terlambat ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public Select" ON public.terlambat;
DROP POLICY IF EXISTS "Public Insert" ON public.terlambat;
DROP POLICY IF EXISTS "Public Update" ON public.terlambat;
DROP POLICY IF EXISTS "Public Delete" ON public.terlambat;

CREATE POLICY "Public Select" ON public.terlambat FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Public Insert" ON public.terlambat FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "Public Update" ON public.terlambat FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Public Delete" ON public.terlambat FOR DELETE TO anon, authenticated USING (true);

-- B. TABEL PROGRES PENCAIRAN
CREATE TABLE IF NOT EXISTS public.progres (
    id SERIAL PRIMARY KEY,
    status_pegawai TEXT NOT NULL,
    periode TEXT NOT NULL,
    proses_entry TEXT DEFAULT 'Masih Entry',
    verifikasi_ajuan TEXT DEFAULT 'Belum Proses',
    penandatanganan_ajuan TEXT DEFAULT 'Belum Proses',
    verifikasi_keuangan TEXT DEFAULT 'Belum Proses',
    ajuan_kppn TEXT DEFAULT 'Belum Proses',
    terbit_sp2d TEXT DEFAULT 'Belum Proses',
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    CONSTRAINT unique_status_periode UNIQUE(status_pegawai, periode)
);

ALTER TABLE public.progres ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Access Progres" ON public.progres;
CREATE POLICY "Access Progres" ON public.progres
    FOR ALL
    TO anon, authenticated
    USING (true)
    WITH CHECK (true);
`},{id:"scanning-dan-whatsapp",partNumber:"BAGIAN 6",title:"Tabel entry_scanning / entry_sacnning & whatapp_settings (QR SKMT & Fonnte WA)",subtitle:"Pembuatan tabel pencatatan scan QR Code SKMT (beserta kolom status_dokumen dan keterangan) dan tabel konfigurasi template pesan WhatsApp Fonnte.",category:"TABEL_PENDUKUNG",badgeText:"SCAN SKMT & WHATSAPP",badgeColor:"bg-teal-100 text-teal-800 border-teal-300",updatedAtLabel:"Modul Verval & Pengaturan WA",affectedObjects:["public.entry_scanning","public.entry_sacnning (status_dokumen, keterangan)","public.whatapp_settings (custom_template, template_entry_ditolak, template_terlambat_entry, RLS)","public.entry_dokumen (status_verifikasi, alasan_penolakan, catatan_penolakan, wa_notified_at, RLS)"],changeHighlights:["Menambahkan kolom status_dokumen dan keterangan pada tabel entry_sacnning & entry_scanning.","Menambahkan kolom custom_template, template_entry_ditolak (Template Pemberitahuan Hasil Verifikasi Upload Dokumen Entry Ditolak), dan template_terlambat_entry pada tabel public.whatapp_settings.","Menambahkan kolom alasan_penolakan, catatan_penolakan, status_verifikasi, dan wa_notified_at pada tabel public.entry_dokumen beserta kebijakan RLS penuh (SELECT, INSERT, UPDATE, DELETE) pada public.whatapp_settings dan public.entry_dokumen."],fileName:"06_entry_scanning_dan_whatsapp_settings.sql",sql:`-- =====================================================================================
-- BAGIAN 6: TABEL entry_scanning, whatapp_settings (TEMPLATE ENTRY DITOLAK) & entry_dokumen + RLS
-- =====================================================================================

-- A. TABEL ENTRY SCANNING QR CODE SKMT
CREATE TABLE IF NOT EXISTS public.entry_scanning (
    id SERIAL PRIMARY KEY,
    no_akun TEXT NOT NULL,
    nama_lengkap TEXT,
    nuptk TEXT,
    nrg TEXT,
    status_pegawai TEXT,
    golongan TEXT,
    jenjang_sekolah TEXT,
    nama_sekolah TEXT,
    status_dokumen TEXT,
    keterangan TEXT,
    scanned_at TIMESTAMPTZ DEFAULT NOW(),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.entry_sacnning (
    id SERIAL PRIMARY KEY,
    no_akun TEXT NOT NULL,
    nama_lengkap TEXT,
    nuptk TEXT,
    nrg TEXT,
    status_pegawai TEXT,
    golongan TEXT,
    jenjang_sekolah TEXT,
    nama_sekolah TEXT,
    status_dokumen TEXT,
    keterangan TEXT,
    scanned_at TIMESTAMPTZ DEFAULT NOW(),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.entry_scanning ADD COLUMN IF NOT EXISTS status_dokumen TEXT;
ALTER TABLE public.entry_scanning ADD COLUMN IF NOT EXISTS keterangan TEXT;
ALTER TABLE public.entry_sacnning ADD COLUMN IF NOT EXISTS status_dokumen TEXT;
ALTER TABLE public.entry_sacnning ADD COLUMN IF NOT EXISTS keterangan TEXT;

ALTER TABLE public.entry_scanning ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.entry_sacnning ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Access Entry Scanning" ON public.entry_scanning;
CREATE POLICY "Access Entry Scanning" ON public.entry_scanning
    FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Access Entry Sacnning" ON public.entry_sacnning;
CREATE POLICY "Access Entry Sacnning" ON public.entry_sacnning
    FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);

-- B. TABEL PENGATURAN WHATSAPP (FONNTE API, CUSTOM TEMPLATE & TEMPLATE DATA ENTRY DITOLAK + RLS)
CREATE TABLE IF NOT EXISTS public.whatapp_settings (
    id INTEGER PRIMARY KEY DEFAULT 1,
    api_token TEXT,
    sender_number TEXT,
    group_id TEXT,
    whatsapp_group TEXT,
    custom_template TEXT,
    template_belum_entry TEXT,
    template_verval_disetujui TEXT,
    template_verval_ditolak TEXT,
    template_entry_ditolak TEXT,
    template_grup_broadcast TEXT,
    template_terlambat_entry TEXT,
    auto_send_on_verval BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL,
    CONSTRAINT single_row CHECK (id = 1)
);

ALTER TABLE public.whatapp_settings ADD COLUMN IF NOT EXISTS custom_template TEXT;
ALTER TABLE public.whatapp_settings ADD COLUMN IF NOT EXISTS whatsapp_group TEXT;
ALTER TABLE public.whatapp_settings ADD COLUMN IF NOT EXISTS template_grup_broadcast TEXT;
ALTER TABLE public.whatapp_settings ADD COLUMN IF NOT EXISTS template_terlambat_entry TEXT;
ALTER TABLE public.whatapp_settings ADD COLUMN IF NOT EXISTS api_token TEXT;
ALTER TABLE public.whatapp_settings ADD COLUMN IF NOT EXISTS sender_number TEXT;
ALTER TABLE public.whatapp_settings ADD COLUMN IF NOT EXISTS group_id TEXT;
ALTER TABLE public.whatapp_settings ADD COLUMN IF NOT EXISTS template_belum_entry TEXT;
ALTER TABLE public.whatapp_settings ADD COLUMN IF NOT EXISTS template_verval_disetujui TEXT;
ALTER TABLE public.whatapp_settings ADD COLUMN IF NOT EXISTS template_verval_ditolak TEXT;
ALTER TABLE public.whatapp_settings ADD COLUMN IF NOT EXISTS template_entry_ditolak TEXT;
ALTER TABLE public.whatapp_settings ADD COLUMN IF NOT EXISTS auto_send_on_verval BOOLEAN DEFAULT FALSE;
ALTER TABLE public.whatapp_settings ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL;

ALTER TABLE public.whatapp_settings ALTER COLUMN custom_template TYPE TEXT;
ALTER TABLE public.whatapp_settings ALTER COLUMN template_belum_entry TYPE TEXT;
ALTER TABLE public.whatapp_settings ALTER COLUMN template_verval_disetujui TYPE TEXT;
ALTER TABLE public.whatapp_settings ALTER COLUMN template_verval_ditolak TYPE TEXT;
ALTER TABLE public.whatapp_settings ALTER COLUMN template_entry_ditolak TYPE TEXT;
ALTER TABLE public.whatapp_settings ALTER COLUMN template_grup_broadcast TYPE TEXT;
ALTER TABLE public.whatapp_settings ALTER COLUMN template_terlambat_entry TYPE TEXT;

ALTER TABLE public.whatapp_settings ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow read for authenticated users" ON public.whatapp_settings;
DROP POLICY IF EXISTS "Allow update for authenticated users" ON public.whatapp_settings;
DROP POLICY IF EXISTS "Allow insert for authenticated users" ON public.whatapp_settings;
DROP POLICY IF EXISTS "Allow read for all users" ON public.whatapp_settings;
DROP POLICY IF EXISTS "Allow update for all users" ON public.whatapp_settings;
DROP POLICY IF EXISTS "Allow insert for all users" ON public.whatapp_settings;
DROP POLICY IF EXISTS "Allow delete for all users" ON public.whatapp_settings;

CREATE POLICY "Allow read for all users" ON public.whatapp_settings FOR SELECT TO public USING (true);
CREATE POLICY "Allow update for all users" ON public.whatapp_settings FOR UPDATE TO public USING (true) WITH CHECK (true);
CREATE POLICY "Allow insert for all users" ON public.whatapp_settings FOR INSERT TO public WITH CHECK (true);
CREATE POLICY "Allow delete for all users" ON public.whatapp_settings FOR DELETE TO public USING (true);

-- C. KOLOM PENOLAKAN HASIL ENTRY PADA TABEL public.entry_dokumen & KEBIJAKAN RLS
ALTER TABLE public.entry_dokumen ADD COLUMN IF NOT EXISTS status_verifikasi TEXT DEFAULT 'Menunggu';
ALTER TABLE public.entry_dokumen ADD COLUMN IF NOT EXISTS catatan_penolakan TEXT;
ALTER TABLE public.entry_dokumen ADD COLUMN IF NOT EXISTS alasan_penolakan TEXT;
ALTER TABLE public.entry_dokumen ADD COLUMN IF NOT EXISTS wa_notified_at TIMESTAMPTZ;
ALTER TABLE public.entry_dokumen ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ DEFAULT NOW();

UPDATE public.entry_dokumen
SET alasan_penolakan = catatan_penolakan
WHERE alasan_penolakan IS NULL AND catatan_penolakan IS NOT NULL;

UPDATE public.entry_dokumen
SET catatan_penolakan = alasan_penolakan
WHERE catatan_penolakan IS NULL AND alasan_penolakan IS NOT NULL;

ALTER TABLE public.entry_dokumen ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public Select entry_dokumen" ON public.entry_dokumen;
CREATE POLICY "Public Select entry_dokumen" ON public.entry_dokumen FOR SELECT TO public USING (true);

DROP POLICY IF EXISTS "Public Insert entry_dokumen" ON public.entry_dokumen;
CREATE POLICY "Public Insert entry_dokumen" ON public.entry_dokumen FOR INSERT TO public WITH CHECK (true);

DROP POLICY IF EXISTS "Public Update entry_dokumen" ON public.entry_dokumen;
CREATE POLICY "Public Update entry_dokumen" ON public.entry_dokumen FOR UPDATE TO public USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public Delete entry_dokumen" ON public.entry_dokumen;
CREATE POLICY "Public Delete entry_dokumen" ON public.entry_dokumen FOR DELETE TO public USING (true);
`},{id:"manajemen-dokumen-template-download",partNumber:"BAGIAN 7",title:"Tabel Manajemen Dokumen Lengkap (Template DOCX, Tagging, QR Code Unik, List ByName Download & RLS)",subtitle:"Membuat tabel public.manajemen_dokumen_template, public.manajemen_dokumen_download, public.manajemen_dokumen_qrcode, trigger otomatis NRG, bucket storage template_dokumen, serta kebijakan RLS lengkap.",category:"FITUR_BARU",badgeText:"MANAJEMEN DOKUMEN + QR CODE & RLS",badgeColor:"bg-emerald-100 text-emerald-800 border-emerald-300",updatedAtLabel:"Update Terbaru Manajemen Dokumen & QR Code",affectedObjects:["public.manajemen_dokumen_template","public.manajemen_dokumen_download (kode_unik, qr_payload)","public.manajemen_dokumen_qrcode (No Akun SIAGA + 7 Karakter Unik)","storage.buckets (template_dokumen)","RLS Policies (SELECT, INSERT, UPDATE, DELETE)"],changeHighlights:["Menyimpan file template DOCX yang diupload beserta deteksi tag otomatis (termasuk {qrcode}, {kode_unik}, {qr_payload}) & mapping kolom tabel pegawai, ukuran kertas (A4, F4, Letter, Legal), orientasi, serta format unduhan (DOCX dan/atau PDF).","Menyimpan pengaturan visibilitas & target dokumen di user: Semua Pegawai, Berdasarkan Jenjang, Berdasarkan Kecamatan, atau Berdasarkan Jenis TPG (PNS, PPPK, Paruh Waktu, Non ASN).","Mencatat riwayat ByName seluruh pegawai yang telah mengunduh dokumen lengkap dengan kode unik & payload QR Code.","Membuat tabel khusus public.manajemen_dokumen_qrcode dengan generator 7 karakter unik, trigger otomatis pegawai ber-NRG, backfill otomatis, serta kebijakan RLS lengkap."],fileName:"07_manajemen_dokumen_tables_storage_rls.sql",sql:F},{id:"manajemen-dokumen-qrcode-nrg",partNumber:"BAGIAN 8",title:"Tabel Khusus QR Code Unik Pegawai Ber-NRG (Siap Scan Dokumen) & RLS",subtitle:"Membuat tabel tersendiri public.manajemen_dokumen_qrcode untuk menyimpan Nomor Akun SIAGA + Kode Unik 7 karakter (A-Z, a-z, karakter unik, angka 1-9), trigger & backfill otomatis pegawai ber-NRG, serta kebijakan RLS.",category:"FITUR_BARU",badgeText:"QR CODE PEGAWAI (NRG) • SIAP SCAN & RLS",badgeColor:"bg-indigo-100 text-indigo-800 border-indigo-300",updatedAtLabel:"Update Terbaru QR Code Pegawai",affectedObjects:["public.manajemen_dokumen_qrcode","public.manajemen_dokumen_download (kode_unik, qr_payload)","fn_generate_kode_unik_7() & trg_auto_qrcode_pegawai_nrg","RLS Policies (SELECT, INSERT, UPDATE, DELETE)"],changeHighlights:["Membuat tabel tersendiri public.manajemen_dokumen_qrcode lengkap dengan kolom scan_count, last_scanned_at, last_scanned_by, dan status_validasi agar siap dikembangkan menjadi fitur Scan Validasi Dokumen.","Fungsi PostgreSQL fn_generate_kode_unik_7() menghasilkan kode unik tepat 7 karakter berisi huruf kapital A-Z, huruf kecil a-z, karakter unik (@#%&*!$?), dan angka 1-9 tanpa duplikasi.","Trigger trg_auto_qrcode_pegawai_nrg dan proses backfill otomatis langsung mengisi seluruh pegawai yang memiliki NRG dari tabel public.pegawai.","Menambahkan unique index pada no_akun, kode_unik, dan qr_payload serta kebijakan RLS lengkap dengan validasi panjang kode_unik = 7."],fileName:"08_manajemen_dokumen_qrcode_nrg_rls.sql",sql:h},{id:"pemeriksaan-otomatis-ai-entry-dokumen",partNumber:"BAGIAN 9",title:"Kolom Hasil Pemeriksaan Otomatis AI (7 Kriteria) pada entry_dokumen & RLS",subtitle:"Menambahkan kolom penyimpanan permanen hasil pemeriksaan Gemini AI (status, skor, ringkasan, alasan penolakan, detail JSONB 7 kriteria, model, dan timestamp) pada tabel public.entry_dokumen lengkap dengan validasi constraint, indeks, dan kebijakan RLS.",category:"FITUR_BARU",badgeText:"PEMERIKSAAN OTOMATIS AI • 7 KRITERIA & RLS",badgeColor:"bg-emerald-100 text-emerald-800 border-emerald-300",updatedAtLabel:"Update Terbaru Pemeriksaan AI",affectedObjects:["public.entry_dokumen (ai_status, ai_skor, ai_ringkasan, ai_alasan_penolakan, ai_kriteria, ai_hasil_lengkap, ai_model, ai_checked_at)","idx_entry_dokumen_ai_status & idx_entry_dokumen_ai_checked_at","RLS Policies (SELECT, INSERT, UPDATE, DELETE)"],changeHighlights:["Menambahkan 8 kolom khusus pada public.entry_dokumen agar setiap hasil analisa Gemini AI (satuan maupun massal) tersimpan permanen di database.","Menyimpan detail 7 kriteria forensik (termasuk tanpa NIP ketikan/tulis tangan & tulisan tangan Tasikmalaya + angka di atas Kepala Sekolah) dalam format JSONB.","Menambahkan constraint validasi status & skor (0-100), indeks pencarian cepat, kebijakan RLS lengkap (anon & authenticated), serta reload schema cache PostgREST."],fileName:"09_pemeriksaan_otomatis_ai_entry_dokumen_rls.sql",sql:X}];function ta(){const[I,T]=p.useState(null),[d,L]=p.useState(""),[u,S]=p.useState("SEMUA"),[o,r]=p.useState(null),t=p.useMemo(()=>s.find(e=>e.id===I)||null,[I]),g=p.useMemo(()=>s.filter(e=>{const l=u==="SEMUA"||e.category===u,E=d.trim().toLowerCase();if(!E)return l;const i=e.title.toLowerCase().includes(E),n=e.subtitle.toLowerCase().includes(E),_=e.partNumber.toLowerCase().includes(E),R=e.affectedObjects.some(D=>D.toLowerCase().includes(E)),C=e.sql.toLowerCase().includes(E);return l&&(i||n||_||R||C)}),[d,u]),k=async(e,l,E)=>{E&&E.stopPropagation();try{await navigator.clipboard.writeText(e),r(l),setTimeout(()=>{r(i=>i===l?null:i)},2500)}catch{const i=document.createElement("textarea");i.value=e,document.body.appendChild(i),i.select(),document.execCommand("copy"),document.body.removeChild(i),r(l),setTimeout(()=>{r(n=>n===l?null:n)},2500)}},b=(e,l)=>{l&&l.stopPropagation();const E=new Blob([e.sql],{type:"text/plain;charset=utf-8"}),i=URL.createObjectURL(E),n=document.createElement("a");n.href=i,n.download=e.fileName,document.body.appendChild(n),n.click(),document.body.removeChild(n),URL.revokeObjectURL(i)};if(t){const e=s.findIndex(n=>n.id===t.id),l=e>0?s[e-1]:null,E=e<s.length-1?s[e+1]:null,i=t.sql.split(`
`);return a.jsxs("div",{className:"space-y-6 animate-in fade-in duration-200",children:[a.jsxs("div",{className:"bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4",children:[a.jsxs("button",{onClick:()=>T(null),className:"inline-flex items-center gap-2.5 text-sm font-black text-slate-700 hover:text-emerald-700 bg-slate-100 hover:bg-emerald-50 px-4 py-2.5 rounded-xl transition-all w-fit",children:[a.jsx(m,{className:"w-4 h-4"}),"Kembali ke Daftar Bagian SQL"]}),a.jsxs("div",{className:"flex flex-wrap items-center gap-2.5",children:[a.jsxs("button",{onClick:n=>b(t,n),className:"inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-black bg-slate-100 text-slate-700 hover:bg-slate-200 transition-all",children:[a.jsx(j,{className:"w-4 h-4 text-slate-600"}),"Unduh ",t.fileName]}),a.jsx("button",{onClick:n=>k(t.sql,t.id,n),className:`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black shadow-sm transition-all ${o===t.id?"bg-emerald-600 text-white ring-4 ring-emerald-100":"bg-slate-900 hover:bg-emerald-600 text-white"}`,children:o===t.id?a.jsxs(a.Fragment,{children:[a.jsx(c,{className:"w-4 h-4"}),"Skrip SQL Berhasil Disalin!"]}):a.jsxs(a.Fragment,{children:[a.jsx(A,{className:"w-4 h-4"}),"Salin Full Script SQL"]})})]})]}),a.jsxs("div",{className:"bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6",children:[a.jsxs("div",{className:"flex flex-wrap items-center gap-2.5",children:[a.jsx("span",{className:"px-3 py-1 rounded-lg bg-slate-900 text-white text-xs font-black tracking-wider uppercase",children:t.partNumber}),a.jsx("span",{className:`px-3 py-1 rounded-lg text-xs font-black border ${t.badgeColor}`,children:t.badgeText}),a.jsxs("span",{className:"text-xs font-semibold text-slate-400 flex items-center gap-1.5 ml-auto",children:[a.jsx(x,{className:"w-3.5 h-3.5"}),t.updatedAtLabel]})]}),a.jsxs("div",{children:[a.jsx("h1",{className:"text-xl sm:text-2xl font-black text-slate-900 tracking-tight leading-snug",children:t.title}),a.jsx("p",{className:"text-sm text-slate-600 mt-2 leading-relaxed",children:t.subtitle})]}),a.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-4 pt-2",children:[a.jsxs("div",{className:"bg-slate-50 rounded-2xl p-4 border border-slate-200/80",children:[a.jsxs("h3",{className:"text-xs font-black text-slate-700 uppercase tracking-wider mb-3 flex items-center gap-2",children:[a.jsx(w,{className:"w-4 h-4 text-emerald-600"}),"Rincian Perubahan pada Bagian Ini"]}),a.jsx("ul",{className:"space-y-2",children:t.changeHighlights.map((n,_)=>a.jsxs("li",{className:"text-xs text-slate-600 flex items-start gap-2 leading-relaxed",children:[a.jsx("span",{className:"w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 font-black text-xs flex items-center justify-center shrink-0 mt-0.5",children:_+1}),a.jsx("span",{children:n})]},_))})]}),a.jsxs("div",{className:"bg-slate-50 rounded-2xl p-4 border border-slate-200/80",children:[a.jsxs("h3",{className:"text-xs font-black text-slate-700 uppercase tracking-wider mb-3 flex items-center gap-2",children:[a.jsx(N,{className:"w-4 h-4 text-indigo-600"}),"Tabel, Kolom, View & Bucket Terdampak"]}),a.jsx("div",{className:"flex flex-wrap gap-1.5",children:t.affectedObjects.map((n,_)=>a.jsx("span",{className:"px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs font-mono font-semibold text-slate-700",children:n},_))}),a.jsxs("div",{className:"mt-4 pt-3 border-t border-slate-200/70 flex items-center justify-between text-xs text-slate-500",children:[a.jsxs("span",{children:["Total Baris Skrip: ",a.jsxs("strong",{className:"text-slate-800",children:[i.length," baris"]})]}),a.jsxs("span",{children:["Sifat Eksekusi: ",a.jsx("strong",{className:"text-emerald-700",children:"Idempoten (Aman Dijalankan Ulang)"})]})]})]})]})]}),a.jsxs("div",{className:"bg-slate-900 rounded-3xl border border-slate-800 shadow-xl overflow-hidden",children:[a.jsxs("div",{className:"bg-slate-950/80 px-5 py-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3",children:[a.jsxs("div",{className:"flex items-center gap-3",children:[a.jsxs("div",{className:"flex items-center gap-1.5",children:[a.jsx("span",{className:"w-3 h-3 rounded-full bg-rose-500/80"}),a.jsx("span",{className:"w-3 h-3 rounded-full bg-amber-500/80"}),a.jsx("span",{className:"w-3 h-3 rounded-full bg-emerald-500/80"})]}),a.jsxs("span",{className:"text-xs font-mono font-bold text-slate-300 flex items-center gap-2",children:[a.jsx(M,{className:"w-3.5 h-3.5 text-emerald-400"}),t.fileName]})]}),a.jsx("div",{className:"flex items-center gap-2",children:a.jsx("button",{onClick:n=>k(t.sql,t.id,n),className:`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${o===t.id?"bg-emerald-500 text-white":"bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700"}`,children:o===t.id?a.jsxs(a.Fragment,{children:[a.jsx(P,{className:"w-3.5 h-3.5"}),"Tersalin"]}):a.jsxs(a.Fragment,{children:[a.jsx(A,{className:"w-3.5 h-3.5"}),"Copy SQL"]})})})]}),a.jsx("div",{className:"p-4 sm:p-6 overflow-x-auto max-h-[680px] overflow-y-auto custom-scrollbar",children:a.jsx("pre",{className:"text-xs sm:text-[13px] font-mono leading-relaxed text-emerald-300 select-all",children:a.jsx("code",{children:t.sql})})})]}),a.jsxs("div",{className:"flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2",children:[l?a.jsxs("button",{onClick:()=>{T(l.id),window.scrollTo({top:0,behavior:"smooth"})},className:"flex items-center gap-3 p-4 rounded-2xl bg-white border border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/40 transition-all text-left",children:[a.jsx(m,{className:"w-4 h-4 text-slate-400 shrink-0"}),a.jsxs("div",{children:[a.jsxs("p",{className:"text-xs font-black text-slate-400 uppercase tracking-wider",children:["Sebelumnya (",l.partNumber,")"]}),a.jsx("p",{className:"text-xs font-bold text-slate-800 line-clamp-1",children:l.title})]})]}):a.jsx("div",{}),E&&a.jsxs("button",{onClick:()=>{T(E.id),window.scrollTo({top:0,behavior:"smooth"})},className:"flex items-center justify-end gap-3 p-4 rounded-2xl bg-white border border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/40 transition-all text-right sm:ml-auto",children:[a.jsxs("div",{children:[a.jsxs("p",{className:"text-xs font-black text-slate-400 uppercase tracking-wider",children:["Selanjutnya (",E.partNumber,")"]}),a.jsx("p",{className:"text-xs font-bold text-slate-800 line-clamp-1",children:E.title})]}),a.jsx(O,{className:"w-4 h-4 text-slate-400 shrink-0"})]})]})]})}return a.jsxs("div",{className:"space-y-6 animate-in fade-in duration-200",children:[a.jsxs("div",{className:"bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm",children:[a.jsxs("div",{className:"flex flex-col lg:flex-row lg:items-center justify-between gap-6",children:[a.jsxs("div",{className:"space-y-2 max-w-3xl",children:[a.jsxs("div",{className:"inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-black uppercase tracking-wider",children:[a.jsx(N,{className:"w-3.5 h-3.5"}),"Supabase SQL Editor Center"]}),a.jsx("h1",{className:"text-2xl sm:text-3xl font-black text-slate-900 tracking-tight",children:"Daftar Skrip SQL Editor Terbaru"}),a.jsxs("p",{className:"text-sm text-slate-600 leading-relaxed",children:["Kumpulan skrip SQL Editor terbaru berdasarkan bagian-bagian modul yang mengalami penambahan fitur, perubahan kolom, kebijakan RLS, maupun optimasi database. ",a.jsx("strong",{children:"Klik salah satu bagian pada daftar di bawah"})," untuk membuka halaman ",a.jsx("em",{children:"Full Script"}),"."]})]}),a.jsx("div",{className:"flex flex-wrap items-center gap-3 shrink-0",children:a.jsxs("button",{onClick:()=>T("all-in-one-latest"),className:"inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black shadow-sm transition-all",children:[a.jsx(v,{className:"w-4 h-4"}),"Buka Master Full Script (Semua Bagian)"]})})]}),a.jsxs("div",{className:"mt-6 pt-6 border-t border-slate-100 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4",children:[a.jsxs("div",{className:"relative flex-1 max-w-md",children:[a.jsx(f,{className:"w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"}),a.jsx("input",{type:"text",value:d,onChange:e=>L(e.target.value),placeholder:"Cari nama tabel, kolom (mis. file_name, potensi_gtk, akun_pegawai)...",className:"w-full pl-10 pr-4 py-2.5 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"})]}),a.jsx("div",{className:"flex flex-wrap items-center gap-1.5",children:[{id:"SEMUA",label:"Semua Bagian"},{id:"GABUNGAN",label:"Master Gabungan"},{id:"PERBAIKAN_KOLOM",label:"Perbaikan Error 42703"},{id:"FITUR_BARU",label:"Potensi & Manajerial GTK"},{id:"OPTIMASI",label:"Optimasi & Indeks"},{id:"TABEL_PENDUKUNG",label:"Tabel Pendukung"}].map(e=>a.jsx("button",{onClick:()=>S(e.id),className:`px-3 py-2 rounded-xl text-xs font-bold transition-all ${u===e.id?"bg-slate-900 text-white shadow-sm":"bg-slate-100 text-slate-600 hover:bg-slate-200"}`,children:e.label},e.id))})]})]}),a.jsxs("div",{className:"bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden",children:[a.jsxs("div",{className:"px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between",children:[a.jsxs("div",{className:"flex items-center gap-2",children:[a.jsx(y,{className:"w-4 h-4 text-slate-600"}),a.jsxs("h2",{className:"text-xs font-black text-slate-700 uppercase tracking-wider",children:["Daftar Bagian Perubahan Skrip SQL (",g.length," Bagian)"]})]}),a.jsx("span",{className:"text-xs font-semibold text-slate-500 hidden sm:inline",children:"Klik item pada list untuk membuka halaman Full Script"})]}),g.length===0?a.jsxs("div",{className:"p-12 text-center space-y-2",children:[a.jsx(N,{className:"w-10 h-10 text-slate-300 mx-auto"}),a.jsx("p",{className:"text-sm font-bold text-slate-700",children:"Tidak ada bagian SQL yang cocok dengan pencarian Anda"}),a.jsx("p",{className:"text-xs text-slate-500",children:'Coba gunakan kata kunci lain atau pilih kategori "Semua Bagian".'})]}):a.jsx("div",{className:"divide-y divide-slate-200",children:g.map(e=>{const l=e.sql.split(`
`).length,E=o===e.id;return a.jsxs("div",{onClick:()=>{T(e.id),window.scrollTo({top:0,behavior:"smooth"})},role:"button",tabIndex:0,onKeyDown:i=>{(i.key==="Enter"||i.key===" ")&&(i.preventDefault(),T(e.id),window.scrollTo({top:0,behavior:"smooth"}))},className:"p-5 sm:p-6 hover:bg-emerald-50/40 transition-all cursor-pointer group flex flex-col lg:flex-row lg:items-center justify-between gap-4",children:[a.jsxs("div",{className:"space-y-2.5 flex-1 min-w-0",children:[a.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[a.jsx("span",{className:"px-2.5 py-0.5 rounded-md bg-slate-900 text-white text-xs font-black tracking-wider uppercase",children:e.partNumber}),a.jsx("span",{className:`px-2.5 py-0.5 rounded-md text-xs font-black border ${e.badgeColor}`,children:e.badgeText}),a.jsxs("span",{className:"text-xs font-medium text-slate-400",children:["• ",l," baris SQL"]})]}),a.jsx("h3",{className:"text-base sm:text-lg font-black text-slate-900 group-hover:text-emerald-700 transition-colors leading-snug",children:e.title}),a.jsx("p",{className:"text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2",children:e.subtitle}),a.jsx("div",{className:"flex flex-wrap items-center gap-1.5 pt-1",children:e.affectedObjects.map((i,n)=>a.jsx("span",{className:"px-2 py-0.5 rounded bg-slate-100 group-hover:bg-white border border-slate-200 text-xs font-mono font-semibold text-slate-700",children:i},n))})]}),a.jsxs("div",{className:"flex items-center gap-2.5 shrink-0 pt-2 lg:pt-0 border-t lg:border-t-0 border-slate-100",children:[a.jsx("button",{type:"button",onClick:i=>k(e.sql,e.id,i),className:`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold border transition-all ${E?"bg-emerald-600 text-white border-emerald-600":"bg-white hover:bg-slate-100 text-slate-700 border-slate-200"}`,title:"Salin langsung skrip bagian ini",children:E?a.jsxs(a.Fragment,{children:[a.jsx(c,{className:"w-3.5 h-3.5"}),"Disalin"]}):a.jsxs(a.Fragment,{children:[a.jsx(A,{className:"w-3.5 h-3.5"}),"Salin Cepat"]})}),a.jsxs("div",{className:"inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 group-hover:bg-emerald-600 text-white text-xs font-black transition-all",children:[a.jsx(B,{className:"w-4 h-4"}),a.jsx("span",{children:"Lihat Full Script"}),a.jsx(O,{className:"w-4 h-4 group-hover:translate-x-0.5 transition-transform"})]})]})]},e.id)})})]})]})}export{ta as AdminSqlScripts};
