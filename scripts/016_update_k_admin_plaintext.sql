-- K사 관리자 계정을 평문 비밀번호로 업데이트

-- full_name 컬럼을 제거하고 실제 스키마에 맞게 수정
-- 기존 사용자 삭제
DELETE FROM vehicle_users_k WHERE username = 'admin';

-- 평문 비밀번호로 admin 사용자 추가
INSERT INTO vehicle_users_k (username, password_hash, is_admin)
VALUES ('admin', '1024', true);
