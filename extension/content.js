let lastLetter = null;
let lastActionTime = 0;
const ACTION_COOLDOWN = 700;

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  const { letter } = request;
  const now = Date.now();
  if (letter && (letter !== lastLetter || now - lastActionTime > ACTION_COOLDOWN)) {
    lastLetter = letter;
    lastActionTime = now;
    
    switch (letter) {
      case 'U': 
        window.history.back(); 
        console.log('Navigation: Go Back');
        break;
      case 'O': 
        window.history.forward(); 
        console.log('Navigation: Go Forward');
        break;
      case 'C': 
        location.reload(); 
        console.log('Navigation: Reload Page');
        break;
      case 'L': 
        window.scrollBy(0, -200); 
        console.log('Navigation: Scroll Up');
        break;
      case 'K': 
        window.scrollBy(0, 200); 
        console.log('Navigation: Scroll Down');
        break;
      case 'W': 
        window.scrollTo(0, 0); 
        console.log('Navigation: Go to Top');
        break;
    }
  }
});
