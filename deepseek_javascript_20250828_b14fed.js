document.addEventListener('DOMContentLoaded', function() {
    const bookingForm = document.getElementById('bookingForm');
    const bookingsContainer = document.getElementById('bookings');
    
    // تحميل الحجوزات عند بدء التشغيل
    loadBookings();
    
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const phone = document.getElementById('phone').value;
        const date = document.getElementById('date').value;
        const time = document.getElementById('time').value;
        const hours = document.getElementById('hours').value;
        const consoleType = document.getElementById('console').value;
        
        const booking = {
            name,
            phone,
            date,
            time,
            hours,
            console: consoleType,
            id: Date.now() // إنشاء معرف فريد
        };
        
        saveBooking(booking);
        bookingForm.reset();
        alert('تم الحجز بنجاح!');
    });
    
    function saveBooking(booking) {
        let bookings = JSON.parse(localStorage.getItem('bookings')) || [];
        bookings.push(booking);
        localStorage.setItem('bookings', JSON.stringify(bookings));
        loadBookings();
    }
    
    function loadBookings() {
        let bookings = JSON.parse(localStorage.getItem('bookings')) || [];
        bookingsContainer.innerHTML = '';
        
        if (bookings.length === 0) {
            bookingsContainer.innerHTML = '<p>لا توجد حجوزات حالياً.</p>';
            return;
        }
        
        bookings.forEach(booking => {
            const bookingElement = document.createElement('div');
            bookingElement.classList.add('booking-item');
            bookingElement.innerHTML = `
                <strong>${booking.name}</strong> - ${booking.phone}
                <br>${booking.date} الساعة ${booking.time}
                <br>${booking.hours} ساعة على ${getConsoleName(booking.console)}
                <button onclick="deleteBooking(${booking.id})">حذف</button>
            `;
            bookingsContainer.appendChild(bookingElement);
        });
    }
    
    function getConsoleName(consoleType) {
        const consoles = {
            'ps5': 'PlayStation 5',
            'ps4': 'PlayStation 4',
            'ps3': 'PlayStation 3'
        };
        return consoles[consoleType] || consoleType;
    }
    
    // دالة الحذف (يجب أن تكون عامة للوصول من الأون كليك)
    window.deleteBooking = function(id) {
        let bookings = JSON.parse(localStorage.getItem('bookings')) || [];
        bookings = bookings.filter(booking => booking.id !== id);
        localStorage.setItem('bookings', JSON.stringify(bookings));
        loadBookings();
    };
});