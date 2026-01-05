const loginLocators = {
  consultantInput: "//lightning-input[contains(@class,'automation-CMT_Login-username')]//input",
  passwordInput: "//lightning-input[contains(@class,'automation-CMT_Login-password')]//input",
  loginButton: "//div[contains(@class,'automation-CMT_Login-login-button')]",

  myAccountPage:{

    profileIcon : "//span[contains(@class,'automation-CMT_Header-Desktop-UserImage')]",
    myaccountOption: "//a[@data-value='mk-account']",
    uploadPhotoLink : "//a[contains(@class,'linkToUploadForceCropPhoto')]",
    uploadFileButton : "//button[contains(@class,'uploadImageButton')]",
    saveFileButton : "(//span[contains(@class,' label bBody')])[2]"

  }
};

module.exports = loginLocators;
