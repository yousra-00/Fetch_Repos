let input = document.querySelector(".input");
let button = document.querySelector(".get-button");
let repos = document.querySelector(".show-data");

button.onclick= function() {
    getRepos()
}

function getRepos() {
    if(input.value=="") {
        repos.innerHTML = "<span>Please Write Github Username.</span>"
    }else {
        fetch(`https://api.github.com/users/${input.value}/repos`).then((response) => {
            return response.json()
        }).then((reposData) => {
            repos.innerHTML =" ";
            reposData.forEach(repo => {
               let element = document.createElement("div");
               element.className="repo_box"
               let repoName = document.createTextNode(repo.name);
               element.appendChild(repoName);
               repos.appendChild(element);
              let theUrl = document.createElement("a");
              let theURLText = document.createTextNode("visit");
              theUrl.appendChild(theURLText)
              theUrl.href = `https://github.com/${input.value}/${repo.name}`;
              theUrl.setAttribute("target","_blank");
              element.appendChild(theUrl);
              repos.appendChild(element);
              let starsCount = document.createElement("span");
                let StarsText= document.createTextNode(`start ${repo.stargazers_count}`);
                starsCount.appendChild(StarsText);
                element.appendChild(starsCount);
                repos.appendChild(element)
            });
            
        })

    }
}
