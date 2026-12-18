async function loadCustomerDatabase(){
    await fetch('/customers') 
    .then((result) => result.json())
    .then((resultJson) => {
        console.log('Result JSON', resultJson);
        const table = document.createElement('table');
        const tableRow = document.createElement('tr');
    
        const tableHeadingFirstName = document.createElement('th');
        tableHeadingFirstName.innerHTML = 'First Name';

        const tableHeadingLastName = document.createElement('th');
        tableHeadingFirstName.innerHTML = 'Last Name';

        const tableHeadingState = document.createElement('th');
        tableHeadingState.innerHTML = 'State';

        tableRow.appendChild(tableHeadingFirstName);
        tableRow.appendChild(tableHeadingLastName);
        tableRow.appendChild(tableHeadingState);
        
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
        document.body.appendChild(table);
    });
}

window.onload = loadCustomerDatabase;

