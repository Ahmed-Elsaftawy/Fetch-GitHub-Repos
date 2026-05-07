const inputField = document.querySelector(".get-repo input");
const getBtn = document.querySelector(".get-repo button");
const repoData = document.querySelector(".show-data");
const roposContainer = document.querySelector(".repos");
const userNameField = document.querySelector(".user-data .name")
const numOfReposField = document.querySelector(".user-data .num-of-repo")
getBtn.addEventListener("click", (e) => {
    showData();

})


function showData() {
    roposContainer.innerHTML = "";
    getData()
}

// fetsh data from api 
function getData() {
    if (inputField.value) {
        fetch(`https://api.github.com/users/${inputField.value}/repos`)
            .then((res) => {
                return res.json();
            }).then((repos) => {
                checkUser(repos);

                appendData(repos)
            })


    } else {
        //if the value is empty
        roposContainer.innerHTML = '<span>Please Enter Your GitHub Username</span>';
        roposContainer.style.cssText = "text-align:center;"
        userNameField.textContent = "username"
        numOfReposField.textContent = "repo"

    }
}


// append data to the elements
function appendData(dataOfRepos) {

    userNameField.textContent = inputField.value;
    for (let i = 0; i < dataOfRepos.length; i++) {
        // create main div
        const repoField = document.createElement("div");
        repoField.className = "repo";
        // create a span that has the number of repo
        const numberOfRepo = document.createElement('span');
        numberOfRepo.textContent = `${i + 1}`;
        repoField.appendChild(numberOfRepo) // append to the repoField
        // create a p that has the name of repo
        const nameOfRepo = document.createElement("p");
        nameOfRepo.textContent = `${dataOfRepos[i].name}`;
        repoField.appendChild(nameOfRepo);
        //create btns main div
        const btnsField = document.createElement("div");
        btnsField.className = "btns";
        const visitBtn = document.createElement('button');
        visitBtn.textContent = 'visit';
        const zeroBtn = document.createElement('button');
        zeroBtn.textContent = '0';
        btnsField.appendChild(zeroBtn)
        btnsField.appendChild(visitBtn)
        repoField.appendChild(btnsField)
        //append repo field to the repoData element
        roposContainer.appendChild(repoField)

        visitBtn.addEventListener("click", () => {
            window.open(dataOfRepos[i].html_url, "_balnk");
        })
    }
}

// handle visit


//checkUser
function checkUser(reposAccess) {
    if (reposAccess.status == "404") {
        console.log("not finde");
        console.log(numOfReposField);

        numOfReposField.textContent = "Undefinded"
    } else {
        numOfReposField.textContent = `${reposAccess.length} repo`;
    }
}