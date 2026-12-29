
document.getElementById("enquiryForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("studentName").value;
    const studentClass = document.getElementById("studentClass").value;
    const parentPhone = document.getElementById("parentPhone").value;

    const whatsappNumber = "919524212376";

    const message =
        "Hello Spark Study Spot! 💜\n\n" +
        "I would like to enquire about tuition admission.\n\n" +
        "Student Name: " + name + "\n" +
        "Class: " + studentClass + "\n" +
        "Parent Phone: " + parentPhone + "\n\n" +
        "Please share the admission details.";

    const whatsappURL =
        "https://wa.me/" + whatsappNumber +
        "?text=" + encodeURIComponent(message);

    window.open(whatsappURL, "_blank");

});
