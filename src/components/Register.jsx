
import { useState } from "react";
import { sanitizeInput } from "../utils/sanitizeInput";
import { isAlphabetOnly } from "../utils/isAlphabetOnly";
import { charLength } from "../utils/charLength";
import { regEmailTest } from "../utils/regEmailTest";

function Register() {
  const [errorOverallState, setErrorOverallState] = useState("");
  const [errornameFieldState, setErrornameFieldState] = useState("");
  const [errorEmailState, setErrorEmailState] = useState("");
  const [errorPassState, setErrorPassState] = useState("");

  const [InputData, setInputData] = useState({
    nameField: "",
    emailField: "",
    passField: "",
    rePassField: ""
  });

  const onChangeInputData = (event) => {
    setInputData({
      ...InputData,
      [event.target.name]: event.target.value
    });
  };

  // Send registration data to backend
  const savingData = async (regEmail, regName, password) => {
    const myEndpoint = "http://localhost:5000/user/register-user/";

    try {
      const response = await fetch(myEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          regName: regName,
          regEmail: regEmail,
          password: password
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const resJSON_Data = await response.json();

      if (resJSON_Data.resStatus === "true") {
        alert("Register successfully, now page will be moved to Dashboard Page");

        // Save JWT token in browser LocalStorage
        localStorage.setItem("userToken", resJSON_Data.token);

        // Redirect to Dashboard
        window.location.replace("/dashboard/");
      } else {
        setErrorOverallState(
          resJSON_Data.message || "Registration failed"
        );
      }

    } catch (error) {
      console.error("Error fetching data:", error.message);
      setErrorOverallState("Unable to connect to the server");
    }
  };

  const handleForm = (event) => {
    event.preventDefault();

    setErrorOverallState("");
    setErrornameFieldState("");
    setErrorEmailState("");
    setErrorPassState("");

    let errorOverall = 1;

    let nameField_get = sanitizeInput(InputData.nameField);

    if (nameField_get === "") {
      setErrornameFieldState("Please enter your name");
      errorOverall = 0;
    } else if (isAlphabetOnly(nameField_get) === 0) {
      setErrornameFieldState("Only alphabets are allowed");
      errorOverall = 0;
    } else if (charLength(nameField_get, 6, 35) === 0) {
      setErrornameFieldState("Name must be 6 to 35 characters");
      errorOverall = 0;
    }

    let emailField_get = sanitizeInput(InputData.emailField);

    if (emailField_get === "") {
      setErrorEmailState("Please enter email");
      errorOverall = 0;
    } else if (regEmailTest(emailField_get) === 0) {
      setErrorEmailState("Invalid email format");
      errorOverall = 0;
    }

    let passField_get = sanitizeInput(InputData.passField);
    let rePassField_get = sanitizeInput(InputData.rePassField);

    if (passField_get === "") {
      setErrorPassState("Please enter password");
      errorOverall = 0;
    } else if (charLength(passField_get, 6, 35) === 0) {
      setErrorPassState("Password must be 6 to 35 characters");
      errorOverall = 0;
    } else if (passField_get !== rePassField_get) {
      setErrorPassState("Passwords do not match");
      errorOverall = 0;
    }

    if (errorOverall === 0) {
      setErrorOverallState("Please enter all data correctly");
      return;
    }

    console.log("Name:", nameField_get);
    console.log("Email:", emailField_get);
    console.log("Registration form is valid");

    savingData(emailField_get, nameField_get, passField_get);
  };

  return (
    <div>
      {errorOverallState && (
        <p style={{ color: "red" }}>{errorOverallState}</p>
      )}

      <h1>Register</h1>

      <form onSubmit={handleForm}>
        <label>Name</label>
        {errornameFieldState && (
          <p style={{ color: "red" }}>{errornameFieldState}</p>
        )}
        <input
          type="text"
          name="nameField"
          value={InputData.nameField}
          onChange={onChangeInputData}
          placeholder="M Abo Bakar"
        />

        <br />

        <label>Email</label>
        {errorEmailState && (
          <p style={{ color: "red" }}>{errorEmailState}</p>
        )}
        <input
          type="email"
          name="emailField"
          value={InputData.emailField}
          onChange={onChangeInputData}
          placeholder="example@gmail.com"
        />

        <br />

        <label>Password</label>
        {errorPassState && (
          <p style={{ color: "red" }}>{errorPassState}</p>
        )}
        <input
          type="password"
          name="passField"
          value={InputData.passField}
          onChange={onChangeInputData}
        />

        <br />

        <label>Repeat Password</label>
        <input
          type="password"
          name="rePassField"
          value={InputData.rePassField}
          onChange={onChangeInputData}
        />

        <br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default Register;
