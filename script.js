async function getProfile() {
  let userName = document.getElementById("username").value.trim();
  let result = document.querySelector(".biodata");
  if (userName.includes(" ")) {
    result.innerHTML = `
            <p align="center" style="font-size:20px;transition:opacity 0.3s;">username should not have space</p> `;
    setTimeout(() => {
      document.querySelector(".biodata p").style.opacity = "0";
      return;
    }, 1500);
  } else {
    if (!userName) {
      result.innerHTML = `
            <p align="center" style="font-size:20px;transition:opacity 0.3s;">Enter username first</p> `;
      setTimeout(() => {
        document.querySelector(".biodata p").style.opacity = "0";
        return;
      }, 1500);
    } else 
    {
    //   console.log(result);
      try 
      {

        //
        let gitUser = await fetch(`https://api.github.com/users/${userName}`);
        if (!gitUser.ok) {
          result.innerHTML = `
            <p align="center" style="font-size:20px;transition:opacity 0.3s;">No user found</p> `;
          setTimeout(() => {
            document.querySelector(".biodata p").style.opacity = "0";
            return;
          }, 2000);
        }
        else
        {

            let data = await gitUser.json();
            document.querySelector(".profile").innerHTML = `
            <div class="profile-image">
            <img src="${data.avatar_url}" alt="user-profile">
            </div>
            <div class="biodata">
            <p>Name : ${data.name}</p>
            <p>Bio : ${data.bio}</p>
            <p>Followers : ${data.followers}</p>
            <p>Public repos: ${data.public_repos}</p>
            </div>`;
        }
      } 
      catch (error) 
      {
        // console.log(result);
        result.innerHTML = `
            <p align="center" style="font-size:20px;transition:opacity 0.3s;">Error ! ${error.message}</p> `;
        setTimeout(() => {
          document.querySelector(".biodata p").style.opacity = "0";
          return;
        }, 1500);
      }
    }
  }
}
