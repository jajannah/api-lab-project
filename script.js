const button = document.getElementById("fetchBtn");
const container = document.getElementById("dataContainer");

button.addEventListener("click", fetchData);

function fetchData() {
    container.innerHTML = "Loading...";

    fetch("https://jsonplaceholder.typicode.com/users")
        .then(response => response.json())

        .then(data => {
            container.innerHTML = "";

            data.forEach(user => {
                const div = document.createElement("div");
                div.innerHTML = `
          <p><strong>Name:</strong> ${user.name}</p>
          <p><strong>Email:</strong> ${user.email}</p>
          <hr>
        `;
                container.appendChild(div);
            });
        })

        .catch(error => {
            container.innerHTML = "Error loading data!";
            console.error(error);
        });
}

container.innerHTML = "Loading...";