-- B회사용 차량관리 시스템 테이블 생성 (복제)

-- vehicles_k 테이블 생성
CREATE TABLE IF NOT EXISTS vehicles_k (
  id SERIAL PRIMARY KEY,
  transporter VARCHAR(255) NOT NULL,
  driver VARCHAR(100) NOT NULL,
  vehicle_number VARCHAR(50) UNIQUE NOT NULL,
  manufacturer VARCHAR(100) NOT NULL,
  manufacturing_date DATE NOT NULL,
  vehicle_age DECIMAL(3, 1),
  total_mileage INTEGER DEFAULT 0,
  recent_inspection_date DATE,
  recent_inspection_result VARCHAR(10) DEFAULT 'No',
  grease_date DATE,
  grease_mileage INTEGER,
  engine_oil_date DATE,
  engine_oil_mileage INTEGER,
  engine_oil_filter_date DATE,
  engine_oil_filter_mileage INTEGER,
  transmission_oil_date DATE,
  transmission_oil_mileage INTEGER,
  diesel_filter_date DATE,
  diesel_filter_mileage INTEGER,
  def_oil_date DATE,
  def_oil_mileage INTEGER,
  power_oil_date DATE,
  power_oil_mileage INTEGER,
  air_dryer_date DATE,
  dry_filter_date DATE,
  dry_filter_mileage INTEGER,
  water_separator_date DATE,
  water_separator_mileage INTEGER,
  lining_date DATE,
  battery_date DATE,
  air_tank_date DATE,
  axle_bearing_date DATE,
  tire_date DATE,
  pto_joint_date DATE,
  pto_pump_date DATE,
  heater_date DATE,
  fuel_efficiency DECIMAL(10, 2),
  last_refuel_date DATE,
  last_refuel_mileage INTEGER,
  inspection_name VARCHAR(255),
  inspection_result VARCHAR(10) DEFAULT 'No',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- vehicle_field_history_k 테이블 생성
CREATE TABLE IF NOT EXISTS vehicle_field_history_k (
  id SERIAL PRIMARY KEY,
  vehicle_id INTEGER NOT NULL REFERENCES vehicles_k(id) ON DELETE CASCADE,
  field_name VARCHAR(100) NOT NULL,
  date_value DATE,
  mileage_value INTEGER,
  text_value TEXT,
  maintenance_date DATE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- refueling_history_k 테이블 생성
CREATE TABLE IF NOT EXISTS refueling_history_k (
  id SERIAL PRIMARY KEY,
  vehicle_id INTEGER NOT NULL REFERENCES vehicles_k(id) ON DELETE CASCADE,
  refuel_date DATE NOT NULL,
  mileage INTEGER NOT NULL,
  fuel_amount DECIMAL(10, 2) NOT NULL,
  fuel_cost INTEGER NOT NULL,
  maintenance_date DATE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- inspection_history_k 테이블 생성
CREATE TABLE IF NOT EXISTS inspection_history_k (
  id SERIAL PRIMARY KEY,
  vehicle_id INTEGER NOT NULL REFERENCES vehicles_k(id) ON DELETE CASCADE,
  inspection_date DATE NOT NULL,
  inspection_name VARCHAR(255) NOT NULL,
  inspection_result VARCHAR(10) DEFAULT 'No',
  maintenance_date DATE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- vehicle_users_k 테이블 생성
CREATE TABLE IF NOT EXISTS vehicle_users_k (
  id SERIAL PRIMARY KEY,
  username VARCHAR(100) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  is_admin BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- admin/1024 평문 비밀번호로 기본 관리자 계정 생성
INSERT INTO vehicle_users_k (username, password_hash, is_admin)
VALUES ('admin', '1024', true)
ON CONFLICT (username) DO NOTHING;

-- RLS 정책 설정
ALTER TABLE vehicles_k ENABLE ROW LEVEL SECURITY;
ALTER TABLE vehicle_field_history_k ENABLE ROW LEVEL SECURITY;
ALTER TABLE refueling_history_k ENABLE ROW LEVEL SECURITY;
ALTER TABLE inspection_history_k ENABLE ROW LEVEL SECURITY;
ALTER TABLE vehicle_users_k ENABLE ROW LEVEL SECURITY;

-- Policy 중복 생성 오류 방지
DO $$ 
BEGIN
  -- vehicles_k RLS 정책
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'vehicles_k' AND policyname = 'Allow anon to read vehicles_k') THEN
    CREATE POLICY "Allow anon to read vehicles_k" ON vehicles_k FOR SELECT TO anon USING (true);
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'vehicles_k' AND policyname = 'Allow anon to insert vehicles_k') THEN
    CREATE POLICY "Allow anon to insert vehicles_k" ON vehicles_k FOR INSERT TO anon WITH CHECK (true);
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'vehicles_k' AND policyname = 'Allow anon to update vehicles_k') THEN
    CREATE POLICY "Allow anon to update vehicles_k" ON vehicles_k FOR UPDATE TO anon USING (true);
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'vehicles_k' AND policyname = 'Allow anon to delete vehicles_k') THEN
    CREATE POLICY "Allow anon to delete vehicles_k" ON vehicles_k FOR DELETE TO anon USING (true);
  END IF;

  -- vehicle_field_history_k RLS 정책
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'vehicle_field_history_k' AND policyname = 'Allow anon to read vehicle_field_history_k') THEN
    CREATE POLICY "Allow anon to read vehicle_field_history_k" ON vehicle_field_history_k FOR SELECT TO anon USING (true);
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'vehicle_field_history_k' AND policyname = 'Allow anon to insert vehicle_field_history_k') THEN
    CREATE POLICY "Allow anon to insert vehicle_field_history_k" ON vehicle_field_history_k FOR INSERT TO anon WITH CHECK (true);
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'vehicle_field_history_k' AND policyname = 'Allow anon to update vehicle_field_history_k') THEN
    CREATE POLICY "Allow anon to update vehicle_field_history_k" ON vehicle_field_history_k FOR UPDATE TO anon USING (true);
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'vehicle_field_history_k' AND policyname = 'Allow anon to delete vehicle_field_history_k') THEN
    CREATE POLICY "Allow anon to delete vehicle_field_history_k" ON vehicle_field_history_k FOR DELETE TO anon USING (true);
  END IF;

  -- refueling_history_k RLS 정책
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'refueling_history_k' AND policyname = 'Allow anon to read refueling_history_k') THEN
    CREATE POLICY "Allow anon to read refueling_history_k" ON refueling_history_k FOR SELECT TO anon USING (true);
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'refueling_history_k' AND policyname = 'Allow anon to insert refueling_history_k') THEN
    CREATE POLICY "Allow anon to insert refueling_history_k" ON refueling_history_k FOR INSERT TO anon WITH CHECK (true);
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'refueling_history_k' AND policyname = 'Allow anon to update refueling_history_k') THEN
    CREATE POLICY "Allow anon to update refueling_history_k" ON refueling_history_k FOR UPDATE TO anon USING (true);
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'refueling_history_k' AND policyname = 'Allow anon to delete refueling_history_k') THEN
    CREATE POLICY "Allow anon to delete refueling_history_k" ON refueling_history_k FOR DELETE TO anon USING (true);
  END IF;

  -- inspection_history_k RLS 정책
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'inspection_history_k' AND policyname = 'Allow anon to read inspection_history_k') THEN
    CREATE POLICY "Allow anon to read inspection_history_k" ON inspection_history_k FOR SELECT TO anon USING (true);
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'inspection_history_k' AND policyname = 'Allow anon to insert inspection_history_k') THEN
    CREATE POLICY "Allow anon to insert inspection_history_k" ON inspection_history_k FOR INSERT TO anon WITH CHECK (true);
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'inspection_history_k' AND policyname = 'Allow anon to update inspection_history_k') THEN
    CREATE POLICY "Allow anon to update inspection_history_k" ON inspection_history_k FOR UPDATE TO anon USING (true);
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'inspection_history_k' AND policyname = 'Allow anon to delete inspection_history_k') THEN
    CREATE POLICY "Allow anon to delete inspection_history_k" ON inspection_history_k FOR DELETE TO anon USING (true);
  END IF;

  -- vehicle_users_k RLS 정책
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'vehicle_users_k' AND policyname = 'Allow anon to read vehicle_users_k') THEN
    CREATE POLICY "Allow anon to read vehicle_users_k" ON vehicle_users_k FOR SELECT TO anon USING (true);
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'vehicle_users_k' AND policyname = 'Allow anon to insert vehicle_users_k') THEN
    CREATE POLICY "Allow anon to insert vehicle_users_k" ON vehicle_users_k FOR INSERT TO anon WITH CHECK (true);
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'vehicle_users_k' AND policyname = 'Allow anon to update vehicle_users_k') THEN
    CREATE POLICY "Allow anon to update vehicle_users_k" ON vehicle_users_k FOR UPDATE TO anon USING (true);
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'vehicle_users_k' AND policyname = 'Allow anon to delete vehicle_users_k') THEN
    CREATE POLICY "Allow anon to delete vehicle_users_k" ON vehicle_users_k FOR DELETE TO anon USING (true);
  END IF;
END $$;

-- 인덱스 생성
CREATE INDEX IF NOT EXISTS idx_vehicles_k_vehicle_number ON vehicles_k(vehicle_number);
CREATE INDEX IF NOT EXISTS idx_vehicle_field_history_k_vehicle_id ON vehicle_field_history_k(vehicle_id);
CREATE INDEX IF NOT EXISTS idx_vehicle_field_history_k_field_name ON vehicle_field_history_k(field_name);
CREATE INDEX IF NOT EXISTS idx_refueling_history_k_vehicle_id ON refueling_history_k(vehicle_id);
CREATE INDEX IF NOT EXISTS idx_inspection_history_k_vehicle_id ON inspection_history_k(vehicle_id);
CREATE INDEX IF NOT EXISTS idx_vehicle_users_k_username ON vehicle_users_k(username);
