function formatName(firstName, lastName) {
  let formated = `${lastName.trim().toUpperCase()} ${firstName
    .trim()
    .charAt(0)
    .toUpperCase()}${firstName.trim().slice(1)}`;

  return formated;
}

console.log(formatName(" esther ", " ogbu "));
