type PlaywrightError = {
  matcherResult?: {
    expected?: string;
    actual?: string;
  };
  message?: string;
};

export function logAssertionErrorForMatch(error: unknown) {
  const e = error as PlaywrightError;

  if (e.matcherResult) {
    console.log("Assertion failed:");
    console.log("Expected:", e.matcherResult.expected ?? "N/A");
    console.log("Actual:", e.matcherResult.actual ?? "N/A");
  } else if (e && typeof e === "object" && "message" in e) {
    // fallback for any error with a message property
    console.log("Error:", (e as { message: string }).message);
  } else {
    // fallback for unknown error types
    console.log("Unknown error:", error);
  }
}

export function generateRandomEmail (domain: string = '@mkcorp.com'){
  return `User${Date.now()}${Math.floor(Math.random()*1000)}${domain}`;
}

export function generateRandomPhoneNumber (startDigits: string = '787'){
  let number = Math.floor(Math.random()*100000000).toString().substring(0,7);
  number = startDigits+number;
  console.log(`Number generated in Library is : ${number}`);
  return Number(number);
}
