let generate = document.getElementById("generateBtn")
let downloadPdfButton = document.getElementById("print-btn")

// Get references


// Function to fill the resume preview
function generateCV() {
  // Get input values
  const name = document.getElementById("name").value;
  const job = document.getElementById("job").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  const address = document.getElementById("address").value;
  const linkedin = document.getElementById("linkedin").value;

  // Update preview fields
  document.getElementById("res_name").innerText = name || "Your Name";
  document.getElementById("res_job").innerText = job || "Your Title";
  document.getElementById("res_email").innerText = email || "example@email.com";
  document.getElementById("res_phone").innerText = phone || "+000 000 0000";
  document.getElementById("res_address").innerText = address || "Your Address";
  document.getElementById("res_linkedin").innerText = linkedin || "linkedin.com/in/yourprofile";
}

// Listen for "Save" click
generate.addEventListener("click", generateCV);

// Print button (opens browser print)
function printbtn() {
  
  window.print();
}




