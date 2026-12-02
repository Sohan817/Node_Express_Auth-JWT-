const handleError = (err) => {
  const errors = { email: "", password: "" };

  //handle errors
  if (err.message.includes("user validation failed")) {
    Object.values(err.errors).forEach(({ properties }) => {
      errors[properties.path] = properties.message;
    });
  }

  //duplicate error code
  if (err.code === 11000) {
    errors.email = "Email is already registered";
    return errors;
  }
  return errors;
};

module.exports = handleError;
