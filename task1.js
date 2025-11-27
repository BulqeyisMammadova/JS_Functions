const persons = [
    {
        id: 1,
        firstname: "Dan",
        lastname: "Tiger",
        image: "url",
        birthday: "03.18.1990",
        gender: "male",
        hobbie: ["Football", "Reading"],
        nationality: "switzerland",
        friends: [325330, 325334],
        residence: 10041
    },
    {
        id: 2,
        firstname: "Fan",
        lastname: "Tiger",
        image: "url",
        birthday: "03.18.2005",
        gender: "male",
        hobbie: ["Football", "Reading"],
        nationality: "switzerland",
        friends: [325330, 325334],
        residence: 10041
    },
    {
        id: 3,
        firstname: "Frank",
        lastname: "Lion",
        image: "url",
        birthday: "10.05.1991",
        gender: "male",
        hobbie: ["walking", "basketball"],
        nationality: "syria",
        friends: ["", "", ""],
        residence: 10041
    },
    {
        id: 4,
        firstname: "Bilal",
        lastname: "Zakki",
        image: "url",
        birthday: "08.19.1999",
        gender: "female",
        hobbie: ["swimming", "walking"],
        nationality: "canda",
        friends: [325330, 325326],
        residence: 10012
    },
    {
        id: 10,
        firstname: "Omar",
        lastname: "Khaled",
        image: "url",
        birthday: "01.11.2001",
        gender: "male",
        hobbie: ["basketball", "swimming"],
        nationality: "jordan",
        friends: [],
        residence: 10041
    },
    {
        id: 11,
        firstname: "Maria",
        lastname: "Costa",
        image: "url",
        birthday: "02.24.1992",
        gender: "female",
        hobbie: ["traveling", "reading"],
        nationality: "portugal",
        friends: [325333],
        residence: 10025
    },
    {
        id: 12,
        firstname: "Eren",
        lastname: "Demir",
        image: "url",
        birthday: "05.10.1997",
        gender: "male",
        hobbie: ["gym", "movies"],
        nationality: "turkey",
        friends: [],
        residence: 10041
    },
    {
        id: 13,
        firstname: "Nora",
        lastname: "Schmidt",
        image: "url",
        birthday: "11.03.1989",
        gender: "female",
        hobbie: ["painting", "hiking"],
        nationality: "austria",
        friends: [325326, 325334],
        residence: 10010
    },
    {
        id: 14,
        firstname: "Hakim",
        lastname: "Rahman",
        image: "url",
        birthday: "03.03.1994",
        gender: "male",
        hobbie: ["football", "programming"],
        nationality: "morocco",
        friends: [],
        residence: 10014
    }
]


// Find
// function getById(id){
//     const findPerson = persons.find((item)=> item.id == id)
//     console.log(findPerson);
// }
// getById(11)



// Filter
// function getGender(gender){
//     const findGenders = persons.filter(item=> item.gender == gender)
//     console.log(findGenders);
// }
// getGender("female")



// Add 
// Push
let newPerson = {
    id: 15,
    firstname: "Sedef",
    lastname: "Mammadova",
    image: "url",
    birthday: "04.10.2006",
    gender: "female",
    hobbie: ["football", "programming"],
    nationality: "portugal",
    friends: [555],
    residence: 10555
}
//  persons.push(newPerson)
// console.log(persons);




// UnShift
let newPerson2 = {
    id: 16,
    firstname: "Murad",
    lastname: "Mammadov",
    image: "url",
    birthday: "04.05.2006",
    gender: "male",
    hobbie: ["football", "programming"],
    nationality: "portugal",
    friends: [1111],
    residence: 12345
}
// persons.unshift(newPerson2)
// console.log(persons);


let newPerson3 = {
    id: 17,
    firstname: "Aysel",
    lastname: "Kerimli",
    image: "url",
    birthday: "10.05.2006",
    gender: "female",
    hobbie: ["football", "programming"],
    nationality: "portugal",
    friends: [22222],
    residence: 54321
}
// Splice

// persons.splice(5,0,newPerson,newPerson2,newPerson3)
// console.log(persons);




// Slice

// persons.slice(5,3)
// console.log(persons);