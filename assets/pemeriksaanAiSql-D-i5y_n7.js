const e=`-- =====================================================================================
-- SQL EDITOR & RLS: PENYIMPANAN HASIL PEMERIKSAAN OTOMATIS AI (7 KRITERIA)
-- Tabel Target: public.entry_dokumen
-- Aman dijalankan berulang kali (Idempotent / Non-Destructive)
-- =====================================================================================

BEGIN;

-- 1. Tambahkan kolom penyimpanan hasil pemeriksaan AI pada tabel public.entry_dokumen
ALTER TABLE public.entry_dokumen ADD COLUMN IF NOT EXISTS ai_status TEXT;
ALTER TABLE public.entry_dokumen ADD COLUMN IF NOT EXISTS ai_skor INTEGER;
ALTER TABLE public.entry_dokumen ADD COLUMN IF NOT EXISTS ai_ringkasan TEXT;
ALTER TABLE public.entry_dokumen ADD COLUMN IF NOT EXISTS ai_alasan_penolakan TEXT;
ALTER TABLE public.entry_dokumen ADD COLUMN IF NOT EXISTS ai_kriteria JSONB;
ALTER TABLE public.entry_dokumen ADD COLUMN IF NOT EXISTS ai_hasil_lengkap JSONB;
ALTER TABLE public.entry_dokumen ADD COLUMN IF NOT EXISTS ai_model TEXT;
ALTER TABLE public.entry_dokumen ADD COLUMN IF NOT EXISTS ai_checked_at TIMESTAMPTZ;

-- Pastikan kolom pendukung verifikasi & penolakan juga tersedia
ALTER TABLE public.entry_dokumen ADD COLUMN IF NOT EXISTS status_verifikasi TEXT DEFAULT 'Menunggu';
ALTER TABLE public.entry_dokumen ADD COLUMN IF NOT EXISTS catatan_penolakan TEXT;
ALTER TABLE public.entry_dokumen ADD COLUMN IF NOT EXISTS alasan_penolakan TEXT;
ALTER TABLE public.entry_dokumen ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ DEFAULT NOW();

-- 2. Validasi nilai status hasil pemeriksaan AI
ALTER TABLE public.entry_dokumen DROP CONSTRAINT IF EXISTS entry_dokumen_ai_status_check;
ALTER TABLE public.entry_dokumen
  ADD CONSTRAINT entry_dokumen_ai_status_check
  CHECK (ai_status IS NULL OR ai_status IN ('VALID', 'TIDAK_VALID', 'PERLU_TINJAUAN'));

-- 3. Validasi rentang skor keabsahan AI (0 - 100)
ALTER TABLE public.entry_dokumen DROP CONSTRAINT IF EXISTS entry_dokumen_ai_skor_check;
ALTER TABLE public.entry_dokumen
  ADD CONSTRAINT entry_dokumen_ai_skor_check
  CHECK (ai_skor IS NULL OR (ai_skor >= 0 AND ai_skor <= 100));

-- 4. Indeks untuk mempercepat filter & pengurutan hasil pemeriksaan AI
CREATE INDEX IF NOT EXISTS idx_entry_dokumen_ai_status
  ON public.entry_dokumen (ai_status);

CREATE INDEX IF NOT EXISTS idx_entry_dokumen_ai_checked_at
  ON public.entry_dokumen (ai_checked_at DESC);

-- 5. Aktifkan Row Level Security (RLS) pada tabel public.entry_dokumen
ALTER TABLE public.entry_dokumen ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public Select entry_dokumen" ON public.entry_dokumen;
CREATE POLICY "Public Select entry_dokumen"
  ON public.entry_dokumen
  FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Public Insert entry_dokumen" ON public.entry_dokumen;
CREATE POLICY "Public Insert entry_dokumen"
  ON public.entry_dokumen
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "Public Update entry_dokumen" ON public.entry_dokumen;
CREATE POLICY "Public Update entry_dokumen"
  ON public.entry_dokumen
  FOR UPDATE
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

DROP POLICY IF EXISTS "Public Delete entry_dokumen" ON public.entry_dokumen;
CREATE POLICY "Public Delete entry_dokumen"
  ON public.entry_dokumen
  FOR DELETE
  TO anon, authenticated
  USING (true);

-- 6. Pastikan hak akses role anon & authenticated aktif
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.entry_dokumen TO anon, authenticated;

COMMIT;

-- 7. Muat ulang schema cache PostgREST agar kolom baru langsung terbaca API
NOTIFY pgrst, 'reload schema';
`;export{e as P};
