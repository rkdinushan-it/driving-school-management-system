async function handleRegistration() {
    console.log("Registration process started...");

    // HTML data
    const name = document.getElementById("name").value.trim();
    const age = document.getElementById("age").value.trim();
    const nic = document.getElementById("nic").value.trim();
    const address = document.getElementById("address").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    // ✅ Validation
    if (!name || !age || !nic || !address || !phone || !email || !password) {
        alert("Please fill all fields!");
        return;
    }

    const clientData = {
        name: name,
        age: parseInt(age),
        nic: nic,
        address: address,
        phone: phone,
        email: email,
        password: password
    };

    const btn = document.getElementById("registerBtn");
    if (btn) btn.disabled = true;

    try {
        // ✅ URL  /client/register
        const response = await fetch("http://localhost:8080/client/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(clientData)
        });

        if (response.ok) {
            console.log("Success!");
            document.getElementById("registrationFormSection").style.display = "none";
            document.getElementById("successMessage").style.display = "block";
        } else {
            const errorText = await response.text();
            alert("Registration failed: " + errorText);
        }
    } catch (error) {
        console.error("Error:", error);
        alert("Server error! Please check if your Spring Boot app is running.");
    } finally {
        if (btn) btn.disabled = false;
    }
}