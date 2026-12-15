// Task 3: shortestTitle (Medium)
// Find the post with the shortest title.
//
// - Fetch API + "/posts?_limit=10".
// - Use reduce to find the post with the shortest title. Compare title.length.
// - Log the title and then its length.
//
// Expected result:
// qui est esse
// 12

const API = "https://jsonplaceholder.typicode.com";

// your code




async function main() {
    const res = await fetch(API + "/posts?_limit=10");
    const posts = await res.json();

    const shortestTitle = posts.reduce((shortest, post) => {
        if (post.title.length < shortest.title.length) {
            return post;
        }
        return shortest;
    });

    console.log(shortestTitle.title);
    console.log(shortestTitle.title.length);
}

main();