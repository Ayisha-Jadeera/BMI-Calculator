
  let selectedSex = "";
  let weightUnit = "kg"; 
  let heightUnit = "cm"; 


  document.getElementById("maleBtn").addEventListener("click", function() {
    selectedSex = "Male";
    this.classList.add("active");
    document.getElementById("femaleBtn").classList.remove("active");
  });

  document.getElementById("femaleBtn").addEventListener("click", function() {
    selectedSex = "Female";
    this.classList.add("active");
    document.getElementById("maleBtn").classList.remove("active");
  });


  document.getElementById("kgBtn").addEventListener("click", function() {
    weightUnit = "kg";
    this.classList.add("active");
    document.getElementById("lbBtn").classList.remove("active");
  });

  document.getElementById("lbBtn").addEventListener("click", function() {
    weightUnit = "lbs";
    this.classList.add("active");
    document.getElementById("kgBtn").classList.remove("active");
  });


  document.getElementById("cmBtn").addEventListener("click", function() {
    heightUnit = "cm";
    this.classList.add("active");
    document.getElementById("ftBtn").classList.remove("active");
    document.getElementById("cmInput").classList.remove("hidden");
    document.getElementById("ftInput").classList.add("hidden");
  });

  document.getElementById("ftBtn").addEventListener("click", function() {
    heightUnit = "ft";
    this.classList.add("active");
    document.getElementById("cmBtn").classList.remove("active");
    document.getElementById("ftInput").classList.remove("hidden");
    document.getElementById("cmInput").classList.add("hidden");
  });


  function calculateBMI() {
    let age = document.getElementById("age").value;
    let weight = document.getElementById("weight").value;

    let heightInMeters = 0;

  
    if (heightUnit === "cm") {
      let cm = document.getElementById("heightCm").value;
      if (!cm) {
        document.getElementById("result").innerHTML = "⚠ Please enter height in cm!";
        return;
      }
      heightInMeters = cm / 100;
    } else {
      let feet = document.getElementById("feet").value;
      let inches = document.getElementById("inches").value;
      if (!feet) {
        document.getElementById("result").innerHTML = "⚠ Please enter height in ft/in!";
        return;
      }
      let heightInInches = (parseInt(feet) * 12) + parseInt(inches || 0);
      heightInMeters = heightInInches * 0.0254;
    }


    if (!selectedSex || !age || !weight) {
      document.getElementById("result").innerHTML = "⚠ Please fill all fields!";
      return;
    }

    
    let weightInKg = weightUnit === "lbs" ? weight * 0.453592 : weight;

  
    let bmi = (weightInKg / (heightInMeters * heightInMeters)).toFixed(2);

    
    let category = "";
    let cssClass = "";
    if (bmi < 18.5) { category = "Underweight"; cssClass = "underweight"; }
    else if (bmi >= 18.5 && bmi < 24.9) { category = "Normal weight"; cssClass = "normal"; }
    else if (bmi >= 25 && bmi < 29.9) { category = "Overweight"; cssClass = "overweight"; }
    else { category = "Obese"; cssClass = "obese"; }

   
    let resultDiv = document.getElementById("result");
    resultDiv.className = "result " + cssClass;
    resultDiv.innerHTML = `Your BMI is <b>${bmi}</b> (${category})`;


    let indicator = document.getElementById("indicator");
    let indicatorLabel = document.getElementById("indicatorLabel");

    let maxBMI = 40; 
    let position = (bmi / maxBMI) * 100;
    if (position > 100) position = 100;

    indicator.style.left = `calc(${position}% - 1px)`;
    indicator.style.height = "20px";

    indicatorLabel.style.left = `calc(${position}% - 10px)`;
    indicatorLabel.innerHTML = `BMI ${bmi}`;

  
    let minWeightKg = 18.5 * (heightInMeters * heightInMeters);
    let maxWeightKg = 24.9 * (heightInMeters * heightInMeters);

    let minWeightLbs = (minWeightKg / 0.453592).toFixed(1);
    let maxWeightLbs = (maxWeightKg / 0.453592).toFixed(1);

    let currentWeightLbs = weightUnit === "lbs" ? parseFloat(weight) : weight / 0.453592;
    let suggestionMsg = "";
    let suggestionClass = "";

    if (currentWeightLbs < minWeightLbs) {
      let gain = (minWeightLbs - currentWeightLbs).toFixed(1);
      suggestionMsg = `👉 You should gain about <b>${gain} lbs (${(gain*0.453592).toFixed(1)} kg)</b> to reach a healthy weight.`;
      suggestionClass = "suggestion-gain";
    } else if (currentWeightLbs > maxWeightLbs) {
      let lose = (currentWeightLbs - maxWeightLbs).toFixed(1);
      suggestionMsg = `👉 You should lose about <b>${lose} lbs (${(lose*0.453592).toFixed(1)} kg)</b> to reach a healthy weight.`;
      suggestionClass = "suggestion-lose";
    } else {
      suggestionMsg = `✅ Your weight is already in the healthy range. Keep it up!`;
      suggestionClass = "suggestion-healthy";
    }

    
    let suggestionDiv = document.getElementById("suggestion");
    suggestionDiv.className = "suggestion " + suggestionClass;
    suggestionDiv.innerHTML =
      `Healthy weight range for your height:<br>
       <b>${minWeightKg.toFixed(1)} - ${maxWeightKg.toFixed(1)} kg</b> 
       (<b>${minWeightLbs} - ${maxWeightLbs} lbs</b>)<br>
       ${suggestionMsg}`;
  }

