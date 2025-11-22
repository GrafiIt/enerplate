-- 조회수 증가 함수 생성
CREATE OR REPLACE FUNCTION increment_board_views(post_id INTEGER)
RETURNS VOID AS $$
BEGIN
  UPDATE scholarship_board
  SET views = views + 1
  WHERE id = post_id;
END;
$$ LANGUAGE plpgsql;
