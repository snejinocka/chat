create Table messages (
	id SERIAL PRIMARY KEY,
	username Varchar(15),
	message Varchar(1000),
	message_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);