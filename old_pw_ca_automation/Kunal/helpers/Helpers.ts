import fs from "fs";
import path from "path";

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

export function nameLength(){
  return Math.floor((Math.random()*4)+5);
}

export function generateRandomString(length: number){
  const chars = 'abcdefghijklmnopqrstuvwxyz'
  let result = '';
  for(let i=0; i<length; i++){
    result += chars.charAt(Math.floor(Math.random()*chars.length));
  }
  return result;
}

export function randomDOB(){
  const start = new Date('1985-01-01').getTime();
  const upto = new Date('2004-01-01').getTime();
  let randomTime = start + (Math.floor(Math.random()*(upto-start)));
  let randomDate = new Date(randomTime);
  let day = randomDate.getDate();
  let month = randomDate.getMonth();
  let year = randomDate.getFullYear();
  return `${month.toString().padStart(2,'0')}/${day.toString().padStart(2,'0')}/${year.toString()}`
}

export function pathGeneratorForScreenshot(feature: string, tcName: string){
  try {
    fs.mkdirSync(`../test-logs/${tcName}/Screenshots`, {recursive: true})
  }
  catch{
    console.log(`Error while creating directry for Screenshot`)
  }
  return path.resolve(__dirname, (`../test-logs/${tcName}/Screenshots/`+`${feature}`+`.png`))
}