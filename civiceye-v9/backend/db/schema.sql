CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE users (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  mobile        VARCHAR(10) UNIQUE NOT NULL,
  name          VARCHAR(100),
  email         VARCHAR(150),
  role          VARCHAR(20) DEFAULT 'citizen' CHECK (role IN ('citizen','officer','admin')),
  password_hash TEXT,
  ward          VARCHAR(50),
  department    VARCHAR(50),
  is_suspended  BOOLEAN DEFAULT false,
  created_at    TIMESTAMP DEFAULT NOW()
);

CREATE TABLE complaints (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id     UUID REFERENCES users(id),
  title       TEXT NOT NULL,
  description TEXT NOT NULL,
  department  VARCHAR(50) NOT NULL,
  priority    VARCHAR(10) NOT NULL CHECK (priority IN ('HIGH','MEDIUM','LOW')),
  score       INT NOT NULL,
  status      VARCHAR(20) DEFAULT 'PENDING',
  location    TEXT,
  lat         DECIMAL(10,7),
  lng         DECIMAL(10,7),
  votes       INT DEFAULT 0,
  doc_url     TEXT,
  created_at  TIMESTAMP DEFAULT NOW(),
  updated_at  TIMESTAMP DEFAULT NOW()
);

CREATE TABLE bills (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id     UUID REFERENCES users(id),
  type        VARCHAR(30) NOT NULL,
  amount      INT NOT NULL,
  units       INT,
  period      VARCHAR(20),
  due_date    DATE NOT NULL,
  status      VARCHAR(20) DEFAULT 'PENDING' CHECK (status IN ('PENDING','PAID','OVERDUE')),
  payment_id  TEXT,
  paid_at     TIMESTAMP,
  created_at  TIMESTAMP DEFAULT NOW()
);

CREATE TABLE advisories (
  id         UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title      TEXT NOT NULL,
  message    TEXT NOT NULL,
  type       VARCHAR(20) DEFAULT 'INFO' CHECK (type IN ('INFO','WARNING','CRITICAL')),
  department VARCHAR(50),
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE blockchain_log (
  id         UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  hash       CHAR(64) NOT NULL,
  prev_hash  CHAR(64) NOT NULL,
  action     VARCHAR(50) NOT NULL,
  entity_id  TEXT,
  user_id    TEXT,
  meta       JSONB DEFAULT '{}',
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE kiosk_sessions (
  id         UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  kiosk_id   VARCHAR(50),
  location   TEXT,
  user_id    UUID REFERENCES users(id),
  actions    INT DEFAULT 0,
  started_at TIMESTAMP DEFAULT NOW(),
  ended_at   TIMESTAMP
);

CREATE TABLE meter_readings (
  id         UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id    UUID REFERENCES users(id),
  type       VARCHAR(30),
  reading    INT NOT NULL,
  photo_url  TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE connections (
  id           UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id      UUID REFERENCES users(id),
  type         VARCHAR(30) NOT NULL,
  request_type VARCHAR(30) NOT NULL,
  status       VARCHAR(20) DEFAULT 'PENDING',
  created_at   TIMESTAMP DEFAULT NOW()
);