const result = document.getElementById("result");
const input = document.getElementById("password");

input.addEventListener("input", function() {
    const pw = input.value || "";
    let strength = "Zaif";

    const hasLower = /[a-z]/.test(pw);
    const hasUpper = /[A-Z]/.test(pw);
    const hasNumber = /[0-9]/.test(pw);
    const hasSymbol = /[^A-Za-z0-9]/.test(pw);
    const isLong = pw.length >= 8;

    const varietyCount = [hasLower, hasUpper, hasNumber, hasSymbol].filter(Boolean).length;

    if (isLong || varietyCount >= 8) {
        strength = "Kuchli";
    } else if ((hasLower || hasUpper) && pw.length >= 6) {
        strength = "O'rtacha";
    } else {
        strength = "Zaif";
    }

    result.textContent = "Parol kuchi: " + strength;
});
