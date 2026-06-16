const formProduct = document.getElementById("product__form");
const userEmail = document.getElementById("user-email");
const modal = document.querySelector("custom-modal");

formProduct.addEventListener("submit", function (e) {
  e.preventDefault();

  const hasContent = userEmail.value.trim().length > 0;
  const isValidSyntax = userEmail.checkValidity();

  if (hasContent && isValidSyntax) {
    modal.setAttribute("email", userEmail.value);
    modal.show();
  } else if (!hasContent) {
    console.log("Email field is empty");
  } else {
    console.log("Email format is invalid");
  }
});
