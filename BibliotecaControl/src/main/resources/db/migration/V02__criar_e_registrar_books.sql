CREATE TABLE book (
	id           BIGINT(20) PRIMARY KEY AUTO_INCREMENT,
	name         VARCHAR(100) NOT NULL,
	author       VARCHAR(50) NOT NULL,
	release_date INT(4) NOT NULL,
	category     VARCHAR(30) NOT NULL,
	rated        FLOAT(1) NOT NULL,
	cover		 VARCHAR(50)
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

INSERT INTO book (id, name, author, release_date, category, rated, cover) 
VALUES (1, 'Capitães da areia', 'Jorge Amado', '1993', 'NACIONAL', 4.5, "CapitãoDaAreia.png");

INSERT INTO book (id, name, author, release_date, category, rated, cover) 
VALUES (2, 'Hamlet', 'William Shakespeare', '1964', 'INTERNACIONAL', 4.5, "Hamlet.png");

INSERT INTO book (id, name, author, release_date, category, rated, cover) 
VALUES (3, 'O Apanhador no Campo de Centeio', 'J. D. Salinger', '1951', 'INTERNACIONAL', 3.5, "OApanhadorNoCampoDeCenteio.png");

INSERT INTO book (id, name, author, release_date, category, rated, cover) 
VALUES (4, 'Memórias Póstumas de Brás Cubas', 'Machado de Assis', '1881', 'NACIONAL', 5, "MemóriasPóstumasDeBrásCubas.png");

INSERT INTO book (id, name, author, release_date, category, rated, cover) 
VALUES (5, 'Só para Um', 'Rita Lobo', '2020', 'GASTRONOMIA', 3.5, "SoParaUm.png");

INSERT INTO book (id, name, author, release_date, category, rated, cover) 
VALUES (6, 'Psicose', 'Robert Bloch', '1959', 'TERROR', 3.5, "Psicose.png");

INSERT INTO book (id, name, author, release_date, category, rated, cover) 
VALUES (7, 'O Duplo', 'Fiódor Dostoiévski', '1846', 'FILOSOFIA', 5, "ODuplo.png");

INSERT INTO book (id, name, author, release_date, category, rated, cover) 
VALUES (8, 'Discurso do Método', 'René Descartes', '1637', 'FILOSOFIA', 4, "DiscursoDoMetodo.png");

INSERT INTO book (id, name, author, release_date, category, rated, cover) 
VALUES (9, 'Todas Técnicas Culinárias: Le Cordon Bleu', 'Jeni Wright', '2005', 'GASTRONOMIA', 5, "TodasAsTecnicasCulinarias.png");

INSERT INTO book (id, name, author, release_date, category, rated, cover) 
VALUES (10, 'Vidas Secas', 'Graciliano Ramos', '1964', 'NACIONAL', 4.5, "VidasSecas.png");

INSERT INTO book (id, name, author, release_date, category, rated, cover) 
VALUES (11, 'Dom Casmurro', 'Machado de Assis', '1899', 'NACIONAL', 5 , "DomCasmurro.png");

INSERT INTO book (id, name, author, release_date, category, rated, cover) 
VALUES (12, 'A Rosa do Povo', 'Carlos Drummond De Andrade', '1945', 'NACIONAL', 4.9 , "ARosaDoPovo.png");

INSERT INTO book (id, name, author, release_date, category, rated, cover) 
VALUES (13, 'E Não Sobrou Nenhum', 'Agatha Christie', '1939', 'TERROR', 4.6 , "ENaoSobrouNenhum.png");

INSERT INTO book (id, name, author, release_date, category, rated, cover) 
VALUES (14, 'Moby Dick', 'Herman Melville', '1851', 'INTERNACIONAL', 5, "MobyDick.png");

INSERT INTO book (id, name, author, release_date, category, rated, cover) 
VALUES (15, '1984', 'George Orwell', '1949', 'INTERNACIONAL', 3.4, "1984.png");

INSERT INTO book (id, name, author, release_date, category, rated, cover) 
VALUES (16, 'A Divina Comédia', 'Dante Alighieri', '1321', 'INTERNACIONAL', 4.9, "ADivinaComedia.png");

INSERT INTO book (id, name, author, release_date, category, rated, cover) 
VALUES (17, 'o iluminado', 'Stephen King', '1977', 'TERROR', 4.8, "OIluminado.png");

INSERT INTO book (id, name, author, release_date, category, rated, cover) 
VALUES (18, 'C++23', 'José Augusto Manzano', '2025', 'NACIONAL', 4.3, "C++23.png");

INSERT INTO book (id, name, author, release_date, category, rated, cover) 
VALUES (19, 'A República', 'Platão', '375', 'FILOSOFIA', 4.7, "ARepublica.png");

INSERT INTO book (id, name, author, release_date, category, rated, cover) 
VALUES (20, 'Crítica da Razão Pura', 'Immanuel Kant', '1781', 'FILOSOFIA', 4.9 , "CriticaDaRazaoPura.png");



