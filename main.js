


const userList = document.getElementById("posts");

fetch("https://jsonplaceholder.typicode.com/todos")
.then(response => response.json())
.then(data => {
    console.log(data);
    data.forEach(obyekti => {
        const newItem =document.createElement("li");
        newItem.className = "w-[300px] p-4 bg-red-200 rounded-lg";

        newItem.innerHTML =
        `
        <h2>  userId  : ${obyekti.userId}</h2>
         <h2>  Id  : ${obyekti.id}</h2>
        <h2>  Name  : ${obyekti.title}</h2>
        `
        userList.appendChild(newItem);
    })
})
.catch(error => {
    console.log("API error");
    
})
