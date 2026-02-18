-- =========================
-- Seed: Users
-- =========================

INSERT OR IGNORE INTO users ( name, email, password_hash)
VALUES
('Demo User', 'demo@mail.com', 'demo'),
('Demo User_2', 'demo_2@mail.com', 'demo_2');


-- =========================
-- Seed: Todos
-- =========================

INSERT OR IGNORE INTO todos (title, description, completed, user_id)
VALUES
('Learn Express', 'Build a basic REST API', 0, 1),
('Create database schema', 'Users and Todos tables', 1, 1),
('Test endpoints', 'Check with Postman or frontend', 0, 1),
('Test endpoints', 'Check with Postman or frontend', 0, 2),
('Test endpoints', 'Check with Postman or frontend', 1, 2);
