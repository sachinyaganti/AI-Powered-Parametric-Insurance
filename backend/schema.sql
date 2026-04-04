-- ============================================================
--  Income Shield — MySQL Schema (Reference)
--  Run via MySQL Workbench or: mysql -u root -p income_shield < schema.sql
--  Note: Spring Boot auto-creates these via ddl-auto=update
-- ============================================================

CREATE DATABASE IF NOT EXISTS income_shield CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE income_shield;

-- Users
CREATE TABLE IF NOT EXISTS users (
    id            BIGINT AUTO_INCREMENT PRIMARY KEY,
    phone         VARCHAR(15)  NOT NULL UNIQUE,
    name          VARCHAR(100),
    city          VARCHAR(100),
    vehicle_type  VARCHAR(50),
    daily_hours   INT,
    is_active     BOOLEAN DEFAULT TRUE,
    created_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- OTP Records (TTL managed by app; optionally add EVENT to purge old records)
CREATE TABLE IF NOT EXISTS otp_records (
    id          BIGINT AUTO_INCREMENT PRIMARY KEY,
    phone       VARCHAR(15)   NOT NULL,
    otp         VARCHAR(6)    NOT NULL,
    expires_at  DATETIME      NOT NULL,
    is_verified BOOLEAN       DEFAULT FALSE,
    created_at  DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_otp_phone (phone)
);

-- Policies
CREATE TABLE IF NOT EXISTS policies (
    id              BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id         BIGINT        NOT NULL,
    active          BOOLEAN       DEFAULT TRUE,
    weekly_premium  DOUBLE,
    risk_score      DOUBLE,
    coverage_amount DOUBLE        DEFAULT 500.00,
    expiry_date     DATE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_policy_user (user_id)
);

-- Claims
CREATE TABLE IF NOT EXISTS claims (
    id            BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id       BIGINT        NOT NULL,
    claim_code    VARCHAR(50),
    reason        VARCHAR(255)  NOT NULL,
    trigger_type  VARCHAR(50),
    trigger_value DOUBLE,
    payout_amount DOUBLE,
    status        VARCHAR(20)   DEFAULT 'PENDING',
    gps_verified  BOOLEAN       DEFAULT TRUE,
    duplicate_flag BOOLEAN      DEFAULT FALSE,
    created_at    DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
    processed_at  DATETIME,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_claim_user (user_id),
    INDEX idx_claim_status (status)
);

-- Weather Events (for logging and audit)
CREATE TABLE IF NOT EXISTS weather_events (
    id                  BIGINT AUTO_INCREMENT PRIMARY KEY,
    city                VARCHAR(100) NOT NULL,
    temperature_celsius DOUBLE,
    rainfall_mm         DOUBLE,
    wind_speed_kmh      DOUBLE,
    aqi                 INT,
    humidity_percent    INT,
    risk_score          INT,
    recorded_at         DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_weather_city (city)
);
