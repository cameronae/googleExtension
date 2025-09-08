chrome.action.onClicked.addListener(tab => {
    //executes when extension is clicked on
    chrome.scripting.executeScript({
        target:{tabId: tab.id},
        func: () => {
            alert('Hello from extension'); 
        }
    });    
}); 