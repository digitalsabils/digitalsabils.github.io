const { default: api } = ZoteroApiClient;

const fetchLibrary = async function() {
    let api_key = 'QZ3FkearFJSZYbQcVn0Uj97x';
    let items = [];
    const group_id = 2281953;
    const collection_id = 'K3MANU8L';
    let options = {limit:100, start:0};
    let response = await api(api_key, options).library('group', group_id).collections(collection_id).items().top().get();

    //read the response, assuming it was successful
    let totalResults = response.getTotalResults();
    console.log('Total Results: ' + totalResults);

    let totalRetrieved = 0;

    while (totalRetrieved < totalResults) {
        options.start = totalRetrieved;
        let response = await api(api_key, options).library('group', group_id).items().top().get();
        let results = response.getData();
        totalRetrieved = totalRetrieved + results.length;
        items.push(...results);
    }

    //do something with the item data
    let itemList = document.querySelector("#item-list");
    items.forEach((item) => {
        console.log(item);
        let li = document.createElement('li');
        li.innerHTML = '<span class="item-title">' + item.title + '</span>';
        itemList.appendChild(li);
    });
};

fetchLibrary();