CREATE TABLE receitas (
    id SERIAL PRIMARY KEY,
    titulo VARCHAR(255) NOT NULL,
    ingredientes text,
    modoPreparo text
);