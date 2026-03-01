// ======================================
// GET ELEMENTS FROM HTML
// ======================================

// Form input elements
const nameInput = document.getElementById("name");
const roleInput = document.getElementById("role");
const imageInput = document.getElementById("image");
const bioInput = document.getElementById("bio");

const linkedinInput = document.getElementById("linkedin");
const githubInput = document.getElementById("github");
const instagramInput = document.getElementById("instagram");
const facebookInput = document.getElementById("facebook");

// Preview elements
const previewName = document.getElementById("previewName");
const previewRole = document.getElementById("previewRole");
const previewBio = document.getElementById("previewBio");
const previewImage = document.getElementById("previewImage");

const previewLinkedin = document.getElementById("previewLinkedin");
const previewGithub = document.getElementById("previewGithub");
const previewInstagram = document.getElementById("previewInstagram");
const previewFacebook = document.getElementById("previewFacebook");


// ======================================
// LOAD DATA FROM SHARE URL
// ======================================

const params = new URLSearchParams(window.location.search);

if (params.get("name")) {

  previewName.innerText = params.get("name");
  previewRole.innerText = params.get("role");
  previewBio.innerText = params.get("bio");
  previewImage.src = params.get("image");

  // LinkedIn
  if (params.get("linkedin")) {
    previewLinkedin.href = params.get("linkedin");
    previewLinkedin.style.display = "inline-block";
  }

  // GitHub
  if (params.get("github")) {
    previewGithub.href = params.get("github");
    previewGithub.style.display = "inline-block";
  }

  // Instagram
  if (params.get("instagram")) {
    previewInstagram.href = params.get("instagram");
    previewInstagram.style.display = "inline-block";
  }

  // Facebook
  if (params.get("facebook")) {
    previewFacebook.href = params.get("facebook");
    previewFacebook.style.display = "inline-block";
  }
}


// ======================================
// LIVE PREVIEW (Text Updates)
// ======================================

nameInput.addEventListener("input", () => {
  previewName.innerText = nameInput.value || "Your Name";
});

roleInput.addEventListener("input", () => {
  previewRole.innerText = roleInput.value || "Your Role";
});

bioInput.addEventListener("input", () => {
  previewBio.innerText = bioInput.value || "Your bio will appear here...";
});


// ======================================
// IMAGE UPLOAD
// ======================================

imageInput.addEventListener("change", function () {

  const file = this.files[0];

  if (file) {
    const reader = new FileReader();

    reader.onload = function (e) {
      previewImage.src = e.target.result;
    };

    reader.readAsDataURL(file);
  }
});


// ======================================
// FORMAT URL FUNCTION
// ======================================

function formatURL(url) {
  if (!url.startsWith("http://") && !url.startsWith("https://")) {
    return "https://" + url;
  }
  return url;
}


// ======================================
// ALLOWED DOMAIN CHECK FUNCTION
// ======================================

function isValidDomain(url, allowedDomain) {
  return url.includes(allowedDomain);
}

function formatURL(url) {
  if (!url.startsWith("http://") && !url.startsWith("https://")) {
    return "https://" + url;
  }
  return url;
}


// ======================================
// LINKEDIN
// ======================================

linkedinInput.addEventListener("input", () => {

  const value = linkedinInput.value.trim();

  if (value !== "" && isValidDomain(value, "linkedin.com")) {
    previewLinkedin.href = formatURL(value);
    previewLinkedin.style.display = "inline-block";
  } else {
    previewLinkedin.style.display = "none";
  }

});


// ======================================
// GITHUB
// ======================================

githubInput.addEventListener("input", () => {

  const value = githubInput.value.trim();

  if (value !== "" && isValidDomain(value, "github.com")) {
    previewGithub.href = formatURL(value);
    previewGithub.style.display = "inline-block";
  } else {
    previewGithub.style.display = "none";
  }

});


// ======================================
// INSTAGRAM
// ======================================

instagramInput.addEventListener("input", () => {

  const value = instagramInput.value.trim();

  if (value !== "" && isValidDomain(value, "instagram.com")) {
    previewInstagram.href = formatURL(value);
    previewInstagram.style.display = "inline-block";
  } else {
    previewInstagram.style.display = "none";
  }

});


// ======================================
// FACEBOOK
// ======================================

facebookInput.addEventListener("input", () => {

  const value = facebookInput.value.trim();

  if (value !== "" && isValidDomain(value, "facebook.com")) {
    previewFacebook.href = formatURL(value);
    previewFacebook.style.display = "inline-block";
  } else {
    previewFacebook.style.display = "none";
  }

}); 

// ======================================
// DOWNLOAD PROFILE CARD
// ======================================

document.getElementById("downloadBtn").addEventListener("click", async () => {

  const card = document.getElementById("profileCard");

  try {
    const canvas = await html2canvas(card, {
      useCORS: true,
      backgroundColor: "#ffffff"
    });

    const link = document.createElement("a");
    link.download = "profile-card.png";
    link.href = canvas.toDataURL("image/png");
    link.click();

  } catch (error) {
    console.error("Download Error:", error);
    alert("Download failed. Please use Live Server.");
  }
});


// ======================================
// GENERATE SHAREABLE URL
// ======================================

function generateShareURL() {

  const name = encodeURIComponent(nameInput.value);
  const role = encodeURIComponent(roleInput.value);
  const bio = encodeURIComponent(bioInput.value);
  const image = encodeURIComponent(previewImage.src);

  const linkedin = encodeURIComponent(previewLinkedin.href);
  const github = encodeURIComponent(previewGithub.href);
  const instagram = encodeURIComponent(previewInstagram.href);
  const facebook = encodeURIComponent(previewFacebook.href);

  return `${window.location.origin}${window.location.pathname}?name=${name}&role=${role}&bio=${bio}&image=${image}&linkedin=${linkedin}&github=${github}&instagram=${instagram}&facebook=${facebook}`;
}


// ======================================
// COPY SHARE LINK
// ======================================

document.getElementById("copyBtn").addEventListener("click", () => {
  const url = generateShareURL();
  navigator.clipboard.writeText(url);
  alert("Link Copied Successfully ✅");
});


// ======================================
// WHATSAPP SHARE
// ======================================

document.getElementById("whatsappBtn").addEventListener("click", () => {
  const url = generateShareURL();
  const whatsappURL = `https://wa.me/?text=${encodeURIComponent(url)}`;
  window.open(whatsappURL, "_blank");
});


// ======================================
// DARK MODE TOGGLE
// ======================================

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {

  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    themeToggle.innerText = "☀";
  } else {
    themeToggle.innerText = "🌙";
  }
});