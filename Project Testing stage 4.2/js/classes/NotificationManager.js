class NotificationManager {
    constructor() {
        this.notifications = this.getInitialNotifications();
    }

    getInitialNotifications() {
        const saved = localStorage.getItem('notifications');
        if (saved) {
            return JSON.parse(saved);
        }
        return [
            { id: 1, title: "New Match!", content: "You've been matched with David Miller. Start chatting now!", icon: "🤝", time: "5 min ago", isRead: false },
            { id: 2, title: "Event Reminder", content: "Your Community Garden Workshop starts tomorrow!", icon: "📅", time: "3 hours ago", isRead: false },
            { id: 3, title: "New Story", content: "Check out Margaret Chen's new story: 'The Day I Learned Patience'", icon: "📖", time: "1 day ago", isRead: true },
            { id: 4, title: "Chat Reply", content: "Sophie Johnson replied to your message.", icon: "💬", time: "2 days ago", isRead: true },
        ];
    }

    updateBadge() {
        const badge = document.getElementById('notificationBadge');
        if (!badge) return;
        
        const unreadCount = this.notifications.filter(n => !n.isRead).length;

        if (unreadCount > 0) {
            badge.textContent = unreadCount;
            badge.style.display = 'flex';
        } else {
            badge.style.display = 'none';
        }
    }

    clear() {
        this.notifications.length = 0;
        localStorage.setItem('notifications', JSON.stringify(this.notifications));
        this.updateBadge();
        this.render('dropdown-notification-list', this.notifications);
    }

    toggleDropdown() {
        const dropdown = document.getElementById('notification-dropdown');
        if (!dropdown) return;
        
        const isShowing = dropdown.classList.contains('show');
        
        const profileDropdown = document.getElementById('profile-dropdown');
        if (profileDropdown) {
            profileDropdown.classList.remove('show');
        }

        if (!isShowing) {
            dropdown.classList.add('show');
        } else {
            dropdown.classList.remove('show');
        }
    }

    closeDropdown() {
        const dropdown = document.getElementById('notification-dropdown');
        if (dropdown) {
            dropdown.classList.remove('show');
        }
    }

    render(containerId, notifications) {
        const container = document.getElementById(containerId);
        if (!container) return;
        container.innerHTML = '';

        const itemsToShow = (containerId === 'dropdown-notification-list') ? notifications.slice(0, 3) : notifications;
        if (itemsToShow.length === 0) {
            container.innerHTML = `<div style="text-align: center; padding: 1rem; color: var(--youth-text-dim);">No notifications</div>`;
            return;
        }

        itemsToShow.forEach(notification => {
            const item = document.createElement('div');
            item.className = 'notification-item';
            if (notification.isRead) {
                item.style.opacity = '0.7';
            }
            item.innerHTML = `
                <div class="notification-icon">${notification.icon}</div>
                <div class="notification-content">
                    <h4>${notification.title}</h4>
                    <p>${notification.content}</p>
                    <div class="notification-time">${notification.time}</div>
                </div>
            `;
            container.appendChild(item);
        });
    }
}

// Expose globally for non-module script tags
window.NotificationManager = NotificationManager;
