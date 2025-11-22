-- 첨부파일 테이블 생성
CREATE TABLE IF NOT EXISTS board_attachments (
  id SERIAL PRIMARY KEY,
  board_id INTEGER NOT NULL REFERENCES scholarship_board(id) ON DELETE CASCADE,
  filename VARCHAR(255) NOT NULL,
  file_url TEXT NOT NULL,
  file_size INTEGER,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 인덱스 생성
CREATE INDEX IF NOT EXISTS idx_board_attachments_board_id ON board_attachments(board_id);
