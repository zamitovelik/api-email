const container = document.getElementById("comments");

async function getComments() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/comments");
        const data = await response.json();

        data.forEach(comment => {
            const card = document.createElement("div");
            card.classList.add("card");

            card.innerHTML = `
                <h3>Name: ${comment.name}</h3>
                <a href="mailto:${comment.email}">Email: ${comment.email}</a>
                <p><strong>Comment:</strong> ${comment.body}</p>
            `;

            container.appendChild(card);
        });

    } catch (error) {
        console.log("Ошибка:", error);
    }
}

getComments();
