CREATE TABLE users (
    id VARCHAR(36) PRIMARY KEY,
    username VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL
);
INSERT INTO users (id, username, email, password)
VALUES (
    'a1b2c3d4-1234-5678-9999-abcdef123456',
    'nisha123',
    'nisha@example.com',
    'nisha@123'
);
