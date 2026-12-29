let person = JSON.parse(localStorage.getItem("person")) || [];

let username = document.getElementById("name") 
let age = document.getElementById("age")
let city = document.getElementById("city")
let country = document.getElementById("country")
let hobby = document.getElementById("hobby")
let submit = document.getElementById("submit")

function APerson(name, age, city, country, hobby) {
    this.name = name;
    this.age = age;
    this.city = city;
    this.country = country;
    this.hobby = hobby;
}
submit.addEventListener("click", function() {
    let newperson = new APerson(username.value, age.value, city.value, country.value, hobby.value);
    person.push(newperson);
    localStorage.setItem("person", JSON.stringify(person)); 
})
