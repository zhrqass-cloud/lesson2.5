// Task 5: createTodo (Hard)
// Send a new todo to the server.
//
// - Send a POST request to API + "/todos". The body is JSON text of { title: "Buy milk", completed: false, userId: 1 }. Do not forget the Content-Type header.
// - Log response.status, then the title and the userId of the todo that the server returns.
//
// Expected result:
// 201
// Buy milk
// 1



// your code


const API = "https://jsonplaceholder.typicode.com";

async function main() {
    const res = await fetch(API + "/todos", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({title: "Buy milk",completed: false, userId: 1 })
    });

    const todo = await res.json();

    console.log(res.status);
    console.log(todo.title);
    console.log(todo.userId);
}

main();