function toBase64(file){
    return new Promise((resolve,reject)=>{
        const reader=new FileReader();
        reader.readAsDataURL(file);
        reader.onload=()=>resolve(reader.result)
        reader.onerror=error=>reject(error);
        
        
    })
}
let urlid= new URLSearchParams(window.location.search);
let id=urlid.get("id");
// console.log(id);
fetch(`https://placementstracker-4.onrender.com/api/students/${id}`)
.then(res=>res.json())

let loadstudent=async()=>{
    let data=await fetch(`https://placementstracker-4.onrender.com/api/students/${id}`);
    let student=await data.json();
    console.log(student);
    
    // console.log(student.personal_info.full_name);
    stdname.value=student.personal_info.full_name;
    studentgender.value=student.personal_info.gender;
    dob.value=student.personal_info.date_of_birth;
    collegeId.value=student.academic_info.college_id;
    department.value=student.academic_info.department;
    degree.value=student.academic_info.degree;
    graduation.value=student.academic_info.graduation_year;
    CGPA.value=student.academic_info.cgpa;
    backlogs.value=student.academic_info.backlogs;
    programming.value=student.skills.programming;
    database.value=student.skills.databases;
    tools.value=student.skills.tools;
    placementstatus.value=student.placement_status;
  


}
loadstudent();

let studentForm=document.getElementById("studentForm")
// console.log(studentForm);



studentForm.addEventListener("submit",async(e)=>{
    e.preventDefault()
    let imageBase64="";
    if (profileimg.files.length>0){
        imageBase64=await toBase64(profileimg.files[0]);
    }
    //  let imageFile = profileimg.files[0];
    // // console.log("Hello");
    console.log(stdname.value);
    console.log(studentgender.value);   
    let student={
        personal_info:{
            full_name:stdname.value,
            gender:studentgender.value,
            date_of_birth:dob.value,
            profile_image:imageBase64,
            },
        academic_info:{
            college_id:collegeId.value,
            department:department.value,
            degree:degree.value,
            graduation_year:graduation.value,
            cgpa:CGPA.value,
            backlogs:backlogs.value
            },
            skills:{
                programming:programming.value.split(","),
                databases:database.value.split(","),
                tools:tools.value.split(",")
                },
                placement_status:placementstatus.value
                };


try{

    let res=await fetch(`https://placementstracker-4.onrender.com/api/students/${id}`,{
        method:"PUT",
        headers:{"content-type":"application/json"},
        body:JSON.stringify(student)
    });
    if(!res.ok) throw new Error("Failed")
    alert("student UPDATED sucessfully") 
    studentForm.reset(); 

}
catch(err){
    console.log(err);
    alert("Server Error")
    
}

});







