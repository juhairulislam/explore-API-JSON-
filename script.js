
const loadData = () => {
    fetch('https://jsonplaceholder.typicode.com/posts/1')
    .then((response) => response.json())
    .then((data) => console.log(data)) ;
}







// const person = {
//     name : 'selim', 
//     fruit : 'dalim', 
//     dish : 'halim ', 
//     friend : ['alim', 'kolim', 'lamim'] , 
//     isRich : false , 
//     money : 34000,
// }


// console.log(person) ;


// const personJSON = JSON.stringify(person) ;
// console.log(personJSON) ;

// const parseJSON = JSON.parse(personJSON) ;
// console.log(parseJSON)


