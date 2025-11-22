-- increment_board_views 함수의 search_path 보안 문제 수정
-- Supabase 보안 경고 해결: search_path를 명시적으로 설정

DROP FUNCTION IF EXISTS increment_board_views(INTEGER);

CREATE OR REPLACE FUNCTION increment_board_views(post_id INTEGER)
RETURNS VOID 
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  UPDATE scholarship_board
  SET views = views + 1
  WHERE id = post_id;
END;
$$;
