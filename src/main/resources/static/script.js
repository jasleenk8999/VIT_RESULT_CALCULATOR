async function calculateResult() {

    const student = {

        regNo: document.getElementById("regNo").value,
        studentName: document.getElementById("studentName").value,

        subject1: document.getElementById("subject1").value,
        mse1: Number(document.getElementById("mse1").value),
        ese1: Number(document.getElementById("ese1").value),

        subject2: document.getElementById("subject2").value,
        mse2: Number(document.getElementById("mse2").value),
        ese2: Number(document.getElementById("ese2").value),

        subject3: document.getElementById("subject3").value,
        mse3: Number(document.getElementById("mse3").value),
        ese3: Number(document.getElementById("ese3").value),

        subject4: document.getElementById("subject4").value,
        mse4: Number(document.getElementById("mse4").value),
        ese4: Number(document.getElementById("ese4").value)
    };


    if (!student.regNo || !student.studentName) {
        alert("Please enter student details.");
        return;
    }


    try {

        const response = await fetch("/api/results", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(student)

        });


        if (!response.ok) {
            throw new Error("Unable to calculate result");
        }


        const result = await response.json();

        displayResult(result);

    } catch (error) {

        console.error(error);

        alert("Server error. Please check Spring Boot and MySQL.");

    }
}


function displayResult(result) {

    document.getElementById("resultSection").style.display = "block";

    document.getElementById("resultName").textContent =
        result.studentName;

    document.getElementById("resultRegNo").textContent =
        result.regNo;


    const subjects = [

        {
            name: result.subject1,
            mse: result.mse1,
            ese: result.ese1
        },

        {
            name: result.subject2,
            mse: result.mse2,
            ese: result.ese2
        },

        {
            name: result.subject3,
            mse: result.mse3,
            ese: result.ese3
        },

        {
            name: result.subject4,
            mse: result.mse4,
            ese: result.ese4
        }

    ];


    const table = document.getElementById("resultTable");

    table.innerHTML = "";


    subjects.forEach(subject => {

        const finalMarks =
            subject.mse * 0.30 +
            subject.ese * 0.70;

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${subject.name}</td>
            <td>${subject.mse}</td>
            <td>${subject.ese}</td>
            <td>${finalMarks.toFixed(2)}</td>
        `;

        table.appendChild(row);

    });


    document.getElementById("total").textContent =
        result.total.toFixed(2);

    document.getElementById("percentage").textContent =
        result.percentage.toFixed(2) + "%";

    document.getElementById("grade").textContent =
        result.grade;

    document.getElementById("result").textContent =
        result.result;
}