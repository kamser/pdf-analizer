console.log("this is a test");

type UserTest = {
    name: String;
    age: Number;
};

const person = {
    name: 'keylor',
    age: 30
} satisfies UserTest    ;

console.log('The user is: ', person.name, 'and his age is: ', person.age);