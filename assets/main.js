window.addEventListener("load", () => {

    let controls = document.querySelectorAll(".form__control");

    controls.forEach(formControl => {
        let label = formControl.firstElementChild;
        let input = formControl.lastElementChild;

        input.addEventListener("focus", () => {
            label.classList.remove("blur");
            label.classList.add("focus");
        });

        input.addEventListener("blur", () => {
            if(input.value.trim() === ""){
                label.classList.remove("focus");
                label.classList.add("blur");
            }
        });
    });

    // ✅ MOVER AQUÍ
    const form = document.getElementById("formLogin");

    if(form){
        form.addEventListener("submit", function(e){
            e.preventDefault();

            const username = document.getElementById("username").value;
            const password = document.getElementById("password").value;

            console.log("Usuario:", username);
            console.log("Contraseña:", password);

            const user = { username, password };

            localStorage.setItem("user", JSON.stringify(user));

            const savedUser = JSON.parse(localStorage.getItem("user"));

            if(username === savedUser.username && password === savedUser.password){
                alert("Login correcto");
            } else {
                alert("Error");
            }

            fetch("/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    username: username,
                    password: password
                })
            });
        });
    }

});