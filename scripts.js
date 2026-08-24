const form = document.getElementById('admissionForm');
const applicationsList = document.getElementById('applicationsList');
const emptyMsg = document.getElementById('emptyMsg');

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const age = document.getElementById('age').value;
  const dob = document.getElementById('dateOfBirth').value;
  const interviewTime = document.getElementById('preferredInterviewTime').value;
  const address = document.getElementById('address').value.trim();
  const genderInput = document.querySelector('input[name="gender"]:checked');
  const gender = genderInput ? genderInput.value : '';
  const course = document.getElementById('course').value;
  const skills = Array.from(document.querySelectorAll('input[name="skills"]:checked')).map(el => el.value);
  const photoFile = document.getElementById('photo').files[0];
  const termsChecked = document.getElementById('terms').checked;
  if (!gender) {
    alert('Please select a gender.');
    return;
  }
  if (!photoFile) {
    alert('Please upload a student photo.');
    return;
  }
  if (!termsChecked) {
    alert('You must agree to the terms and conditions.');
    return;
  }

  const reader = new FileReader();
  reader.onload = function (event) {
    addApplicationCard({
      name, email, age, dob, interviewTime, address,
      gender, course, skills,
      photoData: event.target.result
    });
    form.reset();
  };
  reader.readAsDataURL(photoFile);
});
function addApplicationCard(data) {
  emptyMsg.style.display = 'none';

  const card = document.createElement('div');
  card.className = 'application-card';

  card.innerHTML = `
    <img src="${data.photoData}" alt="${data.name}">
    <div class="details">
      <strong>${data.name}</strong> (${data.age} yrs)<br>
      ${data.email}<br>
      Course: ${data.course} | Gender: ${data.gender}<br>
      DOB: ${data.dob} | Interview: ${data.interviewTime}<br>
      Skills: ${data.skills.join(', ') || 'None'}<br>
      Address: ${data.address}
    </div>
    <button type="button" class="remove-btn">Remove</button>
  `;
 card.querySelector('.remove-btn').addEventListener('click', function () {
    card.remove();
    if (applicationsList.querySelectorAll('.application-card').length === 0) {
      emptyMsg.style.display = 'block';
    }
  });

  applicationsList.appendChild(card);
}