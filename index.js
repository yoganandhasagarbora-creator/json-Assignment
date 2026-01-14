const URL ="https://dummyjson.com/quotes";
fetch(URL)
.then(res=>res.json())
.then(data=>console.log(data));

const SRC="https://dummyjson.com/todos";
fetch(SRC)
.then(res=>res.json())
.then(data=>{
    for(i=0;i<=data.todos.length;i++){
        console.log(data.todos[i])
    }
})

fetch("https://jsonplaceholder.typicode.com/photos")
.then(res=>res.json())
.then(data=>console.log(data))

fetch("https://pokeapi.co/api/v2/pokemon/ditto")
.then(res=>res.json())
.then(data=>{
    for(i=0;i<=data.length;i++){
        console.log(data[i])
        
    }
})
