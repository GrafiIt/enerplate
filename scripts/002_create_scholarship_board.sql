-- 은산장학회 게시판 테이블 생성
CREATE TABLE IF NOT EXISTS scholarship_board (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  author VARCHAR(100) NOT NULL DEFAULT '관리자',
  views INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  is_notice BOOLEAN DEFAULT FALSE
);

-- 조회수 증가 함수 추가
CREATE OR REPLACE FUNCTION increment_board_views(post_id INTEGER)
RETURNS void AS $$
BEGIN
  UPDATE scholarship_board
  SET views = views + 1
  WHERE id = post_id;
END;
$$ LANGUAGE plpgsql;

-- 샘플 데이터 삽입
INSERT INTO scholarship_board (title, content, author, is_notice, views) VALUES
('8기 장학생 모집요강', '2025년도 은산장학회 8기 장학생을 모집합니다.

【모집 대상】
- 부산광역시 소재 고등학교 재학생
- 학업 성적이 우수하고 품행이 단정한 학생
- 가정형편이 어려워 학업 지속이 어려운 학생

【지원 내용】
- 학기당 장학금 지급
- 멘토링 프로그램 제공
- 진로 상담 지원

【제출 서류】
1. 장학금 신청서 1부
2. 자기소개서 1부
3. 성적증명서 1부
4. 가족관계증명서 1부
5. 소득증명서류 1부

【접수 기간】
2025년 3월 1일 ~ 3월 31일

【문의】
재단법인 은산장학회
Tel. 051-661-3361', '관리자', TRUE, 245),

('7기 장학생 선발결과', '2024년도 은산장학회 7기 장학생 선발 결과를 안내드립니다.

총 50명의 지원자 중 20명의 장학생을 선발하였습니다.

합격자 명단은 개별 통지되었으며, 장학증서 수여식은 4월 15일에 진행될 예정입니다.

선발되신 장학생 여러분께 진심으로 축하드리며, 앞으로도 학업에 정진하시길 바랍니다.', '관리자', TRUE, 189),

('2024년 장학사업 결과 보고', '2024년 한 해 동안 은산장학회가 진행한 장학사업 결과를 보고드립니다.

【장학금 지급 현황】
- 총 지급액: 1억 2천만원
- 수혜 학생: 80명
- 평균 지급액: 150만원

【장학생 현황】
- 고등학생: 50명
- 대학생: 30명

【주요 활동】
- 장학증서 수여식 개최
- 멘토링 프로그램 운영
- 진로 상담 프로그램 운영

앞으로도 더 많은 학생들에게 교육의 기회를 제공하기 위해 노력하겠습니다.', '관리자', FALSE, 156),

('장학회 후원 안내', '은산장학회는 여러분의 소중한 후원으로 운영됩니다.

【후원 방법】
1. 정기 후원: 매월 일정 금액 자동 이체
2. 일시 후원: 원하는 금액을 자유롭게 후원

【후원 계좌】
은행: 부산은행
예금주: 재단법인 은산장학회
계좌번호: 123-456-789012

【세액 공제】
- 개인: 기부금의 15% 세액공제
- 법인: 손금산입 가능

후원해 주신 모든 분들께 감사드립니다.', '관리자', FALSE, 203);

-- 인덱스 생성
CREATE INDEX IF NOT EXISTS idx_scholarship_board_created_at ON scholarship_board(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_scholarship_board_is_notice ON scholarship_board(is_notice);
