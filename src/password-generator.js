
import generatePassword from "generate-password";

// function to generate a random password
function generateRandomPassword() {
  const password = generatePassword.generate({
    length: 12,           // Password length
    numbers: true,        // Include numbers
    symbols: true,        // Include symbols
    uppercase: true,      // Include uppercase letters
    lowercase: true,      // Include lowercase letters
    excludeAmbiguous: false // Allow ambiguous characters
  });

  console.log("Generated Password:", password);
  return password;
}

// generate and log the password
generateRandomPassword();
