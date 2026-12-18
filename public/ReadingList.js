async function createReadingList(){
    await fetch('/readinglist', {
        method: 'POST',
        body: JSON.stringify({
            bookTitle: `${document.getElementById('bookTitle').value}`,
            bookAuthor: `${document.getElementById('bookAuthor').value}`,
            bookPublishYear: `${document.getElementById('bookPublishYear').value}`,
            bookPublisher: `${document.getElementById('bookPublisher').value}`,
            bookCover: `${document.getElementById('bookCover').value}`,
        }),
        headers: {
            'content-type': 'application/json',
        },
    }).then((result) => result.json());
    await loadReadingListDatabase();
}

async function loadReadingListDatabase(){
    await fetch('/readinglist') 
    .then((result) => result.json())
    .then((resultJson) => {
        console.log('Result JSON', resultJson);
        const table = document.createElement('table');
        table.setAttribute('id', 'readingListTable')
        const tableRow = document.createElement('tr');
    
        const tableHeadingBookTitle = document.createElement('th');
        tableHeadingBookTitle.innerHTML = 'Book Title';

        const tableHeadingBookAuthor = document.createElement('th');
        tableHeadingBookAuthor.innerHTML = 'Book Author';

        const tableHeadingBookPublishYear = document.createElement('th');
        tableHeadingBookPublishYear.innerHTML = 'Book Published Year';

        const tableHeadingBookPublisher = document.createElement('th');
        tableHeadingBookPublisher.innerHTML = 'Book Publisher';

        const tableHeadingBookCover = document.createElement('th');
        tableHeadingBookCover.innerHTML = 'Book Cover';


        tableRow.appendChild(tableHeadingBookTitle);
        tableRow.appendChild(tableHeadingBookAuthor);
        tableRow.appendChild(tableHeadingBookPublishYear);
        tableRow.appendChild(tableHeadingBookPublisher);
        tableRow.appendChild(tableHeadingBookCover);
        
        table.appendChild(tableRow)

        //Add Data to the table
        resultJson.forEach((book) => {
            const bookTableRow = document.createElement('tr');
            const bookTableTitle = document.createElement('td');
            const bookTableAuthor = document.createElement('td');
            const bookTablePublishYear = document.createElement('td');
            const bookTablePublisher = document.createElement('td');
            const bookTableCover = document.createElement('td');
            //change from innerHTML to .textContent
            bookTableTitle.textContent = book['book_title'];
            bookTableAuthor.textContent = book['book_author'];
            bookTablePublishYear.textContent = book['book_publish_year'];
            bookTablePublisher.textContent = book['book_publisher'];
            bookTableCover.textContent = book['book_cover'];

            bookTableRow.appendChild(bookTableTitle);
            bookTableRow.appendChild(bookTableAuthor);
            bookTableRow.appendChild(bookTablePublishYear);
            bookTableRow.appendChild(bookTablePublisher);
            bookTableRow.appendChild(bookTableCover);

            table.appendChild(bookTableRow);

        });
        const preExistingTable = document.getElementById('readingListTable'); 
        //replace it with readinglist table
       // - prevents duplicating tables when adding new books
        if(preExistingTable){
            preExistingTable.remove();
        }
        document.getElementById('readingListContainer').appendChild(table); //update this
    });
}

window.onload = loadReadingListDatabase;







