-- K사 차량관리 시스템 기본 관리자 계정 생성
-- admin / 1024

-- 기존 admin 사용자 삭제 (존재할 경우)
DELETE FROM vehicle_users_k WHERE username = 'admin';

-- 새로운 admin 사용자 추가 (평문 비밀번호)
INSERT INTO vehicle_users_k (username, password, created_at, updated_at)
VALUES ('admin', '1024', NOW(), NOW());

-- 확인
SELECT * FROM vehicle_users_k WHERE username = 'admin';
