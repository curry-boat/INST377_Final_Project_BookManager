const express = require('express');
const bodyParser = require('body-parser');
const supabaseClient = require('@supabase/supabase-js');
//const { isValidStateAbbreviation } = require('usa-state-validator');
const dotenv = require('dotenv');

const app = express();
const port = 3000;
dotenv.config();

app.use(bodyParser.json());
app.use(express.static(__dirname + '/public'))

// Initialize Supabase Client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = supabaseClient.createClient(supabaseUrl, supabaseKey);
const readingListTable = 'readinglist';

//Change it to BookManager.html
app.get('/', (req, res) => {
    res.sendFile('public/BookManager_Final_Project.html', { root: __dirname });
});

app.get('/books', async(req, res) => {
  const bookName = req.query.title || '';
  const formattedBookName = encodeURIComponent(bookName).replace(/%20/g, '+');
  //move Open Library API requests here and retrieve the results
  try{//insert the API link here!!!!!
        //use the {formattedBookName} to convert spaces to +++++
        const storeBooks = await fetch(`https://openlibrary.org/search.json?title=${formattedBookName}&limit=20&fields=key,title,author_name,first_publish_year,publisher,cover_i`)
        .then((result) => {
            if (!result.ok) {
                throw new Error('Request failed!');
            }else{
                return result.json();
            }
        });
        res.json(storeBooks);
    }catch (error) {
        console.error('Theres an Error while searching for books!', error);
        res.status(500).json({
          message: 'An error occurred while searching for books'
          });
      }
});

app.get('/readinglist', async (req, res) => {
  console.log('Loading Reading List.....');

  const { data, error } = await supabase.from(readingListTable).select();

  if (error) {
    console.log(`Error: ${JSON.stringify(error)}`);
    res.statusCode = 500;
    res.json({
      message: 'An error occurred when attempting to retrieve your data',
    });
  } else {
    console.log(`Recieved Data: ${JSON.stringify(data)}`);
    res.json(data);
  }
});

app.post('/readinglist', async (req, res) => {
  console.log('Attempting to add book to your reading list');
  console.log(`Request: ${JSON.stringify(req.body)}`);

  const bookTitle = req.body.bookTitle;
  const bookAuthor = req.body.bookAuthor;
  const bookPublishYear = req.body.bookPublishYear;
  const bookPublisher = req.body.bookPublisher;
  const bookCover = req.body.bookCover;

  //const firstName = req.body.firstName;
  //const lastName = req.body.lastName;
  //const state = req.body.state;

  const { data, error } = await supabase
    .from(readingListTable)
    .insert([
      {
        book_title: bookTitle,
        book_author: bookAuthor,
        book_publish_year: bookPublishYear,
        book_publisher: bookPublisher,
        book_cover: bookCover
      },
    ])
    .select();

  if (error) {
    console.log(`Error: ${JSON.stringify(error)}`);
    res.statusCode = 500;
    res.json({
      message: 'An error occurred when attempting to save your data',
    });
  } else {
    console.log(`Saved Data: ${JSON.stringify(data)}`);
    res.json(data);
  }
});

app.listen(port, () => {
  console.log(`App is available on port: ${port}`);
});