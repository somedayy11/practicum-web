document.addEventListener('DOMContentLoaded', () => {

    // ===== Выбор периода в верхней панели =====
    const periodLabel = document.getElementById('periodLabel');
    const workspacePeriod = document.getElementById('workspacePeriod');
    const periodMenu = document.getElementById('periodMenu');

    if (periodMenu) {
        periodMenu.addEventListener('click', (e) => {
            const item = e.target.closest('a.dropdown-item');
            if (!item) return;
            e.preventDefault();

            periodMenu.querySelectorAll('.dropdown-item').forEach(el => el.classList.remove('active'));
            item.classList.add('active');

            const period = item.dataset.period;
            if (period) {
                periodLabel.textContent = period;
                workspacePeriod.textContent = period.replace(/апр/g, 'апреля');
            }
        });
    }

    // ===== Выбор периода в рабочей области =====
    const workspacePeriodBtn = document.getElementById('workspacePeriodBtn');
    const workspacePeriodMenu = document.getElementById('workspacePeriodMenu');

    if (workspacePeriodMenu) {
        workspacePeriodMenu.addEventListener('click', (e) => {
            const item = e.target.closest('a.dropdown-item');
            if (!item) return;
            e.preventDefault();

            workspacePeriodMenu.querySelectorAll('.dropdown-item').forEach(el => el.classList.remove('active'));
            item.classList.add('active');

            const shortPeriod = item.dataset.periodBtn;
            if (shortPeriod) {
                workspacePeriodBtn.textContent = shortPeriod;
            }
        });
    }

    // ===== Выбор платформы =====
    const platformLabel = document.getElementById('platformLabel');
    const platformMenu = document.getElementById('platformMenu');

    if (platformMenu) {
        platformMenu.addEventListener('click', (e) => {
            const item = e.target.closest('a.dropdown-item');
            if (!item) return;
            e.preventDefault();

            platformMenu.querySelectorAll('.dropdown-item').forEach(el => el.classList.remove('active'));
            item.classList.add('active');

            const platform = item.dataset.platform;
            if (platform) {
                platformLabel.textContent = platform;
            }
        });
    }
});