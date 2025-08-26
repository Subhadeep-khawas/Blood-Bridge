document.addEventListener('DOMContentLoaded', () => {
  const forms = document.querySelectorAll('.popup-form');

  forms.forEach(form => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const formData = new FormData(form);
      const popup = form.querySelector('.form-popup'); // Get popup element once

      try {
        const response = await fetch(form.action, {
          method: form.method,
          body: formData
        });

        if (!response.ok) {
          // If response is not OK (e.g., 400, 500 status), try to get the error text.
          // Handle cases where response.text() might also fail.
          let errorText = 'An error occurred during submission.';
          try {
            errorText = await response.text();
          } catch (textError) {
            console.error('Error reading response text from server:', textError);
          }
          throw new Error(errorText || 'Network response was not ok');
        }

        // If response is OK, get the success text
        const resultText = await response.text();

        if (popup) {
          popup.textContent = resultText; // Display the success message from the server
          popup.style.backgroundColor = '#4CAF50'; // Green for success
          popup.style.display = 'block'; // Make the popup visible

          // Hide the popup after 3 seconds
          setTimeout(() => {
            popup.style.display = 'none';
          }, 3000);
        }

        form.reset(); // Clear the form fields after successful submission
      } catch (err) {
        console.error('Submission Error:', err); // Log the full error for debugging
        if (popup) {
            // Display the specific error message or a generic one
            popup.textContent = err.message || 'Error submitting form!';
            popup.style.backgroundColor = '#f44336'; // Red for error
            popup.style.display = 'block'; // Make the popup visible

            // Hide the error popup after 3 seconds and reset background color
            setTimeout(() => {
                popup.style.display = 'none';
                popup.style.backgroundColor = '#4CAF50'; // Reset to green for next use
            }, 3000);
        }
      }
    });
  });
});
