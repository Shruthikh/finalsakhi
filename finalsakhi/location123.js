function convertCoordinates() {
    const latitude = document.getElementById('latitude').value;
    const longitude = document.getElementById('longitude').value;
  
    if (!latitude || !longitude) {
      alert('Please enter both latitude and longitude.');
      return;
    }
  
    // Use the Google Maps Geocoding API to convert coordinates to a place
    const apiKey = 'YOUR_GOOGLE_MAPS_API_KEY'; // Replace with your own API key
    const apiUrl = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${apiKey}`;
  
    fetch(apiUrl)
      .then(response => response.json())
      .then(data => {
        if (data.status === 'OK') {
          const place = data.results[0].formatted_address;
          document.getElementById('result').innerText = `Location: ${place}`;
        } else {
          alert('Unable to retrieve location information. Please check your coordinates.');
        }
      })
      .catch(error => {
        console.error('Error:', error);
        alert('An error occurred while fetching location information.');
      });
  }
  