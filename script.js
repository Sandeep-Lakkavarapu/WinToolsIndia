document.addEventListener("DOMContentLoaded", function () {

    // COUNTER ANIMATION
    const counters = document.querySelectorAll('.counter');

    const counterObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {

                const counter = entry.target;
                const target = +counter.getAttribute('data-target');
                let count = 0;

                function updateCount() {
                    const increment = target / 100;

                    if (count < target) {
                        count += increment;
                        counter.innerText = Math.floor(count);
                        setTimeout(updateCount, 20);
                    } else {
                        counter.innerText = target;
                    }
                }

                updateCount();
                counterObserver.unobserve(counter);
            }
        });
    }, { threshold: 0.6 });

    counters.forEach(counter => {
        counterObserver.observe(counter);
    });

    // FADE-IN ANIMATION
    const sections = document.querySelectorAll('.hidden');

    const fadeObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    }, { threshold: 0.2 });

    sections.forEach(section => {
        fadeObserver.observe(section);
    });

});