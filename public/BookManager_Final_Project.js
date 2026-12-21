//BookManager_FinalProject.js
//refer to Lab 7 for planning the API
//Need to fix the author, publisher, year search engine!!!!!
const bookCanvas = new fabric.Canvas('bookCanvas');
//added bookCanvas from Fabrics.js

//create a function displays the top results with bookcovers
async function displayBookPreview(book){
    bookCanvas.clear(); // clear up previous book previews
    const bookPreviews = new fabric.Textbox(book.title, {
        left: 165,
        top: 25,
        width: 310,
        fontSize: 24,
        fill: 'black'
    });
    bookCanvas.add(bookPreviews);

    if (book.cover_i){
        const coverPreviewURL = `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`;
        fabric.Image.fromURL(coverPreviewURL, function(coverImage) {
            if (!coverImage || !coverImage.width) {
                return;
                //if image is unavailable
            }
            coverImage.set({
                left: 20,
                top: 25
            });
            bookCanvas.add(coverImage);
            bookCanvas.renderAll();
        });
    }
}


async function addToReadingList(book, readinglistButton){
    await fetch('/readinglist', {
        method: 'POST',
        body: JSON.stringify({
            bookTitle: book.title,
            bookAuthor: book.author_name?.join(', ') || 'Unknown',
            bookPublishYear: book.first_publish_year || null,
            bookPublisher: book.publisher?.join(', ') || 'Unknown',
            bookCover: book.cover_i || null
        }),
        headers: {
            'content-type': 'application/json',
        },
    }).then((result) => {
        if (!result.ok){
                throw new Error('Request failed!');
            }else{
                return result.json();
            }
    }); //Add the ability to add books to reading list
    readinglistButton.textContent = 'Added to Reading List';
    readinglistButton.disabled = true;
    //await loadReadingListDatabase();
}


async function searchBooks(event){
    event.preventDefault();//prevents refreshing
    const bookName = document.getElementById('bookTitle').value.trim();
    //How to solve the author, publisher, year search issue:
    const bookAuthor = document.getElementById('bookAuthor').value.trim();
    const bookPublisher = document.getElementById('bookPublisher').value.trim();
    const bookYear = document.getElementById('bookPublishYear').value.trim(); //year

    const formattedBookName = encodeURIComponent(bookName).replace(/%20/g, '+');
     //How to solve the author, publisher, year search issue:
    const formattedBookAuthor = encodeURIComponent(bookAuthor).replace(/%20/g, '+');
    const formattedBookPublisher = encodeURIComponent(bookPublisher).replace(/%20/g, '+');
    const formattedBookYear = encodeURIComponent(bookYear).replace(/%20/g, '+');

    //Get elements
    const bookTable = document.getElementById('bookTable');
    const bookResults = document.getElementById('bookResults');
    //clear previous search results
    bookResults.innerHTML = '';
    bookTable.style.display = 'none';
    
        try{//insert the API link here!!!!!
        //use the {formattedBookName} to convert spaces to +++++
        const storeBooks = await fetch(`/books?title=${formattedBookName}`)
        .then((result) => {
            if (!result.ok){
                throw new Error('Request failed!');
            }else{
                return result.json();
            }
        });

        const storeBooksFiltered = storeBooks.docs.slice(0, 20);//the main reason why table is not showing up!!!!
        console.log(storeBooksFiltered);

        //loop through books and create the table
        storeBooksFiltered.forEach((book) => {
            const tableRow = document.createElement('tr');
            const bookTitle = document.createElement('td');
            const bookAuthor = document.createElement('td');
            const bookPublishYear = document.createElement('td');
            const bookPublisher = document.createElement('td');
            const bookCover = document.createElement('td');
            const readingList = document.createElement('td');
            //get title and author information
            bookTitle.textContent = book['title'];
            bookAuthor.textContent = book['author_name']
                ? book['author_name'].join(', ')
                : 'Unknown Author';
            bookPublishYear.textContent =
                book['first_publish_year'] || 'Unknown';
            bookPublisher.textContent = book['publisher']
                ? book['publisher'].join(', ')
                : 'Unknown Publisher';
            //figure out how to get book covers!!!!
            //This section caused the API to not work: it needs backticks
            if (book.cover_i) {
                const coverImage = document.createElement('img');
                coverImage.src = `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`;
                coverImage.alt = `Cover of ${book.title}`;
                coverImage.width = 80;
                bookCover.appendChild(coverImage);
            } else {
                bookCover.textContent = 'Book Cover Unavailable';
            }

            //add a readling list button
            //figure out how to get the readinglist button to work
            const readinglistButton = document.createElement('button');
            readinglistButton.type = 'button';
            readinglistButton.textContent = 'Add to Reading List';
            readinglistButton.addEventListener('click', () => {
                addToReadingList(book, readinglistButton);
            });
            readingList.appendChild(readinglistButton);
            tableRow.appendChild(bookTitle);
            tableRow.appendChild(bookAuthor);
            tableRow.appendChild(bookPublishYear);
            tableRow.appendChild(bookPublisher);
            tableRow.appendChild(bookCover);
            tableRow.appendChild(readingList);

            bookResults.appendChild(tableRow);
        });

        if (storeBooksFiltered.length > 0){
            bookTable.style.display = 'table';
            displayBookPreview(storeBooksFiltered[0]);
        }

    } catch (error) {
        console.error('Theres an Error while searching for books!', error);
        
    } 
}
