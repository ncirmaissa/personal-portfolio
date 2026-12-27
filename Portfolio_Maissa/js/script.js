
document.addEventListener("DOMContentLoaded", function () {

    // ==============================
    // QUIZ
    // ==============================

    const quizForm = document.getElementById("quiz-form");
    const quizResult = document.getElementById("quiz-result");
    const resetQuiz = document.getElementById("reset-quiz");

    if (quizForm && quizResult) {

        const correctAnswers = {
            q1: "a",
            q2: "b",
            q3: "c",
            q4: "a",
            q5: "b",
            q6: "c",
            q7: "a",
            q8: "b",
            q9: "c",
            q10: "a"
        };

        const explanations = {
            q1: "HTML signifie HyperText Markup Language.",
            q2: "CSS permet de définir la présentation visuelle d'une page web.",
            q3: "La balise <a> permet de créer un lien hypertexte.",
            q4: "JavaScript permet d'ajouter des interactions à une page web.",
            q5: "SQL signifie Structured Query Language.",
            q6: "SELECT permet de récupérer des données dans une base de données.",
            q7: "let permet de déclarer une variable en JavaScript.",
            q8: "Django est un framework web basé sur Python.",
            q9: "Git est un système de gestion de versions.",
            q10: "API signifie Application Programming Interface."
        };

        quizForm.addEventListener("submit", function (event) {

            event.preventDefault();

            let score = 0;
            let correction = "";

            for (let i = 1; i <= 10; i++) {

                const questionName = "q" + i;

                const selectedAnswer = quizForm.querySelector(
                    'input[name="' + questionName + '"]:checked'
                );

                const correctAnswer = correctAnswers[questionName];

                if (selectedAnswer && selectedAnswer.value === correctAnswer) {

                    score++;

                    correction += `
                        <div class="quiz-correction correct">
                            <strong>Question ${i} : Correcte</strong>
                            <p>${explanations[questionName]}</p>
                        </div>
                    `;

                } else {

                    correction += `
                        <div class="quiz-correction incorrect">
                            <strong>Question ${i} : Incorrecte ou sans réponse</strong>
                            <p>${explanations[questionName]}</p>
                        </div>
                    `;
                }
            }

            let resultMessage;

            if (score >= 8) {
                resultMessage = "Excellent travail !";
            } else if (score >= 5) {
                resultMessage = "Bon effort ! Continuez à progresser.";
            } else {
                resultMessage = "Continuez à apprendre et réessayez.";
            }

            quizResult.innerHTML = `
                <h2>Votre résultat</h2>
                <p class="quiz-score">${score} / 10</p>
                <p>${resultMessage}</p>
                <h3>Correction détaillée</h3>
                ${correction}
            `;

            quizResult.hidden = false;

            quizResult.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

        quizForm.addEventListener("reset", function () {

            quizResult.hidden = true;
            quizResult.innerHTML = "";

        });

    }


    // ==============================
    // CONTACT FORM - FORMSPREE
    // ==============================

    const contactForm = document.getElementById("contact-form");

    if (contactForm) {

        const contactFeedback = document.getElementById("contact-feedback");
        const contactSubmit = document.getElementById("contact-submit");

        if (contactFeedback && contactSubmit) {

            contactForm.addEventListener("submit", async function (event) {

                event.preventDefault();

                contactFeedback.textContent = "";
                contactFeedback.className = "contact-feedback";

                const originalButtonContent = contactSubmit.innerHTML;

                contactSubmit.disabled = true;

                contactSubmit.innerHTML = `
                    <i class="fa-solid fa-spinner fa-spin"></i>
                    Envoi en cours...
                `;

                try {

                    const response = await fetch(contactForm.action, {
                        method: "POST",
                        body: new FormData(contactForm),
                        headers: {
                            "Accept": "application/json"
                        }
                    });

                    if (response.ok) {

                        contactFeedback.textContent =
                            "Votre message a été envoyé avec succès. Merci pour votre contact !";

                        contactFeedback.classList.add("success");

                        contactForm.reset();

                    } else {

                        const data = await response.json();

                        const errorMessage = data.errors
                            ? data.errors.map(error => error.message).join(" ")
                            : "Une erreur est survenue. Veuillez réessayer.";

                        contactFeedback.textContent = errorMessage;
                        contactFeedback.classList.add("error");

                    }

                } catch (error) {

                    contactFeedback.textContent =
                        "Impossible d'envoyer le message. Vérifiez votre connexion et réessayez.";

                    contactFeedback.classList.add("error");

                } finally {

                    contactSubmit.disabled = false;
                    contactSubmit.innerHTML = originalButtonContent;

                }

            });

        }

    }

});
