-- 여론조사 투표 결과를 저장할 테이블 생성
CREATE TABLE IF NOT EXISTS public.survey_votes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  vote_type TEXT NOT NULL CHECK (vote_type IN ('agree', 'disagree')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 중복 투표 방지를 위한 인덱스 (같은 이름으로 여러 번 투표 가능하도록 설정)
CREATE INDEX IF NOT EXISTS idx_survey_votes_name ON public.survey_votes(name);
CREATE INDEX IF NOT EXISTS idx_survey_votes_created_at ON public.survey_votes(created_at);
