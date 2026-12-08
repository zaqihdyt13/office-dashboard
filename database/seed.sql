
BEGIN;

-- OFFICES
INSERT INTO offices (name)
VALUES
    ('Jakarta'),
    ('Surabaya')
ON CONFLICT (name) DO NOTHING;

-- USERS
INSERT INTO users (name, email, password_hash)
VALUES
    (
        'Superadmin',
        'admin@example.com',
        '$argon2id$v=19$m=65536,t=3,p=4$V5Rw+J6wMZmUUtKmGNn38A$ZJ0zUCgOKgEsGq8uwfoOU+8VVNXadG4zuCGiAxd3Kk8'
    ),
    (
        'Jakarta User',
        'jakarta@example.com',
        '$argon2id$v=19$m=65536,t=3,p=4$hwp9wht/VH/hpEL03HpkQQ$wT9JVLCvc02322oczSKA6wtzB3Je64n6V92ktzDqFok'
    ),
    (
        'Surabaya User',
        'surabaya@example.com',
        '$argon2id$v=19$m=65536,t=3,p=4$qRFuR9M/zmrE2Qx9SzzH+Q$wPyyAASl2N7sJfVByUzT8tFyduE+v21sbEVEyECGf8s'
    ),
    (
        'Manager',
        'manager@example.com',
        '$argon2id$v=19$m=65536,t=3,p=4$5YtGiPip0MH/L29HqPRjEA$8V2Q1o/BDY4n3qfHciofZly8GZGT5CHa4exV/xTitf0'
    )
ON CONFLICT (email) DO NOTHING;

-- USER PERMISSIONS
WITH seed_permissions(email, permission) AS (
    VALUES
        -- Superadmin
        ('admin@example.com', 'dashboard.charts'),
        ('admin@example.com', 'dashboard.table'),
        ('admin@example.com', 'component-library.view'),
        ('admin@example.com', 'users.manage'),

        -- Jakarta User
        ('jakarta@example.com', 'dashboard.charts'),

        -- Surabaya User
        ('surabaya@example.com', 'dashboard.table'),

        -- Manager
        ('manager@example.com', 'dashboard.charts'),
        ('manager@example.com', 'dashboard.table'),
        ('manager@example.com', 'component-library.view')
)
INSERT INTO user_permissions (user_id, permission)
SELECT u.id, sp.permission
FROM seed_permissions sp
JOIN users u ON u.email = sp.email
ON CONFLICT (user_id, permission) DO NOTHING;

-- USER OFFICE SCOPES
WITH seed_scopes(email, office_name) AS (
    VALUES
        -- Superadmin: all offices
        ('admin@example.com', 'Jakarta'),
        ('admin@example.com', 'Surabaya'),

        -- Jakarta User: Jakarta only
        ('jakarta@example.com', 'Jakarta'),

        -- Surabaya User: Surabaya only
        ('surabaya@example.com', 'Surabaya'),

        -- Manager: all offices
        ('manager@example.com', 'Jakarta'),
        ('manager@example.com', 'Surabaya')
)
INSERT INTO user_office_scopes (user_id, office_id)
SELECT u.id, o.id
FROM seed_scopes ss
JOIN users u ON u.email = ss.email
JOIN offices o ON o.name = ss.office_name
ON CONFLICT (user_id, office_id) DO NOTHING;

-- DASHBOARD RECORDS
WITH seed_records (
    office_name,
    title,
    category,
    amount,
    record_date
) AS (
    VALUES
        -- Jakarta
        ('Jakarta', 'Laptop Purchase', 'Equipment', 15000000, DATE '2026-01-10'),
        ('Jakarta', 'Office Supplies', 'Supplies', 2500000, DATE '2026-02-15'),
        ('Jakarta', 'Server Maintenance', 'IT', 5000000, DATE '2026-03-20'),
        ('Jakarta', 'Office Renovation', 'Maintenance', 12000000, DATE '2026-04-05'),
        ('Jakarta', 'Internet Subscription', 'IT', 1800000, DATE '2026-05-12'),
        ('Jakarta', 'Employee Training', 'Training', 3500000, DATE '2026-06-18'),

        -- Surabaya
        ('Surabaya', 'Monitor Purchase', 'Equipment', 8000000, DATE '2026-01-12'),
        ('Surabaya', 'Office Supplies', 'Supplies', 1000000, DATE '2026-02-17'),
        ('Surabaya', 'Internet Subscription', 'IT', 1500000, DATE '2026-03-22'),
        ('Surabaya', 'Air Conditioner Maintenance', 'Maintenance', 4000000, DATE '2026-04-08'),
        ('Surabaya', 'Employee Training', 'Training', 2500000, DATE '2026-05-15'),
        ('Surabaya', 'Printer Purchase', 'Equipment', 6000000, DATE '2026-06-20')
)
INSERT INTO dashboard_records (
    office_id,
    title,
    category,
    amount,
    record_date
)
SELECT
    o.id,
    sr.title,
    sr.category,
    sr.amount,
    sr.record_date
FROM seed_records sr
JOIN offices o ON o.name = sr.office_name
WHERE NOT EXISTS (
    SELECT 1
    FROM dashboard_records dr
    WHERE dr.office_id = o.id
      AND dr.title = sr.title
      AND dr.category = sr.category
      AND dr.amount = sr.amount
      AND dr.record_date = sr.record_date
);

COMMIT;
