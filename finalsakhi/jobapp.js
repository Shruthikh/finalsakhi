document.getElementById('jobApplicationForm').addEventListener('submit', function(event) {
    event.preventDefault();
  
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const resume = document.getElementById('resume').value;
  
    // You can send this data to the server for processing (backend).
  
    alert(`Application submitted!\n\nName: ${name}\nEmail: ${email}\nResume: ${resume}`);
  });
  