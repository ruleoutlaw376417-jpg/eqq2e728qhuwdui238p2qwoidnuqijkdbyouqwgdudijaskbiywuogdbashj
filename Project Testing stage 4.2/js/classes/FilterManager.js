class FilterManager {
    toggleMatchFilter(button) {
        const filter = button.getAttribute('data-filter');
        const allButton = document.querySelector('#matchFilterBar button[data-filter="all"]');
        const allFilterButtons = document.querySelectorAll('#matchFilterBar .filter-btn');

        if (filter === 'all') {
            allFilterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
        } else {
            allButton.classList.remove('active');
            button.classList.toggle('active');

            const activeFilters = Array.from(allFilterButtons).filter(btn => btn.classList.contains('active'));
            if (activeFilters.length === 0) {
                allButton.classList.add('active');
            }
        }

        this.filterMatches();
    }

    filterMatches() {
        const matchGrid = document.getElementById('matchGrid');
        if (!matchGrid) return;
        
        const matches = matchGrid.querySelectorAll('.match-card');
        const activeFilters = Array.from(document.querySelectorAll('#matchFilterBar .filter-btn.active'))
            .map(btn => btn.getAttribute('data-filter'))
            .filter(filter => filter !== 'all');

        if (activeFilters.length === 0) {
            matches.forEach(match => match.style.display = 'flex');
        } else {
            matches.forEach(match => {
                const matchCategory = match.getAttribute('data-category');
                if (activeFilters.includes(matchCategory)) {
                    match.style.display = 'flex';
                } else {
                    match.style.display = 'none';
                }
            });
        }
    }

    toggleStoryFilter(button) {
        const filter = button.getAttribute('data-filter');
        const allButton = document.querySelector('#storyFilterBar button[data-filter="all"]');
        const allFilterButtons = document.querySelectorAll('#storyFilterBar .filter-btn');

        if (filter === 'all') {
            allFilterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
        } else {
            allButton.classList.remove('active');
            button.classList.toggle('active');

            const activeFilters = Array.from(allFilterButtons).filter(btn => btn.classList.contains('active'));
            if (activeFilters.length === 0) {
                allButton.classList.add('active');
            }
        }

        this.filterStories();
    }

    filterStories() {
        const storyGrid = document.getElementById('storyGrid');
        if (!storyGrid) return;
        
        const stories = storyGrid.querySelectorAll('.story-card');
        const activeFilters = Array.from(document.querySelectorAll('#storyFilterBar .filter-btn.active'))
            .map(btn => btn.getAttribute('data-filter'))
            .filter(filter => filter !== 'all');

        if (activeFilters.length === 0) {
            stories.forEach(story => story.style.display = 'block');
        } else {
            stories.forEach(story => {
                const storyCategory = story.getAttribute('data-category');
                if (activeFilters.includes(storyCategory)) {
                    story.style.display = 'block';
                } else {
                    story.style.display = 'none';
                }
            });
        }
    }

    toggleChallengeFilter(button) {
        const filter = button.getAttribute('data-filter');
        const allButton = document.querySelector('#challengeFilterBar button[data-filter="all"]');
        const allFilterButtons = document.querySelectorAll('#challengeFilterBar .filter-btn');

        if (filter === 'all') {
            allFilterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
        } else {
            allButton.classList.remove('active');
            button.classList.toggle('active');

            const activeFilters = Array.from(allFilterButtons).filter(btn => btn.classList.contains('active'));
            if (activeFilters.length === 0) {
                allButton.classList.add('active');
            }
        }

        this.filterChallenges();
    }

    filterChallenges() {
        const ongoingGrid = document.getElementById('ongoingGrid');
        const resolvedGrid = document.getElementById('resolvedGrid');
        if (!ongoingGrid || !resolvedGrid) return;
        
        const ongoingCards = ongoingGrid.querySelectorAll('.story-card');
        const resolvedCards = resolvedGrid.querySelectorAll('.story-card');
        const activeFilters = Array.from(document.querySelectorAll('#challengeFilterBar .filter-btn.active'))
            .map(btn => btn.getAttribute('data-filter'))
            .filter(filter => filter !== 'all');

        if (activeFilters.length === 0) {
            ongoingCards.forEach(card => card.style.display = 'block');
            resolvedCards.forEach(card => card.style.display = 'block');
        } else {
            ongoingCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                card.style.display = activeFilters.includes(cardCategory) ? 'block' : 'none';
            });
            resolvedCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                card.style.display = activeFilters.includes(cardCategory) ? 'block' : 'none';
            });
        }
    }

    searchChallenges() {
        const searchTerm = document.getElementById('challengeSearch').value.toLowerCase();
        const ongoingCards = document.querySelectorAll('#ongoingGrid .story-card');
        const resolvedCards = document.querySelectorAll('#resolvedGrid .story-card');

        [...ongoingCards, ...resolvedCards].forEach(card => {
            const title = card.querySelector('h3').textContent.toLowerCase();
            const preview = card.querySelector('.story-preview').textContent.toLowerCase();
            
            if (title.includes(searchTerm) || preview.includes(searchTerm)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    }
}

// Expose globally for non-module script tags
window.FilterManager = FilterManager;
