const url = "https://api.github.com/users/";
const searchInputEl = document.getElementById("search-input");
const searchButtonEl = document.getElementById("search-btn");
const profileContainerEl = document.getElementById("profileContainer")

const generateProfile = (profile) => {
    return (
        `
        <section class="profile">
    <div class="top-section">
      <div class="left">
        <div class="avatar">
          <img src="${profile.avatar_url}" alt="ProfilePic">
          <div class="info">
            <div class="name">${profile.name}</div>
            <div class="user-id">@${profile.login}</div>
          </div>
        </div>
      </div>
      <div class="right">
        <a href="${profile.html_url}" target="_blank">
          <button class="btn" id="check-btn">Check Profile</button>
        </a>
      </div>
    </div>

    <div class="about">
      <div class="about-heading">About</div>
      <div class="description">${profile.bio}</div>
      <div class="details">
        <div class="connections">Followers ${profile.followers}</div>
        <div class="followers">Followings ${profile.followings}</div>
      </div>
    </div>
  </section>
        `
    )
};

const fetchProfile = async () => {
    const username = searchInputEl.value;

    try {
        const res = await fetch(`${url}${username}`);
        const data = await res.json();
        
        if(data.bio){
            profileContainerEl.innerHTML=generateProfile(data);
        }else{
            profileContainerEl.innerText="";
        }
        console.log("data", data);
    } catch (error) {
        console.log({ error });
    }
};

searchButtonEl.addEventListener("click", fetchProfile);