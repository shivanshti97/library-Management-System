-- Insert 50 default books into the library
-- Run this in Supabase SQL Editor
-- IMPORTANT: Make sure cover_image_url column exists first!
-- If you get an error, run: ALTER TABLE books ADD COLUMN IF NOT EXISTS cover_image_url TEXT DEFAULT '';

-- Add column if it doesn't exist
ALTER TABLE books 
ADD COLUMN IF NOT EXISTS cover_image_url TEXT DEFAULT '';

-- Now insert the books
INSERT INTO books (title, author, category, type, total_count, available_count, pdf_url, cover_image_url) VALUES
-- Programming & Software Engineering
('Clean Code', 'Robert C. Martin', 'Programming', 'Printed', 5, 3, '', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1436202607i/3735293.jpg'),
('The Pragmatic Programmer', 'Andrew Hunt, David Thomas', 'Programming', 'Printed', 4, 2, '', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1401432508i/4099.jpg'),
('Designing Data-Intensive Applications', 'Martin Kleppmann', 'Databases', 'PDF', 3, 3, '', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1572145507i/23463279.jpg'),
('System Design Interview', 'Alex Xu', 'Software Engineering', 'PDF', 2, 1, '', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1574357478i/48816586.jpg'),
('You Don''t Know JS', 'Kyle Simpson', 'JavaScript', 'PDF', 6, 4, '', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1405622851i/25060630.jpg'),
('Eloquent JavaScript', 'Marijn Haverbeke', 'JavaScript', 'PDF', 4, 2, '', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1308260856i/8910666.jpg'),
('Effective Java', 'Joshua Bloch', 'Java', 'Printed', 5, 3, '', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1555128315i/34927404.jpg'),
('Python Crash Course', 'Eric Matthes', 'Python', 'PDF', 7, 5, '', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1446010894i/24140278.jpg'),
('Head First Design Patterns', 'Eric Freeman, Elisabeth Robson', 'Software Engineering', 'Printed', 4, 2, '', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1408309444i/58128.jpg'),
('Refactoring', 'Martin Fowler', 'Software Engineering', 'PDF', 3, 1, '', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1386925632i/44936.jpg'),

-- Computer Science & Algorithms
('Introduction to Algorithms', 'Thomas H. Cormen', 'Computer Science', 'Printed', 6, 4, '', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1387741681i/108986.jpg'),
('Cracking the Coding Interview', 'Gayle Laakmann McDowell', 'Algorithms', 'PDF', 8, 6, '', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1391014251i/12544648.jpg'),
('The Algorithm Design Manual', 'Steven S. Skiena', 'Algorithms', 'Printed', 3, 2, '', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388183114i/425208.jpg'),
('Structure and Interpretation of Computer Programs', 'Harold Abelson, Gerald Jay Sussman', 'Computer Science', 'PDF', 4, 3, '', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1391032527i/43713.jpg'),
('Code Complete', 'Steve McConnell', 'Software Engineering', 'Printed', 5, 3, '', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1396837641i/4845.jpg'),

-- Web Development
('Learning Web Design', 'Jennifer Niederst Robbins', 'Web Development', 'PDF', 4, 3, '', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1328834793i/13590036.jpg'),
('JavaScript: The Good Parts', 'Douglas Crockford', 'JavaScript', 'PDF', 5, 4, '', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1328834793i/2998152.jpg'),
('React: Up & Running', 'Stoyan Stefanov', 'React', 'PDF', 3, 2, '', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1447271553i/27258190.jpg'),
('Full Stack React', 'Anthony Accomazzo', 'React', 'PDF', 4, 3, '', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1507303327i/36115360.jpg'),
('Node.js Design Patterns', 'Mario Casciaro', 'Node.js', 'PDF', 3, 2, '', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1447271553i/27258190.jpg'),

-- Fiction & Literature
('1984', 'George Orwell', 'Fiction', 'Printed', 8, 5, '', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1348990566i/5470.jpg'),
('To Kill a Mockingbird', 'Harper Lee', 'Fiction', 'Printed', 6, 4, '', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1553383690i/2657.jpg'),
('The Great Gatsby', 'F. Scott Fitzgerald', 'Fiction', 'Printed', 7, 5, '', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1490528560i/4671.jpg'),
('Pride and Prejudice', 'Jane Austen', 'Fiction', 'Printed', 5, 3, '', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1320399351i/1885.jpg'),
('The Catcher in the Rye', 'J.D. Salinger', 'Fiction', 'Printed', 4, 2, '', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1398034300i/5107.jpg'),
('Lord of the Flies', 'William Golding', 'Fiction', 'Printed', 5, 3, '', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1327869409i/7624.jpg'),
('Animal Farm', 'George Orwell', 'Fiction', 'Printed', 6, 4, '', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1327869409i/7613.jpg'),
('Brave New World', 'Aldous Huxley', 'Fiction', 'Printed', 4, 2, '', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1575509280i/5129.jpg'),

-- Science & Technology
('A Brief History of Time', 'Stephen Hawking', 'Science', 'Printed', 5, 3, '', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1333578746i/3869.jpg'),
('Sapiens', 'Yuval Noah Harari', 'History', 'Printed', 6, 4, '', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1420585954i/23692271.jpg'),
('The Selfish Gene', 'Richard Dawkins', 'Science', 'PDF', 4, 3, '', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1366758093i/61535.jpg'),
('Cosmos', 'Carl Sagan', 'Science', 'Printed', 5, 3, '', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1406503134i/55030.jpg'),
('The Gene', 'Siddhartha Mukherjee', 'Science', 'Printed', 4, 2, '', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1453163735i/27276428.jpg'),

-- Business & Economics
('The Lean Startup', 'Eric Ries', 'Business', 'PDF', 5, 4, '', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1333576870i/10127019.jpg'),
('Good to Great', 'Jim Collins', 'Business', 'Printed', 6, 4, '', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1405861787i/76865.jpg'),
('The 7 Habits of Highly Effective People', 'Stephen R. Covey', 'Self-Help', 'Printed', 7, 5, '', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1405861787i/36072.jpg'),
('Thinking, Fast and Slow', 'Daniel Kahneman', 'Psychology', 'PDF', 5, 3, '', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1317793965i/11468377.jpg'),
('Atomic Habits', 'James Clear', 'Self-Help', 'PDF', 8, 6, '', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1535115320i/40121378.jpg'),

-- Mathematics & Statistics
('Introduction to Linear Algebra', 'Gilbert Strang', 'Mathematics', 'Printed', 4, 2, '', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1348990566i/5470.jpg'),
('Statistics for Dummies', 'Deborah J. Rumsey', 'Statistics', 'PDF', 5, 4, '', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1328834793i/13590036.jpg'),
('Calculus Made Easy', 'Silvanus P. Thompson', 'Mathematics', 'PDF', 4, 3, '', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1328834793i/13590036.jpg'),

-- History & Biography
('The Diary of a Young Girl', 'Anne Frank', 'History', 'Printed', 6, 4, '', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1560816565i/48855.jpg'),
('The Wright Brothers', 'David McCullough', 'Biography', 'Printed', 4, 3, '', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1420585954i/23692271.jpg'),
('Steve Jobs', 'Walter Isaacson', 'Biography', 'PDF', 5, 3, '', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1511288482i/11084145.jpg'),
('Sapiens', 'Yuval Noah Harari', 'History', 'Printed', 6, 4, '', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1420585954i/23692271.jpg'),

-- Philosophy & Psychology
('Meditations', 'Marcus Aurelius', 'Philosophy', 'PDF', 5, 4, '', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1421852342i/30659.jpg'),
('The Art of War', 'Sun Tzu', 'Philosophy', 'PDF', 6, 5, '', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1327869409i/10534.jpg'),
('Man''s Search for Meaning', 'Viktor E. Frankl', 'Psychology', 'Printed', 7, 5, '', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1535419399i/4069.jpg'),
('The Power of Now', 'Eckhart Tolle', 'Spirituality', 'PDF', 5, 4, '', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1327869409i/6708.jpg'),

-- Additional Tech Books
('Docker Deep Dive', 'Nigel Poulton', 'DevOps', 'PDF', 3, 2, '', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1328834793i/13590036.jpg'),
('Kubernetes Up & Running', 'Kelsey Hightower', 'DevOps', 'PDF', 4, 3, '', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1328834793i/13590036.jpg'),
('The Phoenix Project', 'Gene Kim', 'DevOps', 'Printed', 5, 4, '', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1361113128i/17255186.jpg'),
('Site Reliability Engineering', 'Google', 'DevOps', 'PDF', 3, 2, '', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1328834793i/13590036.jpg'),
('Continuous Delivery', 'Jez Humble, David Farley', 'DevOps', 'PDF', 4, 3, '', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1328834793i/13590036.jpg');

