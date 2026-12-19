fetch("https://jsonplaceholder.typicode.com/users/1")
    .then(respons => respons.json() )
    .then(data => {
        document.getElementById("nama").textContent = data.name;
        document.getElementById("email").textContent = data.email;
    });