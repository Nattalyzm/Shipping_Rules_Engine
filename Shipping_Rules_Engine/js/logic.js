function calculateShipping() {
    try {
        let input = document.getElementById("weight").value.trim();

        if (input === "") {
            throw "Please enter weight";
        }

        let weight = Number(input);

        if (isNaN(weight)) {
            throw "Invalid number";
        }

        if (weight < 0) {
            throw "Weight cannot be negative";
        }

        let isInternational = document.getElementById("isInternational").value === "true";
        let isUrgent = document.getElementById("isUrgent").value === "true";

        let shippingType = "Standard";
        let extraCost = false;

       
        if (weight > 10) {
            extraCost = true;
        }

       
        if (isInternational) {
            shippingType = "International";
        }

    
        if (isUrgent) {
            shippingType += " Priority";
        }

        let result = document.getElementById("result");
        result.textContent = `Type: ${shippingType} | Extra Cost: ${extraCost}`;
        result.style.color = "black";

    } catch (error) {
        let result = document.getElementById("result");
        result.textContent = error;
        result.style.color = "red";
    }
}