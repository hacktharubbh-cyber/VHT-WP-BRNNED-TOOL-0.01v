let generatedOTP = "";

function sendOTP() {
  let phone = document.getElementById("phone").value;

  if(phone === "") {
    document.getElementById("msg").innerText = "Enter phone number!";
    return;
  }

  generatedOTP = Math.floor(1000 + Math.random() * 9000);

  alert("Your OTP is: " + generatedOTP); // demo only

  document.getElementById("otpBox").style.display = "block";
  document.getElementById("msg").innerText = "OTP sent!";
}

function verifyOTP() {
  let otp = document.getElementById("otp").value;

  if(otp == generatedOTP) {
    document.getElementById("msg").innerText = "Login Successful!";
  } else {
    document.getElementById("msg").innerText = "Invalid OTP!";
  }
}