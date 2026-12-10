
/* =========================================
   OYJ BUSINESS - CONTACT FORM
   FORMSPREE + SUCCESS MODAL
========================================= */

const contactForm = document.getElementById("contact-form");
const successModal = document.getElementById("successModal");
const closeModalButton = document.getElementById("closeSuccessModal");
const formNotice = document.getElementById("form-notice");

if (contactForm && successModal && closeModalButton) {

    const submitButton = contactForm.querySelector(
        'button[type="submit"]'
    );

    const originalButtonHTML = submitButton.innerHTML;

    // OPEN MODAL
    function openSuccessModal() {
        successModal.classList.add("active");
        closeModalButton.focus();
    }

    // CLOSE MODAL
    function closeSuccessModal() {
        successModal.classList.remove("active");
    }

    // FORM SUBMISSION
    contactForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        if (!contactForm.reportValidity()) return;

        submitButton.disabled = true;
        submitButton.textContent = "Sending...";

        if (formNotice) {
            formNotice.textContent = "Please wait while we send your inquiry.";
            formNotice.style.color = "#888";
        }

        try {

            const response = await fetch(contactForm.action, {
                method: "POST",
                body: new FormData(contactForm),
                headers: {
                    Accept: "application/json"
                }
            });

            if (response.ok) {

                contactForm.reset();

                if (formNotice) {
                    formNotice.textContent = "Your inquiry has been sent successfully.";
                    formNotice.style.color = "#16a34a";
                }

                openSuccessModal();

            } else {

                if (formNotice) {
                    formNotice.textContent =
                        "Unable to send your message. Please try again.";
                    formNotice.style.color = "#dc2626";
                }

            }

        } catch (error) {

            if (formNotice) {
                formNotice.textContent =
                    "Connection error. Please check your internet and try again.";
                formNotice.style.color = "#dc2626";
            }

        } finally {

            submitButton.disabled = false;
            submitButton.innerHTML = originalButtonHTML;

        }

    });

    // CLOSE USING BUTTON
    closeModalButton.addEventListener("click", closeSuccessModal);

    // CLOSE WHEN CLICKING OUTSIDE
    successModal.addEventListener("click", function (event) {
        if (event.target === successModal) {
            closeSuccessModal();
        }
    });

    // CLOSE USING ESCAPE KEY
    document.addEventListener("keydown", function (event) {
        if (
            event.key === "Escape" &&
            successModal.classList.contains("active")
        ) {
            closeSuccessModal();
        }
    });

}
