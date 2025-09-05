document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('form');
    const formContainer = document.querySelector('.form-container');

    function createAndShowAlert(message) {
        // Don't show alert if one is already visible
        if (document.querySelector('.custom-alert')) {
            return;
        }

        // Create elements
        const alertDiv = document.createElement('div');
        const alertText = document.createElement('p');
        const closeBtn = document.createElement('span');

        // Add class for easy identification
        alertDiv.className = 'custom-alert';

        // Set content
        alertText.textContent = message;
        closeBtn.innerHTML = '&times;'; // Use innerHTML to render the 'x' symbol

        // --- Apply styles directly via JavaScript ---

        // Style the main alert container
        Object.assign(alertDiv.style, {
            position: 'fixed',
            top: '30px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '90%',
            maxWidth: '500px',
            padding: '25px',
            background: 'linear-gradient(to right, #6a82fb, #9a71d5)',
            color: 'white',
            textAlign: 'center',
            borderRadius: '15px',
            boxShadow: '0 5px 15px rgba(0,0,0,0.3)',
            zIndex: '1000',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
        });

        // Style the text paragraph
        Object.assign(alertText.style, {
            margin: '0',
            fontSize: '1.3em',
            fontWeight: '500'
        });

        // Style the close button
        Object.assign(closeBtn.style, {
            position: 'absolute',
            top: '10px',
            right: '20px',
            fontSize: '2.5em',
            fontWeight: 'bold',
            color: '#ff7675',
            cursor: 'pointer',
            lineHeight: '0.5'
        });

        // Add event listener to close the alert
        closeBtn.addEventListener('click', () => {
            alertDiv.remove();
        });

        // Append elements to the alert div
        alertDiv.appendChild(alertText);
        alertDiv.appendChild(closeBtn);

        // Add the alert to the top of the body
        document.body.prepend(alertDiv);
    }

    form.addEventListener('submit', (event) => {
        event.preventDefault(); // Stop form submission to perform validation

        const inputs = form.querySelectorAll('input, textarea');
        let allFieldsFilled = true;

        inputs.forEach(input => {
            if (input.value.trim() === '') {
                allFieldsFilled = false;
            }
        });

        if (!allFieldsFilled) {
            createAndShowAlert('Please fill in all fields');
        } else {
            formContainer.style.display = 'none';
            // Hide all the past data after making the invitation

            // In case that will appear the pop-up 
            const existingAlert = document.querySelector('.custom-alert');
            if(existingAlert) 
            {
                existingAlert.remove();
            }
                        
            const eventDetails = {
                name: document.getElementById('eventName').value,
                date: document.getElementById('eventDate').value,
                startTime: document.getElementById('startTime').value,
                endTime: document.getElementById('endTime').value,
                description: document.getElementById('eventDescription').value,
                location: document.getElementById('location').value
            };
            
            // --- Format Date and Time ---
            const eventDate = new Date(`${eventDetails.date}T00:00:00`);
            const formattedDate = eventDate.toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });

            const formatTime = (time) => {
                const [hours, minutes] = time.split(':');
                const date = new Date(0, 0, 0, hours, minutes);
                return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: 'numeric', hour12: true });
            };

            document.getElementById('invite-name').textContent = eventDetails.name;
            document.getElementById('invite-date').textContent = formattedDate;
            document.getElementById('invite-time').textContent = `${formatTime(eventDetails.startTime)} - ${formatTime(eventDetails.endTime)}`;
            document.getElementById('invite-location').textContent = eventDetails.location;
            document.getElementById('invite-description').textContent = eventDetails.description;

            const invitationContainer = document.getElementById('invite-container');
            invitationContainer.classList.remove('hidden');
            console.log('Event Details:', eventDetails);
        }
    });
});