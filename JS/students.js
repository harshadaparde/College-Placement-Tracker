let studentscontainer=document.getElementById("students-container")
let allStudents;
let displaStudents=async(studentToDisplay)=>{
    // allStudents=await getStudents()
    // console.log(allStudents);
    // studentscontainer.innerHTML=allStudents.map((ele)=>`
    studentscontainer.innerHTML=studentToDisplay.map((ele)=>`
    <div id="student-card">
    <img src="${ele.personal_info.profile_image}"
    <h4>Name:${ele.personal_info.full_name}</h4>
    <h4>CollegeID:${ele.academic_info.college_id}</h4>
    <h5>Placement Status:${ele.placement_status}</h5>
    <button id="btn" onclick="editStudent('${ele.student_id}')">EDIT</button>
    <button id="btn" onclick="deleteStudent('${ele.student_id}')">DELETE</button>
    

    </div>`).join("")
    
}
let fetchStudents=async()=>{
    allStudents=await getStudents();
    console.log(allStudents);
    displaStudents(allStudents)
}
fetchStudents();

let placedStudents=document.getElementById("placedStudents")
placedStudents.addEventListener("click",()=>{
    let filterPlaced=allStudents.filter((ele)=>{
        return ele.placement_status==="Placed"

    })
    console.log(filterPlaced);
    displaStudents(filterPlaced)
    
})
let UnplacedStudents=document.getElementById("UnplacedStudents")
UnplacedStudents.addEventListener("click",()=>{
    let filterPlaced=allStudents.filter((ele)=>{
        return ele.placement_status==="Not Placed"

    })
    console.log(filterPlaced);
    displaStudents(filterPlaced)
    
})

let Allstd=document.getElementById("Allstd")
Allstd.addEventListener("click",()=>{
    displaStudents(allStudents)
})
let newStudent=document.getElementById("newStudent")
newStudent.addEventListener("click",()=>{
    window.location.href="../HTML/addstudent.html"
})
let newcollege=document.getElementById("AddCollege")
newcollege.addEventListener("click",()=>{
    window.location.href="../HTML/addcollege.html"
})
let newcompanies=document.getElementById("AddCom")
AddCom.addEventListener("click",()=>{
    window.location.href="../HTML/addcompanies.html"
})
let newjob=document.getElementById("Addroles")
Addroles.addEventListener("click",()=>{
    window.location.href="../HTML/addjob.html"
})



// let deleteStudent=async(id)=>{
//     try{
//         let res=await fetch(`https://placementstracker-4.onrender.com/api/students/${id}`,{ 
//             method:"DELETE",
//             headers:{
//                 "Content-Type":"application/json"
//             }
//         });
//         let data=await res.json();
//         console.log(data);
//         alert("Student Deleted Successfully")
//         fetchStudents();
//     }catch(err){
//         console.log(err);
//     }
// }

let deleteStudent=async(id)=>{
    let confirmation=confirm("Are you sure you want to delete this student?");
    if(!confirmation) return;
    await fetch(`https://placementstracker-4.onrender.com/api/students/${id}`,{ 
            method:"DELETE",
    });   
    fetchStudents();
};     

let editStudent=(id)=>{
    window.location.href=`../Html/editstd.html?id=${id}`;
}