const form = document.querySelector("form");

form.addEventListener("submit", function (event) {
    event.preventDefault();
    check();
});


function showAlert(message, type = "danger") {
    const alertBox = document.getElementById("alertBox");

    alertBox.innerHTML = `
        <div class="alert alert-${type} alert-dismissible fade show mb-2" role="alert">
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `;

    if (type === "success") {
        setTimeout(() => {
            const alert = alertBox.querySelector(".alert");
            if (alert) {
                bootstrap.Alert.getOrCreateInstance(alert).close();
            }
        }, 4000);
    }
}


function check() {
    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const subject = document.getElementById("subject");
    const message = document.getElementById("message");

    if (name.value.trim() === "") {
        showAlert("الرجاء إدخال الاسم", "danger");
        return;
    }

    if (email.value.trim() === "") {
        showAlert("الرجاء إدخال البريد الإلكتروني", "danger");
        return;
    }

    if (!email.checkValidity()) {
        showAlert("البريد الإلكتروني غير صحيح", "warning");
        return;
    }

    if (subject.value.trim() === "") {
        showAlert("الرجاء إدخال الموضوع", "danger");
        return;
    }

    if (message.value.trim() === "") {
        showAlert("الرجاء إدخال الرسالة", "danger");
        return;
    }

    showAlert("تم إرسال النموذج بنجاح", "success");
    form.reset();
}