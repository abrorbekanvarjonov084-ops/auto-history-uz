-- AUTO HISTORY UZ: Repair History Database Schema
-- Prompt 19/50: PostgreSQL schema for repair_records, repair_parts, repair_evidence, repair_approvals

CREATE TABLE IF NOT EXISTS repair_records (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    vehicle_id UUID NOT NULL,
    workshop_id UUID NOT NULL,
    work_order_number VARCHAR(64) NOT NULL UNIQUE,
    arrival_date TIMESTAMPTZ NOT NULL,
    completion_date TIMESTAMPTZ,
    mileage INTEGER NOT NULL CHECK (mileage >= 0),
    complaint_description TEXT NOT NULL,
    diagnosis TEXT,
    repair_summary TEXT,
    labor_cost NUMERIC(15, 2) NOT NULL DEFAULT 0.00 CHECK (labor_cost >= 0),
    parts_cost NUMERIC(15, 2) NOT NULL DEFAULT 0.00 CHECK (parts_cost >= 0),
    total_cost NUMERIC(15, 2) NOT NULL DEFAULT 0.00 CHECK (total_cost >= 0),
    currency VARCHAR(3) NOT NULL DEFAULT 'UZS',
    record_status VARCHAR(32) NOT NULL DEFAULT 'RECEIVED',
    verification_status VARCHAR(32) NOT NULL DEFAULT 'WORKSHOP_SUBMITTED',
    created_by UUID NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
    CONSTRAINT chk_dates CHECK (completion_date IS NULL OR completion_date >= arrival_date)
);

CREATE TABLE IF NOT EXISTS repair_parts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    repair_record_id UUID NOT NULL REFERENCES repair_records(id) ON DELETE CASCADE,
    vehicle_part_id VARCHAR(64) NOT NULL,
    operation_type VARCHAR(32) NOT NULL, -- 'REPLACED', 'REPAIRED', 'INSPECTED', 'REPAINTED'
    part_description VARCHAR(255) NOT NULL,
    manufacturer VARCHAR(128),
    part_condition VARCHAR(32) NOT NULL, -- 'NEW_ORIGINAL', 'OEM', 'USED', 'AFTERMARKET'
    replacement_type VARCHAR(32),
    notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

CREATE TABLE IF NOT EXISTS repair_evidence (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    repair_record_id UUID NOT NULL REFERENCES repair_records(id) ON DELETE CASCADE,
    evidence_type VARCHAR(32) NOT NULL, -- 'BEFORE_REPAIR', 'DURING_REPAIR', 'AFTER_REPAIR', 'PART_REPLACEMENT', 'DOCUMENT'
    storage_path TEXT NOT NULL,
    sha256_hash VARCHAR(64) NOT NULL,
    mime_type VARCHAR(64) NOT NULL,
    file_size_bytes INTEGER NOT NULL,
    captured_at TIMESTAMPTZ,
    uploaded_by UUID NOT NULL,
    verification_status VARCHAR(32) NOT NULL DEFAULT 'PENDING_REVIEW',
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

CREATE TABLE IF NOT EXISTS repair_approvals (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    repair_record_id UUID NOT NULL REFERENCES repair_records(id) ON DELETE CASCADE,
    approved_by UUID NOT NULL,
    approval_type VARCHAR(32) NOT NULL, -- 'CUSTOMER_CONFIRMATION', 'WORKSHOP_ADMIN_SIGNOFF', 'EXPERT_ATTESTATION'
    approved_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
    approval_status VARCHAR(32) NOT NULL DEFAULT 'APPROVED',
    ip_address INET,
    notes TEXT
);

-- Indexes for ultra-fast query performance (Prompt 19 & 49)
CREATE INDEX IF NOT EXISTS idx_repair_records_vehicle ON repair_records(vehicle_id);
CREATE INDEX IF NOT EXISTS idx_repair_records_workshop ON repair_records(workshop_id);
CREATE INDEX IF NOT EXISTS idx_repair_records_status ON repair_records(record_status);
CREATE INDEX IF NOT EXISTS idx_repair_parts_record ON repair_parts(repair_record_id);
CREATE INDEX IF NOT EXISTS idx_repair_evidence_record ON repair_evidence(repair_record_id);
