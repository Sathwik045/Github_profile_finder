
const input = document.getElementById("username"); //acessing the id in the form of input variable
const button = document.getElementById("searchBtn"); //acessing the searchBtn 'id' in the form of 'button'
const result = document.getElementById("result"); //acessing the id in the of the result

button.addEventListener("click", searchUser);

// Search when pressing Enter
input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    searchUser();
  }
}); 

async function searchUser() {
  const username = input.value.trim(); //cut sthe down the nonspace characters

  if (username === "") {
    result.innerHTML =
      '<p class="error">Please enter a username.</p>';
    return;
  }

  // Loading animation
  result.innerHTML = '<div class="spinner"></div>';
  button.disabled = true;
  button.textContent = "Searching...";

  try {
    const response = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}`
    );

    if (!response.ok) {
      throw new Error(
        response.status === 404
          ? "GitHub user not found!"
          : "Something went wrong. Try again."
      );
    }

    const user = await response.json();

    result.innerHTML = `
      <div class="profile-card">

        <img
          class="avatar"
          src="${user.avatar_url}"
          alt="${user.login}'s avatar"
        >

        <h2>${user.name || user.login}</h2>

        <p>@${user.login}</p>

        <p>${user.bio || "No bio available"}</p>

        <div class="stats">

          <div class="stat">
            <strong>${user.followers}</strong>
            <span>Followers</span>
          </div>

          <div class="stat">
            <strong>${user.following}</strong>
            <span>Following</span>
          </div>

          <div class="stat">
            <strong>${user.public_repos}</strong>
            <span>Repositories</span>
          </div>

        </div>

        <a
          class="profile-link"
          href="${user.html_url}"
          target="_blank"
          rel="noopener noreferrer"
        >
          View GitHub Profile →
        </a>

      </div>
    `;

  } catch (error) {
    result.innerHTML =
      `<p class="error">${error.message}</p>`;

  } finally {
    button.disabled = false;
    button.textContent = "Search";
  }
}
