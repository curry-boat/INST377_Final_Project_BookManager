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
        resultJson.forEach((customer) => {
            const customerTableRow = document.createElement('tr');
            const customerTableFirstName = document.createElement('td');
            const customerTableLastName = document.createElement('td');
            const customerTableState = document.createElement('td');

            customerTableFirstName.innerHTML = customer['customer_first_name']
            customerTableLastName.innerHTML = customer['customer_last_name']
            customerTableState.innerHTML = customer['customer_state']

            customerTableRow.appendChild(customerTableFirstName);
            customerTableRow.appendChild(customerTableLastName);
            customerTableRow.appendChild(customerTableState);

            table.appendChild(customerTableRow);

        });
        const preExistingTable = document.getElementById('customerInfoTable');
        if(preExistingTable){
            preExistingTable.remove();
        }
        document.body.appendChild(table);
    });
}

window.onload = loadReadingListDatabase;







