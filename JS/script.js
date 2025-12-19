function generateResume() {
    document.getElementById("rName").innerText =
        document.getElementById("name").value || "Your Name";

    document.getElementById("rContact").innerText =
        `${document.getElementById("email").value || "Email"} | 
         ${document.getElementById("phone").value || "Phone"} | 
         ${document.getElementById("location").value || "Location"}`;

    document.getElementById("rSummary").innerText =
        document.getElementById("summary").value || "Professional summary";

    document.getElementById("rSkills").innerText =
        document.getElementById("skills").value || "Your skills";

    document.getElementById("rEducation").innerText =
        document.getElementById("education").value || "Education details";

    document.getElementById("rExperience").innerText =
        document.getElementById("experience").value || "Experience details";
}
const photoInput = document.getElementById("photo");
const profilePic = document.getElementById("profilePic");

photoInput.addEventListener("change", function () {
    const file = this.files[0];

    if (file) {
        const reader = new FileReader();
        reader.onload = function (e) {
            profilePic.src = e.target.result;
            profilePic.style.display = "block";
        };
        reader.readAsDataURL(file);
    }
});

function downloadPDF() {
    window.print();
}