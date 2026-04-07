const name = process.argv[2];
const age = parseInt(process.argv[3]);

if (name.length) {
  console.log(`Hello , ${name}`);
}

if (age) {
  if (typeof age !== "number") {
    console.log("Age should be a number!");
  } else if (age < 0) {
    console.log("Age can't be a negative value!");
  } else {
    if (age >= 18) {
      console.log(`You are an adult.`);
    } else {
      console.log(`You are a minor.`);
    }
  }
}
