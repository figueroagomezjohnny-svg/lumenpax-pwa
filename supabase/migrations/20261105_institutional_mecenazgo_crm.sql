-- ========================================================================================
-- Migración: CRM de Mecenazgo Institucional Católico y Libro Contable de Donaciones
-- LumenPax · Versión Beta Fundacional / Preparación Versión 1.0
-- ========================================================================================

-- 1. Tabla de Gestión CRM para Prospección y Mecenazgo de Instituciones Católicas (15 Idiomas)
CREATE TABLE IF NOT EXISTS institutional_mecenazgo_crm (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    institution_name TEXT NOT NULL,
    institution_type TEXT NOT NULL CHECK (institution_type IN ('seminary', 'university', 'school', 'diocese', 'movement')),
    country_code TEXT NOT NULL,
    language_code TEXT NOT NULL DEFAULT 'es',
    contact_role TEXT,
    contact_name TEXT,
    contact_email TEXT,
    website_url TEXT,
    status TEXT NOT NULL DEFAULT 'lead' CHECK (status IN ('lead', 'contacted', 'in_conversation', 'seeking_sponsor', 'active_sponsored')),
    sponsor_name TEXT,
    sponsor_email TEXT,
    is_public_for_sponsorship BOOLEAN DEFAULT false,
    notes TEXT,
    last_contacted_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Índices de consulta rápida
CREATE INDEX IF NOT EXISTS idx_mecenazgo_country_lang ON institutional_mecenazgo_crm(country_code, language_code);
CREATE INDEX IF NOT EXISTS idx_mecenazgo_status ON institutional_mecenazgo_crm(status);
CREATE INDEX IF NOT EXISTS idx_mecenazgo_public ON institutional_mecenazgo_crm(is_public_for_sponsorship) WHERE is_public_for_sponsorship = true;

-- 2. Tabla Contable de Donaciones y Aportes Voluntarios (Para Versión 1.0)
CREATE TABLE IF NOT EXISTS donations_ledger (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    donor_country_code TEXT NOT NULL,
    frequency TEXT NOT NULL CHECK (frequency IN ('one_time', 'monthly', 'quarterly', 'semiannual', 'annual')),
    amount_original NUMERIC,
    currency_original TEXT,
    amount_ves_settled NUMERIC,
    payment_channel TEXT NOT NULL CHECK (payment_channel IN ('cobro_card', 'crixto_binance', 'mecenazgo_b2b')),
    igtf_provision_3pct NUMERIC,
    igtf_provision NUMERIC,
    notes TEXT
);

CREATE INDEX IF NOT EXISTS idx_donations_created_at ON donations_ledger(created_at);
