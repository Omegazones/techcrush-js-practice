function formatName(firstName, lastName) {
  let formated = `${lastName.trim().toUpperCase()}${firstName.replace(
    "e",
    "E",
  )}`;

  return formated;
}

console.log(formatName(" esther ", " ogbu "));
