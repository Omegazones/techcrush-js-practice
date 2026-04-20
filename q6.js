const myProfile = {
  name: "John",
  age: 35,
  country: "Nigeria",
  hobby: "Reading",
};

function displayProfile(person) {
  console.log(
    `My name is ${person.name}, I am ${person.age} years old, I'm from ${person.country}, and I like ${person.hobby}`,
  );
}

displayProfile(myProfile);
