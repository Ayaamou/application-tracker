let applications = [];

// Load saved data when page opens
window.onload = function () {
    const saved = localStorage.getItem("applications");

    if (saved) {
        applications = JSON.parse(saved);
        applications.forEach(app => displayApplication(app));
    }
};

function addApplication() {
    const company = document.getElementById("company").value;
    const position = document.getElementById("position").value;
    const status = document.getElementById("status").value;

    if (company === "" || position === "") {
        alert("Please fill all fields");
        return;
    }

    const app = {
        company: company,
        position: position,
        status: status
    };

    applications.push(app);
    localStorage.setItem("applications", JSON.stringify(applications));

    displayApplication(app);

    document.getElementById("company").value = "";
    document.getElementById("position").value = "";
}

function displayApplication(app) {
    const li = document.createElement("li");

    const text = document.createElement("span");
    text.textContent = app.company + " - " + app.position + " ";

    const statusSpan = document.createElement("span");
    statusSpan.textContent = app.status;
    statusSpan.style.marginLeft = "10px";
    statusSpan.style.padding = "4px 8px";
    statusSpan.style.borderRadius = "6px";
    statusSpan.style.color = "white";
    statusSpan.style.fontSize = "12px";

    // 🎨 Color based on status
    if (app.status === "Applied") {
        statusSpan.style.backgroundColor = "#2ecc71";
    } else if (app.status === "Interview") {
        statusSpan.style.backgroundColor = "#f39c12";
    } else if (app.status === "Rejected") {
        statusSpan.style.backgroundColor = "#e74c3c";
    }

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    deleteBtn.onclick = function () {
        li.remove();

        applications = applications.filter(a =>
            !(a.company === app.company && a.position === app.position && a.status === app.status)
        );

        localStorage.setItem("applications", JSON.stringify(applications));
    };

    li.appendChild(text);
    li.appendChild(statusSpan);
    li.appendChild(deleteBtn);

    document.getElementById("list").appendChild(li);
}
