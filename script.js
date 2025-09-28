document.getElementById("userForm").addEventListener("submit", function (event) {
  event.preventDefault(); 

  const name = document.getElementById("name").value.trim();
  const age = Number(document.getElementById("age").value);

  
  if (!name || !age) {
    alert("Please enter valid details.");
    return;
  }

 
  const votingPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
      if (age > 18) {
        resolve(`Welcome, ${name}. You can vote.`);
      } else {
        reject(`Oh sorry ${name}. You aren't old enough.`);
      }
    }, 4000); 
  });

  votingPromise
    .then((message) => alert(message))
    .catch((errorMessage) => alert(errorMessage));
});


