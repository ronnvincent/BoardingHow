-- ============================================================
-- BoardingHow — Supabase SQL Schema
-- Run this in the Supabase SQL Editor (Dashboard > SQL Editor)
-- ============================================================

-- ────────────────────────────────────────────────────────────
-- 0. EXTENSIONS
-- ────────────────────────────────────────────────────────────
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ────────────────────────────────────────────────────────────
-- 1. CUSTOM ENUMS
-- ────────────────────────────────────────────────────────────
CREATE TYPE user_role    AS ENUM ('owner', 'manager', 'tenant');
CREATE TYPE bed_status   AS ENUM ('available', 'occupied', 'maintenance');
CREATE TYPE lease_status AS ENUM ('active', 'expired', 'terminated');
CREATE TYPE payment_status AS ENUM ('paid', 'pending', 'overdue');
CREATE TYPE payment_method AS ENUM ('cash', 'gcash', 'bank_transfer', 'online');
CREATE TYPE request_status AS ENUM ('open', 'in_progress', 'resolved', 'closed');

-- ────────────────────────────────────────────────────────────
-- 2. PROFILES TABLE (extends Supabase auth.users)
-- ────────────────────────────────────────────────────────────
CREATE TABLE profiles (
    id              UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email           TEXT NOT NULL,
    full_name       TEXT NOT NULL,
    phone           TEXT,
    role            user_role NOT NULL DEFAULT 'tenant',
    avatar_url      TEXT,
    emergency_contact_name  TEXT,
    emergency_contact_phone TEXT,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Auto-create a profile row when a new user signs up
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (id, email, full_name, role)
    VALUES (
        NEW.id,
        NEW.email,
        COALESCE(NEW.raw_user_meta_data->>'full_name', 'New User'),
        COALESCE((NEW.raw_user_meta_data->>'role')::user_role, 'tenant')
    );
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- ────────────────────────────────────────────────────────────
-- 3. PROPERTIES TABLE
-- ────────────────────────────────────────────────────────────
CREATE TABLE properties (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name            TEXT NOT NULL,
    address         TEXT NOT NULL,
    city            TEXT,
    description     TEXT,
    manager_id      UUID REFERENCES profiles(id) ON DELETE SET NULL,
    created_by      UUID NOT NULL REFERENCES profiles(id),
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ────────────────────────────────────────────────────────────
-- 4. ROOMS TABLE
-- ────────────────────────────────────────────────────────────
CREATE TABLE rooms (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    property_id     UUID NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
    room_number     TEXT NOT NULL,
    floor           INT DEFAULT 1,
    room_type       TEXT DEFAULT 'standard',
    max_beds        INT NOT NULL DEFAULT 4,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (property_id, room_number)
);

-- ────────────────────────────────────────────────────────────
-- 5. BEDS TABLE
-- ────────────────────────────────────────────────────────────
CREATE TABLE beds (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    room_id         UUID NOT NULL REFERENCES rooms(id) ON DELETE CASCADE,
    bed_label       TEXT NOT NULL,           -- e.g. "Bed A", "Upper Bunk 1"
    monthly_rate    NUMERIC(10,2) NOT NULL DEFAULT 0,
    status          bed_status NOT NULL DEFAULT 'available',
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (room_id, bed_label)
);

-- ────────────────────────────────────────────────────────────
-- 6. LEASES TABLE
-- ────────────────────────────────────────────────────────────
CREATE TABLE leases (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id       UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    bed_id          UUID NOT NULL REFERENCES beds(id) ON DELETE CASCADE,
    start_date      DATE NOT NULL,
    end_date        DATE,
    monthly_rate    NUMERIC(10,2) NOT NULL,
    deposit_amount  NUMERIC(10,2) DEFAULT 0,
    status          lease_status NOT NULL DEFAULT 'active',
    notes           TEXT,
    created_by      UUID NOT NULL REFERENCES profiles(id),
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ────────────────────────────────────────────────────────────
-- 7. PAYMENTS TABLE
-- ────────────────────────────────────────────────────────────
CREATE TABLE payments (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    lease_id        UUID NOT NULL REFERENCES leases(id) ON DELETE CASCADE,
    tenant_id       UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    amount          NUMERIC(10,2) NOT NULL,
    payment_date    DATE NOT NULL DEFAULT CURRENT_DATE,
    due_date        DATE NOT NULL,
    method          payment_method NOT NULL DEFAULT 'cash',
    status          payment_status NOT NULL DEFAULT 'pending',
    reference_no    TEXT,
    notes           TEXT,
    recorded_by     UUID REFERENCES profiles(id),
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ────────────────────────────────────────────────────────────
-- 8. MAINTENANCE REQUESTS TABLE
-- ────────────────────────────────────────────────────────────
CREATE TABLE maintenance_requests (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id       UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    room_id         UUID NOT NULL REFERENCES rooms(id) ON DELETE CASCADE,
    subject         TEXT NOT NULL,
    description     TEXT NOT NULL,
    status          request_status NOT NULL DEFAULT 'open',
    resolved_at     TIMESTAMPTZ,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ────────────────────────────────────────────────────────────
-- 9. AUDIT LOG TABLE
-- ────────────────────────────────────────────────────────────
CREATE TABLE audit_logs (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id         UUID REFERENCES profiles(id) ON DELETE SET NULL,
    action          TEXT NOT NULL,           -- e.g. 'CREATE_TENANT', 'RECORD_PAYMENT'
    table_name      TEXT,
    record_id       UUID,
    details         JSONB,
    ip_address      TEXT,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ────────────────────────────────────────────────────────────
-- 10. UPDATED_AT TRIGGER FUNCTION
-- ────────────────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply auto-update trigger to all relevant tables
CREATE TRIGGER set_updated_at BEFORE UPDATE ON profiles              FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER set_updated_at BEFORE UPDATE ON properties            FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER set_updated_at BEFORE UPDATE ON rooms                 FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER set_updated_at BEFORE UPDATE ON beds                  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER set_updated_at BEFORE UPDATE ON leases                FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER set_updated_at BEFORE UPDATE ON maintenance_requests  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ────────────────────────────────────────────────────────────
-- 11. ROW LEVEL SECURITY (RLS) POLICIES
-- ────────────────────────────────────────────────────────────

-- Helper: Get current user's role
CREATE OR REPLACE FUNCTION get_my_role()
RETURNS user_role AS $$
    SELECT role FROM profiles WHERE id = auth.uid();
$$ LANGUAGE sql SECURITY DEFINER STABLE;

-- ── PROFILES ──
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
    ON profiles FOR SELECT
    USING (id = auth.uid());

CREATE POLICY "Owners can view all profiles"
    ON profiles FOR SELECT
    USING (get_my_role() = 'owner');

CREATE POLICY "Managers can view tenant profiles"
    ON profiles FOR SELECT
    USING (get_my_role() = 'manager' AND role = 'tenant');

CREATE POLICY "Users can update own profile"
    ON profiles FOR UPDATE
    USING (id = auth.uid())
    WITH CHECK (id = auth.uid());

CREATE POLICY "Owners can manage all profiles"
    ON profiles FOR ALL
    USING (get_my_role() = 'owner');

-- ── PROPERTIES ──
ALTER TABLE properties ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Owners can manage properties"
    ON properties FOR ALL
    USING (get_my_role() = 'owner');

CREATE POLICY "Managers can view assigned properties"
    ON properties FOR SELECT
    USING (manager_id = auth.uid());

CREATE POLICY "Tenants can view their property"
    ON properties FOR SELECT
    USING (
        get_my_role() = 'tenant'
        AND id IN (
            SELECT p.id FROM properties p
            JOIN rooms r ON r.property_id = p.id
            JOIN beds b ON b.room_id = r.id
            JOIN leases l ON l.bed_id = b.id
            WHERE l.tenant_id = auth.uid() AND l.status = 'active'
        )
    );

-- ── ROOMS ──
ALTER TABLE rooms ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Owners can manage rooms"
    ON rooms FOR ALL
    USING (get_my_role() = 'owner');

CREATE POLICY "Managers can view rooms of assigned properties"
    ON rooms FOR SELECT
    USING (
        property_id IN (
            SELECT id FROM properties WHERE manager_id = auth.uid()
        )
    );

CREATE POLICY "Managers can manage rooms of assigned properties"
    ON rooms FOR ALL
    USING (
        get_my_role() = 'manager'
        AND property_id IN (
            SELECT id FROM properties WHERE manager_id = auth.uid()
        )
    );

-- ── BEDS ──
ALTER TABLE beds ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Owners can manage beds"
    ON beds FOR ALL
    USING (get_my_role() = 'owner');

CREATE POLICY "Managers can view/manage beds in their properties"
    ON beds FOR ALL
    USING (
        get_my_role() = 'manager'
        AND room_id IN (
            SELECT r.id FROM rooms r
            JOIN properties p ON p.id = r.property_id
            WHERE p.manager_id = auth.uid()
        )
    );

CREATE POLICY "Tenants can view their own bed"
    ON beds FOR SELECT
    USING (
        id IN (
            SELECT bed_id FROM leases
            WHERE tenant_id = auth.uid() AND status = 'active'
        )
    );

-- ── LEASES ──
ALTER TABLE leases ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Owners can manage all leases"
    ON leases FOR ALL
    USING (get_my_role() = 'owner');

CREATE POLICY "Managers can manage leases in their properties"
    ON leases FOR ALL
    USING (
        get_my_role() = 'manager'
        AND bed_id IN (
            SELECT b.id FROM beds b
            JOIN rooms r ON r.id = b.room_id
            JOIN properties p ON p.id = r.property_id
            WHERE p.manager_id = auth.uid()
        )
    );

CREATE POLICY "Tenants can view own leases"
    ON leases FOR SELECT
    USING (tenant_id = auth.uid());

-- ── PAYMENTS ──
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Owners can view all payments"
    ON payments FOR SELECT
    USING (get_my_role() = 'owner');

CREATE POLICY "Managers can manage payments in their properties"
    ON payments FOR ALL
    USING (
        get_my_role() = 'manager'
        AND lease_id IN (
            SELECT l.id FROM leases l
            JOIN beds b ON b.id = l.bed_id
            JOIN rooms r ON r.id = b.room_id
            JOIN properties p ON p.id = r.property_id
            WHERE p.manager_id = auth.uid()
        )
    );

CREATE POLICY "Tenants can view own payments"
    ON payments FOR SELECT
    USING (tenant_id = auth.uid());

-- ── MAINTENANCE REQUESTS ──
ALTER TABLE maintenance_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Owners can view all requests"
    ON maintenance_requests FOR SELECT
    USING (get_my_role() = 'owner');

CREATE POLICY "Managers can manage requests in their properties"
    ON maintenance_requests FOR ALL
    USING (
        get_my_role() = 'manager'
        AND room_id IN (
            SELECT r.id FROM rooms r
            JOIN properties p ON p.id = r.property_id
            WHERE p.manager_id = auth.uid()
        )
    );

CREATE POLICY "Tenants can manage own requests"
    ON maintenance_requests FOR SELECT
    USING (tenant_id = auth.uid());

CREATE POLICY "Tenants can create requests"
    ON maintenance_requests FOR INSERT
    WITH CHECK (tenant_id = auth.uid());

CREATE POLICY "Tenants can update own requests"
    ON maintenance_requests FOR UPDATE
    USING (tenant_id = auth.uid());

-- ── AUDIT LOGS ──
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Only owners can view audit logs"
    ON audit_logs FOR SELECT
    USING (get_my_role() = 'owner');

CREATE POLICY "Authenticated users can insert audit logs"
    ON audit_logs FOR INSERT
    WITH CHECK (auth.uid() IS NOT NULL);

-- ────────────────────────────────────────────────────────────
-- 12. USEFUL INDEXES
-- ────────────────────────────────────────────────────────────
CREATE INDEX idx_profiles_role        ON profiles(role);
CREATE INDEX idx_beds_status          ON beds(status);
CREATE INDEX idx_beds_room_id         ON beds(room_id);
CREATE INDEX idx_leases_tenant_id     ON leases(tenant_id);
CREATE INDEX idx_leases_bed_id        ON leases(bed_id);
CREATE INDEX idx_leases_status        ON leases(status);
CREATE INDEX idx_payments_lease_id    ON payments(lease_id);
CREATE INDEX idx_payments_tenant_id   ON payments(tenant_id);
CREATE INDEX idx_payments_status      ON payments(status);
CREATE INDEX idx_payments_due_date    ON payments(due_date);
CREATE INDEX idx_maintenance_tenant   ON maintenance_requests(tenant_id);
CREATE INDEX idx_audit_logs_user      ON audit_logs(user_id);
CREATE INDEX idx_audit_logs_action    ON audit_logs(action);

-- ────────────────────────────────────────────────────────────
-- 13. DATABASE VIEWS (for dashboard aggregations)
-- ────────────────────────────────────────────────────────────

-- Owner dashboard: revenue summary
CREATE OR REPLACE VIEW v_revenue_summary AS
SELECT
    DATE_TRUNC('month', p.payment_date) AS month,
    COUNT(*)                            AS total_payments,
    SUM(p.amount)                       AS total_revenue,
    SUM(CASE WHEN p.status = 'paid' THEN p.amount ELSE 0 END) AS collected,
    SUM(CASE WHEN p.status = 'overdue' THEN p.amount ELSE 0 END) AS overdue_amount
FROM payments p
GROUP BY DATE_TRUNC('month', p.payment_date)
ORDER BY month DESC;

-- Occupancy overview
CREATE OR REPLACE VIEW v_occupancy_overview AS
SELECT
    pr.id   AS property_id,
    pr.name AS property_name,
    COUNT(b.id) AS total_beds,
    COUNT(CASE WHEN b.status = 'occupied' THEN 1 END)    AS occupied_beds,
    COUNT(CASE WHEN b.status = 'available' THEN 1 END)   AS available_beds,
    COUNT(CASE WHEN b.status = 'maintenance' THEN 1 END) AS maintenance_beds,
    ROUND(
        COUNT(CASE WHEN b.status = 'occupied' THEN 1 END)::NUMERIC /
        NULLIF(COUNT(b.id), 0) * 100, 1
    ) AS occupancy_rate
FROM properties pr
JOIN rooms r ON r.property_id = pr.id
JOIN beds b  ON b.room_id = r.id
GROUP BY pr.id, pr.name;

-- ============================================================
-- SCHEMA COMPLETE ✓
-- Next: Set your Supabase URL & anon key in the frontend.
-- ============================================================
