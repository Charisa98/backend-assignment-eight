function validateName(name) {
  if (!name || name.trim().length < 2) {
    return "Name must be at least 2 characters";
  }
  return null;
}
function validateAge(age) {
  if (typeof age !== "number" || age < 1) {
    return "Age must be a positive number";
  }
  return null;
}

function validateGender(gender) {
  if (!gender) return "gender is required";

  const cleanGender = gender.trim().toUpperCase();

  if (cleanGender.length !== 1) {
    return "Gender must be one character (M, F, O)";
  }

  const allowedGenders = ["M", "F", "O"];
  if (!allowedGenders.includes(cleanGender)) {
    return "Gender must be M, F, or O";
  }
}

export { validateAge, validateGender, validateName };
