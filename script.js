let leads=[];

function addLead(){

let name=document.getElementById("name").value;
let email=document.getElementById("email").value;
let phone=document.getElementById("phone").value;
let status=document.getElementById("status").value;

if(name==""||email==""||phone==""){
alert("Please fill all fields");
return;
}

let lead={
name,
email,
phone,
status
};

leads.push(lead);

displayLeads();

document.getElementById("name").value="";
document.getElementById("email").value="";
document.getElementById("phone").value="";
}

function displayLeads(){

let table=document.getElementById("leadTable");

table.innerHTML="";

leads.forEach((lead,index)=>{

table.innerHTML+=`

<tr>

<td>${lead.name}</td>

<td>${lead.email}</td>

<td>${lead.phone}</td>

<td>${lead.status}</td>

<td>

<button class="delete" onclick="deleteLead(${index})">

Delete

</button>

</td>

</tr>

`;

});

}

function deleteLead(index){

leads.splice(index,1);

displayLeads();

}