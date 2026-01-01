-- Initialize Binbrew Database
-- This file will be executed when PostgreSQL container starts

-- Create extensions if they don't exist
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- You can add more database initialization scripts here
-- For example, create tables, insert initial data, etc.

-- Example: Create orders table
-- CREATE TABLE IF NOT EXISTS orders (
--   id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
--   order_number VARCHAR(50) NOT NULL UNIQUE,
--   total DECIMAL(10, 2) NOT NULL,
--   created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
--   updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
-- );

-- Example: Create order items table
-- CREATE TABLE IF NOT EXISTS order_items (
--   id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
--   order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
--   product_name VARCHAR(255) NOT NULL,
--   quantity INT NOT NULL,
--   price DECIMAL(10, 2) NOT NULL,
--   created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
-- );
