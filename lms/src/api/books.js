import { supabase, demoMode } from './supabase'

const demoBooks = [
  // Programming & Software Engineering (10 books)
  { id: 'b1', title: 'Clean Code', author: 'Robert C. Martin', category: 'Programming', type: 'Printed', totalCount: 5, availableCount: 3, pdfUrl: '', coverImageUrl: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1436202607i/3735293.jpg' },
  { id: 'b2', title: 'The Pragmatic Programmer', author: 'Andrew Hunt, David Thomas', category: 'Programming', type: 'Printed', totalCount: 4, availableCount: 2, pdfUrl: '', coverImageUrl: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1401432508i/4099.jpg' },
  { id: 'b3', title: 'Designing Data-Intensive Applications', author: 'Martin Kleppmann', category: 'Databases', type: 'PDF', totalCount: 3, availableCount: 3, pdfUrl: '', coverImageUrl: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1572145507i/23463279.jpg' },
  { id: 'b4', title: 'System Design Interview', author: 'Alex Xu', category: 'Software Engineering', type: 'PDF', totalCount: 2, availableCount: 1, pdfUrl: '', coverImageUrl: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1574357478i/48816586.jpg' },
  { id: 'b5', title: 'You Don\'t Know JS', author: 'Kyle Simpson', category: 'JavaScript', type: 'PDF', totalCount: 6, availableCount: 4, pdfUrl: '', coverImageUrl: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1405622851i/25060630.jpg' },
  { id: 'b6', title: 'Eloquent JavaScript', author: 'Marijn Haverbeke', category: 'JavaScript', type: 'PDF', totalCount: 4, availableCount: 2, pdfUrl: '', coverImageUrl: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1308260856i/8910666.jpg' },
  { id: 'b7', title: 'Effective Java', author: 'Joshua Bloch', category: 'Java', type: 'Printed', totalCount: 5, availableCount: 3, pdfUrl: '', coverImageUrl: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1555128315i/34927404.jpg' },
  { id: 'b8', title: 'Python Crash Course', author: 'Eric Matthes', category: 'Python', type: 'PDF', totalCount: 7, availableCount: 5, pdfUrl: '', coverImageUrl: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1446010894i/24140278.jpg' },
  { id: 'b9', title: 'Head First Design Patterns', author: 'Eric Freeman, Elisabeth Robson', category: 'Software Engineering', type: 'Printed', totalCount: 4, availableCount: 2, pdfUrl: '', coverImageUrl: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1408309444i/58128.jpg' },
  { id: 'b10', title: 'Refactoring', author: 'Martin Fowler', category: 'Software Engineering', type: 'PDF', totalCount: 3, availableCount: 1, pdfUrl: '', coverImageUrl: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1386925632i/44936.jpg' },
  
  // Computer Science & Algorithms (5 books)
  { id: 'b11', title: 'Introduction to Algorithms', author: 'Thomas H. Cormen', category: 'Computer Science', type: 'Printed', totalCount: 6, availableCount: 4, pdfUrl: '', coverImageUrl: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1387741681i/108986.jpg' },
  { id: 'b12', title: 'Cracking the Coding Interview', author: 'Gayle Laakmann McDowell', category: 'Algorithms', type: 'PDF', totalCount: 8, availableCount: 6, pdfUrl: '', coverImageUrl: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1391014251i/12544648.jpg' },
  { id: 'b13', title: 'The Algorithm Design Manual', author: 'Steven S. Skiena', category: 'Algorithms', type: 'Printed', totalCount: 3, availableCount: 2, pdfUrl: '', coverImageUrl: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1388183114i/425208.jpg' },
  { id: 'b14', title: 'Structure and Interpretation of Computer Programs', author: 'Harold Abelson, Gerald Jay Sussman', category: 'Computer Science', type: 'PDF', totalCount: 4, availableCount: 3, pdfUrl: '', coverImageUrl: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1391032527i/43713.jpg' },
  { id: 'b15', title: 'Code Complete', author: 'Steve McConnell', category: 'Software Engineering', type: 'Printed', totalCount: 5, availableCount: 3, pdfUrl: '', coverImageUrl: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1396837641i/4845.jpg' },
  
  // Web Development (5 books)
  { id: 'b16', title: 'Learning Web Design', author: 'Jennifer Niederst Robbins', category: 'Web Development', type: 'PDF', totalCount: 4, availableCount: 3, pdfUrl: '', coverImageUrl: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1328834793i/13590036.jpg' },
  { id: 'b17', title: 'JavaScript: The Good Parts', author: 'Douglas Crockford', category: 'JavaScript', type: 'PDF', totalCount: 5, availableCount: 4, pdfUrl: '', coverImageUrl: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1328834793i/2998152.jpg' },
  { id: 'b18', title: 'React: Up & Running', author: 'Stoyan Stefanov', category: 'React', type: 'PDF', totalCount: 3, availableCount: 2, pdfUrl: '', coverImageUrl: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1447271553i/27258190.jpg' },
  { id: 'b19', title: 'Full Stack React', author: 'Anthony Accomazzo', category: 'React', type: 'PDF', totalCount: 4, availableCount: 3, pdfUrl: '', coverImageUrl: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1507303327i/36115360.jpg' },
  { id: 'b20', title: 'Node.js Design Patterns', author: 'Mario Casciaro', category: 'Node.js', type: 'PDF', totalCount: 3, availableCount: 2, pdfUrl: '', coverImageUrl: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1447271553i/27258190.jpg' },
  
  // Fiction & Literature (8 books)
  { id: 'b21', title: '1984', author: 'George Orwell', category: 'Fiction', type: 'Printed', totalCount: 8, availableCount: 5, pdfUrl: '', coverImageUrl: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1348990566i/5470.jpg' },
  { id: 'b22', title: 'To Kill a Mockingbird', author: 'Harper Lee', category: 'Fiction', type: 'Printed', totalCount: 6, availableCount: 4, pdfUrl: '', coverImageUrl: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1553383690i/2657.jpg' },
  { id: 'b23', title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', category: 'Fiction', type: 'Printed', totalCount: 7, availableCount: 5, pdfUrl: '', coverImageUrl: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1490528560i/4671.jpg' },
  { id: 'b24', title: 'Pride and Prejudice', author: 'Jane Austen', category: 'Fiction', type: 'Printed', totalCount: 5, availableCount: 3, pdfUrl: '', coverImageUrl: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1320399351i/1885.jpg' },
  { id: 'b25', title: 'The Catcher in the Rye', author: 'J.D. Salinger', category: 'Fiction', type: 'Printed', totalCount: 4, availableCount: 2, pdfUrl: '', coverImageUrl: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1398034300i/5107.jpg' },
  { id: 'b26', title: 'Lord of the Flies', author: 'William Golding', category: 'Fiction', type: 'Printed', totalCount: 5, availableCount: 3, pdfUrl: '', coverImageUrl: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1327869409i/7624.jpg' },
  { id: 'b27', title: 'Animal Farm', author: 'George Orwell', category: 'Fiction', type: 'Printed', totalCount: 6, availableCount: 4, pdfUrl: '', coverImageUrl: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1327869409i/7613.jpg' },
  { id: 'b28', title: 'Brave New World', author: 'Aldous Huxley', category: 'Fiction', type: 'Printed', totalCount: 4, availableCount: 2, pdfUrl: '', coverImageUrl: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1575509280i/5129.jpg' },
  
  // Science & Technology (5 books)
  { id: 'b29', title: 'A Brief History of Time', author: 'Stephen Hawking', category: 'Science', type: 'Printed', totalCount: 5, availableCount: 3, pdfUrl: '', coverImageUrl: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1333578746i/3869.jpg' },
  { id: 'b30', title: 'Sapiens', author: 'Yuval Noah Harari', category: 'History', type: 'Printed', totalCount: 6, availableCount: 4, pdfUrl: '', coverImageUrl: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1420585954i/23692271.jpg' },
  { id: 'b31', title: 'The Selfish Gene', author: 'Richard Dawkins', category: 'Science', type: 'PDF', totalCount: 4, availableCount: 3, pdfUrl: '', coverImageUrl: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1366758093i/61535.jpg' },
  { id: 'b32', title: 'Cosmos', author: 'Carl Sagan', category: 'Science', type: 'Printed', totalCount: 5, availableCount: 3, pdfUrl: '', coverImageUrl: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1406503134i/55030.jpg' },
  { id: 'b33', title: 'The Gene', author: 'Siddhartha Mukherjee', category: 'Science', type: 'Printed', totalCount: 4, availableCount: 2, pdfUrl: '', coverImageUrl: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1453163735i/27276428.jpg' },
  
  // Business & Economics (5 books)
  { id: 'b34', title: 'The Lean Startup', author: 'Eric Ries', category: 'Business', type: 'PDF', totalCount: 5, availableCount: 4, pdfUrl: '', coverImageUrl: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1333576870i/10127019.jpg' },
  { id: 'b35', title: 'Good to Great', author: 'Jim Collins', category: 'Business', type: 'Printed', totalCount: 6, availableCount: 4, pdfUrl: '', coverImageUrl: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1405861787i/76865.jpg' },
  { id: 'b36', title: 'The 7 Habits of Highly Effective People', author: 'Stephen R. Covey', category: 'Self-Help', type: 'Printed', totalCount: 7, availableCount: 5, pdfUrl: '', coverImageUrl: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1405861787i/36072.jpg' },
  { id: 'b37', title: 'Thinking, Fast and Slow', author: 'Daniel Kahneman', category: 'Psychology', type: 'PDF', totalCount: 5, availableCount: 3, pdfUrl: '', coverImageUrl: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1317793965i/11468377.jpg' },
  { id: 'b38', title: 'Atomic Habits', author: 'James Clear', category: 'Self-Help', type: 'PDF', totalCount: 8, availableCount: 6, pdfUrl: '', coverImageUrl: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1535115320i/40121378.jpg' },
  
  // Mathematics & Statistics (3 books)
  { id: 'b39', title: 'Introduction to Linear Algebra', author: 'Gilbert Strang', category: 'Mathematics', type: 'Printed', totalCount: 4, availableCount: 2, pdfUrl: '', coverImageUrl: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1348990566i/5470.jpg' },
  { id: 'b40', title: 'Statistics for Dummies', author: 'Deborah J. Rumsey', category: 'Statistics', type: 'PDF', totalCount: 5, availableCount: 4, pdfUrl: '', coverImageUrl: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1328834793i/13590036.jpg' },
  { id: 'b41', title: 'Calculus Made Easy', author: 'Silvanus P. Thompson', category: 'Mathematics', type: 'PDF', totalCount: 4, availableCount: 3, pdfUrl: '', coverImageUrl: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1328834793i/13590036.jpg' },
  
  // History & Biography (4 books)
  { id: 'b42', title: 'The Diary of a Young Girl', author: 'Anne Frank', category: 'History', type: 'Printed', totalCount: 6, availableCount: 4, pdfUrl: '', coverImageUrl: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1560816565i/48855.jpg' },
  { id: 'b43', title: 'The Wright Brothers', author: 'David McCullough', category: 'Biography', type: 'Printed', totalCount: 4, availableCount: 3, pdfUrl: '', coverImageUrl: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1420585954i/23692271.jpg' },
  { id: 'b44', title: 'Steve Jobs', author: 'Walter Isaacson', category: 'Biography', type: 'PDF', totalCount: 5, availableCount: 3, pdfUrl: '', coverImageUrl: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1511288482i/11084145.jpg' },
  { id: 'b45', title: 'Sapiens', author: 'Yuval Noah Harari', category: 'History', type: 'Printed', totalCount: 6, availableCount: 4, pdfUrl: '', coverImageUrl: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1420585954i/23692271.jpg' },
  
  // Philosophy & Psychology (4 books)
  { id: 'b46', title: 'Meditations', author: 'Marcus Aurelius', category: 'Philosophy', type: 'PDF', totalCount: 5, availableCount: 4, pdfUrl: '', coverImageUrl: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1421852342i/30659.jpg' },
  { id: 'b47', title: 'The Art of War', author: 'Sun Tzu', category: 'Philosophy', type: 'PDF', totalCount: 6, availableCount: 5, pdfUrl: '', coverImageUrl: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1327869409i/10534.jpg' },
  { id: 'b48', title: 'Man\'s Search for Meaning', author: 'Viktor E. Frankl', category: 'Psychology', type: 'Printed', totalCount: 7, availableCount: 5, pdfUrl: '', coverImageUrl: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1535419399i/4069.jpg' },
  { id: 'b49', title: 'The Power of Now', author: 'Eckhart Tolle', category: 'Spirituality', type: 'PDF', totalCount: 5, availableCount: 4, pdfUrl: '', coverImageUrl: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1327869409i/6708.jpg' },
  
  // DevOps & Additional Tech (1 book)
  { id: 'b50', title: 'The Phoenix Project', author: 'Gene Kim', category: 'DevOps', type: 'Printed', totalCount: 5, availableCount: 4, pdfUrl: '', coverImageUrl: 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1361113128i/17255186.jpg' },
]

export async function listBooks() {
  if (demoMode) return demoBooks
  const { data, error } = await supabase.from('books').select('*').order('created_at', { ascending: false })
  if (error) throw error
  // Transform snake_case to camelCase
  return (data || []).map(book => ({
    id: book.id,
    title: book.title,
    author: book.author,
    category: book.category,
    type: book.type,
    totalCount: book.total_count,
    availableCount: book.available_count,
    pdfUrl: book.pdf_url || '',
    coverImageUrl: book.cover_image_url || '',
  }))
}

export async function getBook(bookId) {
  if (demoMode) return demoBooks.find((b) => b.id === bookId)
  const { data, error } = await supabase.from('books').select('*').eq('id', bookId).single()
  if (error) throw error
  if (!data) return null
  // Transform snake_case to camelCase
  return {
    id: data.id,
    title: data.title,
    author: data.author,
    category: data.category,
    type: data.type,
    totalCount: data.total_count,
    availableCount: data.available_count,
    pdfUrl: data.pdf_url || '',
    coverImageUrl: data.cover_image_url || '',
  }
}

export async function createBook(payload, pdfFile, coverImageFile) {
  if (demoMode) return { id: crypto.randomUUID(), ...payload }

  let pdfUrl = ''
  let coverImageUrl = ''
  
  // Upload PDF if provided
  if (pdfFile && supabase) {
    try {
      const fileExt = pdfFile.name.split('.').pop()
      const fileName = `${crypto.randomUUID()}.${fileExt}`
      const filePath = `books/${fileName}`

      const { error: uploadError } = await supabase.storage.from('book-pdfs').upload(filePath, pdfFile)
      
      if (uploadError) throw uploadError

      const { data: urlData } = supabase.storage.from('book-pdfs').getPublicUrl(filePath)
      pdfUrl = urlData.publicUrl
    } catch (error) {
      // eslint-disable-next-line no-console
      console.warn('Failed to upload PDF. Book will be created without PDF.', error)
    }
  }

  // Upload cover image if provided
  if (coverImageFile && supabase) {
    try {
      const fileExt = coverImageFile.name.split('.').pop()
      const fileName = `covers/${crypto.randomUUID()}.${fileExt}`
      const filePath = `books/${fileName}`

      const { error: uploadError } = await supabase.storage.from('book-pdfs').upload(filePath, coverImageFile)
      
      if (uploadError) throw uploadError

      const { data: urlData } = supabase.storage.from('book-pdfs').getPublicUrl(filePath)
      coverImageUrl = urlData.publicUrl
    } catch (error) {
      // eslint-disable-next-line no-console
      console.warn('Failed to upload cover image. Book will be created without cover.', error)
    }
  }

  const { data, error } = await supabase
    .from('books')
    .insert({
      ...payload,
      pdf_url: pdfUrl || '',
      cover_image_url: coverImageUrl || '',
      available_count: payload.totalCount,
      total_count: payload.totalCount,
    })
    .select()
    .single()

  if (error) throw error
  
  // Transform to match expected format
  return {
    id: data.id,
    title: data.title,
    author: data.author,
    category: data.category,
    type: data.type,
    totalCount: data.total_count,
    availableCount: data.available_count,
    pdfUrl: data.pdf_url,
    coverImageUrl: data.cover_image_url || '',
  }
}

export async function decrementAvailability(bookId) {
  if (demoMode) return
  
  // Use RPC or transaction-like approach
  const { data: book } = await supabase.from('books').select('available_count').eq('id', bookId).single()
  
  if (!book) throw new Error('Book not found')
  if (book.available_count <= 0) throw new Error('No copies available')

  const { error } = await supabase
    .from('books')
    .update({ available_count: book.available_count - 1 })
    .eq('id', bookId)

  if (error) throw error
}

export async function incrementAvailability(bookId) {
  if (demoMode) return
  
  const { data: book } = await supabase.from('books').select('available_count').eq('id', bookId).single()
  
  if (!book) throw new Error('Book not found')

  const { error } = await supabase
    .from('books')
    .update({ available_count: book.available_count + 1 })
    .eq('id', bookId)

  if (error) throw error
}
