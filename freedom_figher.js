document.addEventListener('DOMContentLoaded', () => {
    const picsDiv = document.getElementById('pics');
    const favoritesDiv = document.getElementById('favorites');
    const actionsList = document.getElementById('actions');
    const counterDisplay = document.getElementById('count');
    const originalOrder = Array.from(picsDiv.children);

    picsDiv.addEventListener('click', (e) => {
        if (e.target.tagName === 'IMG') {
            const img = e.target;
            
            favoritesDiv.appendChild(img);
            
            img.style.border = "5px solid green";
            
            logAction(`Moved ${img.getAttribute('src')} to favorites`);
            
            const imgNum = img.id.replace('img', '');
            logAction(`Image ${imgNum} selected as favorite`);
            
            updateUI();
        }
    });

    favoritesDiv.addEventListener('click', (e) => {
        if (e.target.tagName === 'IMG') {
            const img = e.target;
            
            const index = originalOrder.indexOf(img);
          
            const nextImage = originalOrder.slice(index + 1).find(item => picsDiv.contains(item));
            
            if (nextImage) {
                picsDiv.insertBefore(img, nextImage);
            } else {
                picsDiv.appendChild(img);
            }

            img.style.border = "none";
            logAction(`Reverted ${img.getAttribute('src')} back to the main list`);
            
            updateUI();
        }
    });

    function logAction(message) {
        const li = document.createElement('li');
        li.textContent = message;
        actionsList.appendChild(li);
    }

    function updateUI() {
        const remaining = picsDiv.querySelectorAll('img').length;
        counterDisplay.textContent = remaining;
        
    
        if (remaining === 0) {
            logAction("All images have been selected!");
        }
    }
});