/*Global variable that each function updates, if true after form submitted
it means all inputs were entered correctly and rservation is saved*/
let allFields = true;

window.addEventListener("DOMContentLoaded", function () {
  let form = document.querySelector("#custInfo");
  form.addEventListener("submit", handleSubmit);

  // Function to grab values submitted in form for validating in other functions
  function handleSubmit(evt) {
    evt.preventDefault();

    allFields = true;

    let name = document.querySelector("#custName").value;
    let phoneNum = document.querySelector("#phoneNum").value;
    let revDate = document.querySelector("#reserveDate").value;
    let revTime = document.querySelector("#reserveTime").value;

    validateName(name);
    validatePhone(phoneNum);
    validateDate(revDate);
    if (allFields) {
      reservationMade();
      form.reset();
    }
  }

  // Function to validate that name field is not empty
  function validateName(name) {
    if (name === "") {
      showAlert("Name field cannot be empty", "error");
      allFields = false;
    }
  }

  // Function to validate phone number is valid(checks multiple formats/ignores whitespace)
  function validatePhone(phoneNum) {
    if (phoneNum.match(/(\(?\d{3}\)?[\s \-]*)?\d{3}[\s \-]*\d{4}/)) {
    } else {
      showAlert("Not a valid phone number", "error");
      allFields = false;
    }
  }

  // Function to check if reservation date is in valid format and not in the past
  function validateDate(revDate) {
    if (revDate.match(/([12]\d{3}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01]))/)) {
      let inputDate = new Date(revDate);
      let today = new Date();

      today.setHours(0, 0, 0, 0);

      if (inputDate >= today) {
      } else {
        showAlert("Reservation date cannot be in the past", "error");
        allFields = false;
      }
    } else {
      showAlert("Not a valid date", "error");
      allFields = false;
    }
  }

  // Function to let user know reservation is saved for 15 mins
  function reservationMade(allFields) {
    showAlert(
      "Reservation saved for 15 minutes, please checkout within that time",
      "success"
    );
  }

  /*Function to show an error message if any input is invalid, will also display
  a success message when all inputs are entered corrrectly*/
  function showAlert(m, c) {
    let p = document.createElement("p");
    p.innerText = m;
    p.className = c;
    p.id = "box";
    document.querySelector("#notify").appendChild(p);

    setTimeout(function () {
      document.querySelector("#box").remove();
    }, 6000);
  }
});
