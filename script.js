document.getElementById("employeeForm").addEventListener("submit", async function(e){

    e.preventDefault();

    const employee = {
        employee_id: document.getElementById("employee_id").value,
        name: document.getElementById("name").value,
        department: document.getElementById("department").value,
        designation: document.getElementById("designation").value,
        phone: document.getElementById("phone").value,
        joining_date: document.getElementById("joining_date").value,
        photo: ""
    };

    const response = await fetch("http://localhost:3000/addEmployee", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(employee)
    });

    const result = await response.text();

    alert(result);

});