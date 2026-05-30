document.addEventListener("DOMContentLoaded", function () {

    let mood = document.querySelector(".mood");
    let btn = document.querySelector("#start-btn");

    btn.addEventListener("click", (e) => {

        let prevvisible = document.querySelector(".visible");
        let prevstart = document.querySelector(".pre");

        if (!prevstart.classList.contains('hidden'))
            prevstart.classList.add('hidden');

        if (prevvisible)
            prevvisible.classList.remove('visible');
        
        const randomNumber = Math.floor(Math.random() * 5) + 1;
        let visible = mood.children[randomNumber-1];
        visible.classList.add('visible');
    });
});
