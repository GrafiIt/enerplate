-- RLS 정책 추가 스크립트

-- scholarship_board 테이블 RLS 활성화 (이미 활성화되어 있을 수 있음)
ALTER TABLE scholarship_board ENABLE ROW LEVEL SECURITY;

-- 기존 정책 삭제 (있을 경우)
DROP POLICY IF EXISTS "scholarship_board_select_policy" ON scholarship_board;
DROP POLICY IF EXISTS "scholarship_board_insert_policy" ON scholarship_board;
DROP POLICY IF EXISTS "scholarship_board_update_policy" ON scholarship_board;
DROP POLICY IF EXISTS "scholarship_board_delete_policy" ON scholarship_board;

-- 읽기 정책: 모든 사용자가 게시글을 읽을 수 있음
CREATE POLICY "scholarship_board_select_policy"
ON scholarship_board
FOR SELECT
TO public
USING (true);

-- anon 사용자도 쓰기 가능하도록 정책 수정
-- 쓰기 정책: anon 사용자도 게시글 작성 가능
CREATE POLICY "scholarship_board_insert_policy"
ON scholarship_board
FOR INSERT
TO anon
WITH CHECK (true);

-- 수정 정책: anon 사용자도 게시글 수정 가능
CREATE POLICY "scholarship_board_update_policy"
ON scholarship_board
FOR UPDATE
TO anon
USING (true)
WITH CHECK (true);

-- 삭제 정책: anon 사용자도 게시글 삭제 가능
CREATE POLICY "scholarship_board_delete_policy"
ON scholarship_board
FOR DELETE
TO anon
USING (true);

-- board_attachments 테이블 RLS 활성화
ALTER TABLE board_attachments ENABLE ROW LEVEL SECURITY;

-- 기존 정책 삭제 (있을 경우)
DROP POLICY IF EXISTS "board_attachments_select_policy" ON board_attachments;
DROP POLICY IF EXISTS "board_attachments_insert_policy" ON board_attachments;
DROP POLICY IF EXISTS "board_attachments_delete_policy" ON board_attachments;

-- 읽기 정책: 모든 사용자가 첨부파일 정보를 읽을 수 있음
CREATE POLICY "board_attachments_select_policy"
ON board_attachments
FOR SELECT
TO public
USING (true);

-- anon 사용자도 첨부파일 작업 가능하도록 정책 수정
-- 쓰기 정책: anon 사용자도 첨부파일 추가 가능
CREATE POLICY "board_attachments_insert_policy"
ON board_attachments
FOR INSERT
TO anon
WITH CHECK (true);

-- 삭제 정책: anon 사용자도 첨부파일 삭제 가능
CREATE POLICY "board_attachments_delete_policy"
ON board_attachments
FOR DELETE
TO anon
USING (true);

-- survey_votes 테이블 RLS 정책 추가
-- survey_votes 테이블 RLS 활성화
ALTER TABLE survey_votes ENABLE ROW LEVEL SECURITY;

-- 기존 정책 삭제 (있을 경우)
DROP POLICY IF EXISTS "survey_votes_select_policy" ON survey_votes;
DROP POLICY IF EXISTS "survey_votes_insert_policy" ON survey_votes;

-- 읽기 정책: 모든 사용자가 투표 결과를 읽을 수 있음
CREATE POLICY "survey_votes_select_policy"
ON survey_votes
FOR SELECT
TO public
USING (true);

-- 쓰기 정책: 모든 사용자가 투표할 수 있음
CREATE POLICY "survey_votes_insert_policy"
ON survey_votes
FOR INSERT
TO anon
WITH CHECK (true);
