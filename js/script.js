function Students(name, college, year, track){
    this.Id = nextId++;
    this.Name = name;
    this.College = college;
    this.Year = year;
    this.Track = track;


}

var nextId= 1;
var StudentsArray = [];

var txtName = document.getElementById("txtName");
var txtCollege = document.getElementById("txtCollege");
var txtYear = document.getElementById("txtYear");
var txtTrack = document.getElementById("txtTrack");

var nameError = document.getElementById("nameError");
var collegeError = document.getElementById("collegeError");
var yearError = document.getElementById("yearError");
var trackError = document.getElementById("trackError");

var btnAdd = document.getElementById("btnAdd");
var tableBody = document.getElementById("tableBody");

var sortSelect =document.getElementById("sortSelect");
var filterSelect = document.getElementById("filterSelect");

btnAdd.addEventListener("click", AddStudent);

sortSelect.addEventListener("change", function(){
    
    if (this.value == "all") {

        StudentsArray.sort(function(a, b) {

            return a.Id - b.Id;

        });
    
    }
    
    else if (this.value == "name"){
//بقوله رتبلي الاسماء من a ل z        
        StudentsArray.sort(function(a, b){
//lacaleCompare() --->>بتقارن ما بين  2strings            
            return a.Name.localeCompare(b.Name);
        });
    }
    else if (this.value == "track"){

        StudentsArray.sort(function (a, b){
            return a.Track.localeCompare(b.Track);
        });
    }
    DisplayStudents(StudentsArray);
});

filterSelect.addEventListener("change", function () {

    if (this.value == "all") {
    
        DisplayStudents(StudentsArray);
    
    }

    else if (this.value == "older") {
        const olderStudent = StudentsArray.filter(function (student){
        
            return ["fourth", "fifth"].includes(student.Year);
        
        });
        
        DisplayStudents(olderStudent);
    }

    else if (this.value == "younger") {

        const youngerStudent = StudentsArray.filter(function (student){
        
            return ["first", "second", "third"].includes(student.Year);
        
        });
       
        DisplayStudents(youngerStudent);
    }

});


function Validate() {
    var valid = true;

    nameError.textContent = "";
    collegeError.textContent= "";
    yearError.textContent = "";
    trackError.textContent = "";

    if (txtName.value.trim() == "") {
        
        nameError.textContent = "Name is required";
        
        valid = false;
    }

    if (txtCollege.value.trim() == "") {

        collegeError.textContent = "Select your college";
        
        valid = false;
    }

    if (txtYear.value.trim() == "") {
        
        yearError.textContent = "Select your 'Year of study'";
        
        valid = false;
    }
    
    if (txtTrack.value.trim() == "") {
        
        trackError.textContent = "Select your Track";
        
        valid = false;
    }

    return valid;

}

function AddStudent() {
    if (!Validate())
        return;
    var student = new Students(
        txtName.value.trim(),
        txtCollege.value,
        txtYear.value,
        txtTrack.value
    );


    StudentsArray.push(student);

    DisplayStudents(StudentsArray);

    txtName.value = "";
    txtCollege.selectedIndex = 0;
    txtYear.selectedIndex = 0;
    txtTrack.selectedIndex = 0;

}

function DisplayStudents(arr){
    
    tableBody.innerHTML = "";

    arr.forEach(function (student) {
        
        tableBody.innerHTML += `
        
        <tr>

            <td>${student.Id}</td>

            <td>${student.Name}</td>

            <td>${student.College}</td>

            <td>${student.Year}</td>

            <td>${student.Track}</td>

            <td>

                <button class="deleteBtn"
                onclick="DeleteStudent(${student.Id})">

                Delete

                </button>
            
            </td>

        </tr>
        `;
    });
}

function DeleteStudent(Id) {

    var index = StudentsArray.findIndex(function(student) {

        return student.Id === Id;
    });

    StudentsArray.splice(index, 1);

    DisplayStudents(StudentsArray);

}


