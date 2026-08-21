
document.querySelectorAll('.nav-menu li > a').forEach(link => {

    link.addEventListener('click', function(e) {

        if (window.innerWidth <= 992) {

            const submenu = this.nextElementSibling;

            if (submenu && submenu.classList.contains('sub-menu')) {
                e.preventDefault();
                this.parentElement.classList.toggle('active');
            }
        }

    });

});
