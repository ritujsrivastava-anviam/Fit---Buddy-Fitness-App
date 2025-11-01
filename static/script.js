document.getElementById("activityForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const activity = document.getElementById("activity").value;
  const formData = new FormData();
  formData.append("activity", activity);

  const response = await fetch("/log/", {
    method: "POST",
    body: formData,
    headers: {
      "X-CSRFToken": getCookie("csrftoken"),
    },
  });

  const data = await response.json();
  const list = document.getElementById("activityList");
  list.innerHTML = "";
  data.activities.forEach((a) => {
    const li = document.createElement("li");
    li.textContent = `${a.activity} - ${a.time}`;
    list.appendChild(li);
  });

  document.getElementById("activity").value = "";
});

function getCookie(name) {
  let cookieValue = null;
  if (document.cookie && document.cookie !== "") {
    const cookies = document.cookie.split(";");
    for (let i = 0; i < cookies.length; i++) {
      const cookie = cookies[i].trim();
      if (cookie.substring(0, name.length + 1) === name + "=") {
        cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
        break;
      }
    }
  }
  return cookieValue;
}
