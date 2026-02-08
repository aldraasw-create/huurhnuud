function handleYes() {
  // Display the kitten with a kiss
  document.getElementById('kitten').style.display = 'block';
  document.getElementById('choices').style.display = 'none';
}

function handleNo() {
  // Change the position of the "No" button when clicked
  const yesButton = document.getElementById('yesButton');
  const noButton = document.getElementById('noButton');
  
  let tempPosition = yesButton.style.order;
  yesButton.style.order = noButton.style.order;
  noButton.style.order = tempPosition;
}
