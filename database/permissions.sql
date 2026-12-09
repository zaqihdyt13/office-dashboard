-- Create application role if it does not exist
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1
        FROM pg_roles
        WHERE rolname = 'office_app'
    ) THEN
        EXECUTE '
            CREATE ROLE office_app
            WITH LOGIN
            NOSUPERUSER
            NOCREATEDB
            NOCREATEROLE
            NOINHERIT
            NOREPLICATION
            NOBYPASSRLS
        ';
    END IF;
END
$$;

-- Ensure application role has the correct security attributes
ALTER ROLE office_app
WITH LOGIN
NOSUPERUSER
NOCREATEDB
NOCREATEROLE
NOINHERIT
NOREPLICATION
NOBYPASSRLS;


-- Database and schema access
GRANT USAGE ON SCHEMA public TO office_app;


-- Table permissions
GRANT SELECT ON
    users,
    user_permissions,
    user_office_scopes,
    offices,
    dashboard_records
TO office_app;


-- User management permissions
GRANT INSERT, UPDATE, DELETE ON users TO office_app;

GRANT INSERT, DELETE ON
    user_permissions,
    user_office_scopes
TO office_app;


-- Enable Row Level Security
ALTER TABLE dashboard_records
ENABLE ROW LEVEL SECURITY;

ALTER TABLE dashboard_records
FORCE ROW LEVEL SECURITY;


-- Office-based access policy
DROP POLICY IF EXISTS dashboard_records_office_scope_select
ON dashboard_records;

CREATE POLICY dashboard_records_office_scope_select
ON dashboard_records
FOR SELECT
TO office_app
USING (
    EXISTS (
        SELECT 1
        FROM user_office_scopes
        WHERE user_office_scopes.user_id =
            NULLIF(
                current_setting('app.current_user_id', true),
                ''
            )::UUID
            AND user_office_scopes.office_id =
                dashboard_records.office_id
    )
);
