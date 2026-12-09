-- OFFICE TABLE
CREATE TABLE IF NOT EXISTS offices (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL UNIQUE
);

-- USER TABLE
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- USER PERMISSION TABLE
CREATE TABLE IF NOT EXISTS user_permissions (
    user_id UUID NOT NULL
        REFERENCES users(id) ON DELETE CASCADE,

    permission VARCHAR(100) NOT NULL,

    PRIMARY KEY (user_id, permission),

    CHECK (
        permission IN (
            'dashboard.charts',
            'dashboard.table',
            'component-library.view',
            'users.manage'
        )
    )
);

-- USER OFFICE SCOPE TABLE
CREATE TABLE IF NOT EXISTS user_office_scopes (
    user_id UUID NOT NULL
        REFERENCES users(id) ON DELETE CASCADE,

    office_id UUID NOT NULL
        REFERENCES offices(id) ON DELETE CASCADE,

    PRIMARY KEY (user_id, office_id)
);

-- DASHBOARD RECORD TABLE
CREATE TABLE IF NOT EXISTS dashboard_records (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    office_id UUID NOT NULL
        REFERENCES offices(id),

    title VARCHAR(150) NOT NULL,
    category VARCHAR(100) NOT NULL,

    amount NUMERIC(15,2) NOT NULL DEFAULT 0,

    record_date DATE NOT NULL,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- INDEXES
CREATE INDEX IF NOT EXISTS idx_dashboard_records_office
ON dashboard_records(office_id);

CREATE INDEX IF NOT EXISTS idx_dashboard_records_date
ON dashboard_records(record_date);
