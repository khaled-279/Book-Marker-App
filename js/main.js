var siteName = document.getElementById("sitename");
var siteLink = document.getElementById("sitelink");
var myAlert1 = document.getElementById("myAlert1");
var myAlert2 = document.getElementById("myAlert2");
var allSites;
if (localStorage.getItem("sitesContainer") === null) {
  allSites = [];
} else {
  allSites = JSON.parse(localStorage.getItem("sitesContainer"));
  displaySites();
}

// add site with validation
function addSite() {
  if (validateName() == true && validateLink() == true) {
    site = {
      name: siteName.value,
      link: siteLink.value,
    };
    allSites.push(site);
    console.log(allSites);
    localStorage.setItem("sitesContainer", JSON.stringify(allSites));
    displaySites();
    clearInputs();
  }
}

// display all sites

function displaySites() {
  var box = "";
  for (var i = 0; i < allSites.length; i++) {
    box += `<tr>
                  <td>${i + 1}</td>
                  <td>${allSites[i].name}</td>
                  <td><button class="btn btn-success px-3" onclick="visitSite(${i})"><i class="fa-solid fa-eye fa-beat"></i> Visit</button></td>
                  <td><button class="btn btn-danger px-3" onclick="deleteSite(${i})"><i class="fa-solid fa-trash fa-bounce"></i> delete</button></td>
                </tr>`;
  }
  document.getElementById("mybookmark").innerHTML = box;
}

//clear inputs after add
function clearInputs() {
  siteName.value = null;
  siteLink.value = null;
}

// delete site
function deleteSite(i) {
  allSites.splice(i, 1);
  localStorage.setItem("sitesContainer", JSON.stringify(allSites));
  displaySites();
}

// visit site

function visitSite(index) {
  var directLink = allSites[index].link;
  if (!directLink.startsWith("http://") && !directLink.startsWith("https://")) {
    directLink = "https://" + directLink;
  }
  window.open(directLink, "_blank");
}

// validate site name

function validateName() {
  var regexName = /\w{4,}/;
  if (regexName.test(siteName.value) == true) {
    siteName.classList.add("is-valid");
    siteName.classList.remove("is-invalid");
    myAlert1.classList.replace("d-block", "d-none");
    return true;
  } else {
    siteName.classList.remove("is-valid");
    siteName.classList.add("is-invalid");
    myAlert1.classList.replace("d-none", "d-block");
    return false;
  }
}

function validateLink() {
  var regexLink = /\w{1,}\.com$/;
  if (regexLink.test(siteLink.value) == true) {
    siteLink.classList.add("is-valid");
    siteLink.classList.remove("is-invalid");
    myAlert2.classList.replace("d-block", "d-none");
    return true;
  } else {
    siteLink.classList.remove("is-valid");
    siteLink.classList.add("is-invalid");
    myAlert2.classList.replace("d-none", "d-block");
    return false;
  }
}
