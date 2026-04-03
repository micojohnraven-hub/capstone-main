document.addEventListener("DOMContentLoaded", () => {

    const uploadPic = document.getElementById('fileUpload');
    const profilePreview = document.getElementById('avatarPreview');

    uploadPic.addEventListener('change', function () {
        const file = this.files[0];

        if (file) {
            const reader = new FileReader();
            reader.onload = function (e) {
                profilePreview.src = e.target.result;
            }
            reader.readAsDataURL(file);
        }
    });

    const profileForm = document.getElementById('profileForm');

    profileForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('fullName').value;
        alert(`Success! Profile updated for ${name}.`);
    });

    const securityForm = document.getElementById('securityForm');

    securityForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert("Password changed successfully!");
        securityForm.reset();
    });

});