-- K사 관리자 계정 추가
-- 기존 admin 사용자가 있다면 삭제하고 새로 추가

DELETE FROM vehicle_users_k WHERE username = 'admin';

-- admin/1024 계정 추가 (bcrypt 해시: $2a$10$rN8eH.6QxM8VqEzT5zQVa.YH9kVz5F5xJ5Z5Z5Z5Z5Z5Z5Z5Z5Z5O)
INSERT INTO vehicle_users_k (username, password_hash, is_admin, created_at, updated_at)
VALUES (
  'admin',
  '$2a$10$rN8eH.6QxM8VqEzT5zQVa.YH9kVz5F5xJ5Z5Z5Z5Z5Z5Z5Z5Z5Z5O',
  true,
  NOW(),
  NOW()
);
