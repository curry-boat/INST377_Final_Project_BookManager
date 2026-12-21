
BookManager is a web application that allows users to search, browse, and save books. It is suppose to provide an easy way for users to save books that they like. This application uses Open Library API, HTML, CSS, Javascript for the frontend and Node.js for the backend.

Before installing the application, you must use Node.js, npm, Git, and the Supabase database to run the program.
- Clone GitHub repository
- Navigate the prohect directory
- Install and run: npm install
- create a .env file with the SUPABASE url and key:
SUPABASE_URL='https://tigqxzvjdgjtzxixdoic.supabase.co'
SUPABASE_KEY='sb_publishable_DsORLub0l18Fje2uSRYXow_4RHLPE-B'

- Configure the SUPABASE table called readinglist containing: book_title, book_author, book_publish_year, book_publisher, book_cover

Dependencies
- Supabase
- Body Parser
- Dotenv
- Express.js
- jQuery.js
- Fabric.js

Bugs:
- the book cover on the Book Preview section is moveable!!!!
- it may takes some time to load the book results

Running the Application:
- Step 1: enter the command: npm start
- open a web browser and type: http://localhost:3000

The Application has four pages:
- Home Page: allows users to search for books by entering a book’s title author’s name, publisher, translator, and publication year. The website website then retrieves specific book information from the Open Library Search API and Open Library Covers API. 
- About Page: explains the purpose of BookManager, its features, and how it helps users find and organize their book searches.
- Reading List Page: allows users to view and organize books that they added.
- Help Page: provides instructions and common questions on using BookManager. 

APIs Used:
- Open Library Search API: https://openlibrary.org/search.json
- Open Library Covers API: https://openlibrary.org/dev/docs/api/covers

Testing:
- 

Limitations:
- searching books by author, publisher, and publication year is not fully implemented
- some books have missing cover pages
- some books have a long list of publisher names
- duplicate books could be saved in the reading list
- not on a mobile app format

For Future Developers:
- advanced book filtering system
- fix the ability to remove and add books to the reading list
- prevent users from saving duplicate books
- improve accessibility
- include iQuery, Gatsby, Fabric, DataTables if possible





