CREATE TABLE review(
	id		    BIGINT(20) PRIMARY KEY AUTO_INCREMENT,
	date_add	DATE NOT NULL,
	rate		FLOAT NOT NULL,
	commentary  VARCHAR(250),
	user_id		BIGINT(20) NOT NULL,
	book_id     BIGINT(20) NOT NULL,
	FOREIGN KEY (user_id) REFERENCES user(id),
	FOREIGN KEY (book_id) REFERENCES book(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

INSERT INTO review (id, date_add, rate, commentary, user_id, book_id) 
VALUES (1,'2026-6-7', 4.5, 'Poggers', 1, 1);

INSERT INTO review (id, date_add, rate, user_id, book_id) 
VALUES (2, '2026-7-16', 4,  2, 2);

INSERT INTO review (id, date_add, rate, user_id, book_id) 
VALUES (3, '2026-07-19', 3.5,  1, 2);

INSERT INTO review (id, date_add, rate, commentary, user_id, book_id)
VALUES (4, '2026-11-10', 4.5, 'gosto muito de filmes de terror', 1, 6);

INSERT INTO review (id, date_add, rate, commentary, user_id, book_id)
VALUES (5, '2026-11-10', 3, 'não gostei', 1, 1);

INSERT INTO review (id, date_add, rate, user_id, book_id) 
VALUES (6, '2026-11-19', 4.5, 1, 7);

INSERT INTO review (id, date_add, rate, commentary, user_id, book_id)
VALUES (8, '2026-11-25', 5, 'o melhor livro que eu li em toda minha vida', 1, 4);

INSERT INTO review (id, date_add, rate, commentary, user_id, book_id)
VALUES (9, '2026-12-01', 2.5, 'tecnicas culinarias ja amplamente conhecidas, entendo quem le por não saber de nada porem não vale o preço se voce tem uma avo ou pessoa para coversar sobre culinaria basica', 1, 9);

