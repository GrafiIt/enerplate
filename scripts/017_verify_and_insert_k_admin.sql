-- K사 관리자 계정 확인 및 생성
-- 먼저 기존 데이터 확인
SELECT * FROM vehicle_users_k WHERE username = 'admin';

-- 기존 admin 사용자 삭제 (있다면)
DELETE FROM vehicle_users_k WHERE username = 'admin';

-- 새로운 admin 계정 삽입 (password_hash 컬럼에 평문 비밀번호 저장)
INSERT INTO vehicle_users_k (username, password_hash, is_admin, created_at, updated_at)
VALUES ('admin', '1024', true, NOW(), NOW());

-- 확인
SELECT * FROM vehicle_users_k;
