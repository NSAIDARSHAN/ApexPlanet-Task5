let students=JSON.parse(localStorage.getItem("students"))||[];

function displayStudents(){

let table=document.getElementById("studentTable");

table.innerHTML="";

students.forEach((student,index)=>{

table.innerHTML+=`
<tr>
<td>${student.name}</td>
<td>${student.course}</td>
<td><button onclick="deleteStudent(${index})">Delete</button></td>
</tr>
`;

});

localStorage.setItem("students",JSON.stringify(students));

}

function addStudent(){

let name=document.getElementById("name").value.trim();

let course=document.getElementById("course").value.trim();

if(name===""||course===""){
alert("Please fill all fields");
return;
}

students.push({name,course});

document.getElementById("name").value="";
document.getElementById("course").value="";

displayStudents();

}

function deleteStudent(index){

students.splice(index,1);

displayStudents();

}

function searchStudent(){

let value=document.getElementById("search").value.toLowerCase();

let rows=document.querySelectorAll("#studentTable tr");

rows.forEach(row=>{

let name=row.cells[0].innerText.toLowerCase();

if(name.includes(value)){
row.style.display="";
}else{
row.style.display="none";
}

});

}

displayStudents();