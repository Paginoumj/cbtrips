
document.addEventListener('DOMContentLoaded', function () {

    const track = document.getElementById('fleetTrack');
    const prevButton = document.getElementById('fleetPrev');
    const nextButton = document.getElementById('fleetNext');
    const indicators = document.querySelectorAll('.fleet-dot');

    if (!track || !prevButton || !nextButton) return;

    const cards = track.querySelectorAll('.fleet-card');

    let currentIndex = 0;

    function getVisibleCards() {

        if (window.innerWidth <= 575) return 1;

        if (window.innerWidth <= 991) return 2;

        return 3;

    }

    function updateCarousel() {

        const visibleCards = getVisibleCards();

        const maxIndex = Math.max(
            0,
            cards.length - visibleCards
        );

        currentIndex = Math.min(currentIndex, maxIndex);

        const cardWidth = cards[0].getBoundingClientRect().width;

        const gap = parseFloat(
            getComputedStyle(track).gap
        ) || 0;

        const offset = currentIndex * (cardWidth + gap);

        track.style.transform = `translateX(-${offset}px)`;

        // Update arrows

        prevButton.disabled = currentIndex === 0;

        nextButton.disabled = currentIndex >= maxIndex;

        prevButton.style.opacity =
            prevButton.disabled ? '0.5' : '1';

        nextButton.style.opacity =
            nextButton.disabled ? '0.5' : '1';

        // Update indicators

        indicators.forEach((dot, index) => {

            dot.classList.toggle(
                'active',
                index === currentIndex
            );

        });

    }

    // Next button

    nextButton.addEventListener('click', function () {

        const maxIndex = cards.length - getVisibleCards();

        if (currentIndex < maxIndex) {

            currentIndex++;

            updateCarousel();

        }

    });

    // Previous button

    prevButton.addEventListener('click', function () {

        if (currentIndex > 0) {

            currentIndex--;

            updateCarousel();

        }

    });

    // Indicator navigation

    indicators.forEach((dot, index) => {

        dot.addEventListener('click', function () {

            const maxIndex = cards.length - getVisibleCards();

            if (index <= maxIndex) {

                currentIndex = index;

                updateCarousel();

            }

        });

    });

    // Responsive adjustment

    window.addEventListener('resize', updateCarousel);

    updateCarousel();

});