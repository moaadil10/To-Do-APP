let form = document.getElementById("form");
let input = document.getElementById("input");
let msg = document.getElementById("msg");
let posts = document.getElementById("posts");

let data = JSON.parse(localStorage.getItem("posts")) || [];

form.addEventListener("submit", (e) => {
    e.preventDefault();
    formValidation();
});


let formValidation = () => {
    if (input.value.trim() === "") {
        msg.innerHTML = "Post cannot be blank <br><br>";
        console.log("failure");
    } else {
        msg.innerHTML = "";
        console.log("success");
        acceptedData();
    }
};

let acceptedData = () => {
    data.push({ text: input.value });
    localStorage.setItem("posts", JSON.stringify(data));
    createPosts();
    input.value = "";
};

let createPosts = () => {
    posts.innerHTML = "";
    data.forEach((post, index) => {
        posts.innerHTML += `
        <div>
            <p>${post.text}</p>
            <span class="options">
                <i onClick="editPost(${index})" class="fas fa-edit"></i>
                <i onClick="deletePost(${index})" class="fas fa-trash-alt"></i>
            </span>
        </div>
        `;
    });
};

let editPost = (index) => {
    input.value = data[index].text;
    deletePost(index); // Remove old post before editing
};

let deletePost = (index) => {
    data.splice(index, 1);
    localStorage.setItem("posts", JSON.stringify(data));
    createPosts();
};

// Load posts on page load
window.onload = createPosts;
