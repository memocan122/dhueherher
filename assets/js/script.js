document.getElementById("loadBtn").addEventListener("click", () => {
    fetch("https://jsonplaceholder.typicode.com/comments")
        .then(response => response.json())
        .then(data => {
            let tbody = document.querySelector("#dataTable tbody");
            tbody.innerHTML = ""; // təmizləyirik ki təkrar dolmasın

            data.slice(0, 20).forEach(item => { // 20 dənə göstərək ki ekran dolmasın
                let row = `
                    <tr>
                        <td>${item.id}</td>
                        <td>${item.name}</td>
                        <td>${item.email}</td>
                        <td>${item.body}</td>
                    </tr>
                `;
                tbody.innerHTML += row;
            });
        })
        .catch(error => console.log("Xəta:", error));
});
