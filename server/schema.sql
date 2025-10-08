-- Minimal clients table for TSR app
CREATE DATABASE IF NOT EXISTS tsr;
USE tsr;

CREATE TABLE IF NOT EXISTS clients (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255),
  companyName VARCHAR(255),
  companyType VARCHAR(255),
  companyCity VARCHAR(255),
  countryOfDomicile VARCHAR(255),
  officeTelephone VARCHAR(255),
  address TEXT,
  atRiskStatus BOOLEAN DEFAULT FALSE,
  atRiskDetails TEXT,
  onboardingDate DATE,
  distributionAgreement VARCHAR(50),
  fund VARCHAR(255),
  strategy VARCHAR(255),
  sector VARCHAR(255),
  geography VARCHAR(255),
  client VARCHAR(255),
  clientLevel VARCHAR(50),
  size INT,
  probability TINYINT UNSIGNED,
  probabilityAdjusted TINYINT UNSIGNED
);
