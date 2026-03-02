const person = {
    name : 'selim', 
    fruit : 'dalim', 
    dish : 'halim ', 
    friend : ['alim', 'kolim', 'lamim'] , 
    isRich : false , 
    money : 34000,
}


console.log(person) ;


const personJSON = JSON.stringify(person) ;
console.log(personJSON) ;

const parseJSON = JSON.parse(personJSON) ;
console.log(parseJSON)