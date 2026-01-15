function toBase64(file){
    return new Promise((resolve,reject)=>{
        const reader=new FileReader();
        reader.readAsDataURL(file);
        reader.onload=()=>resolve(reader.result)
        reader.onerror=error=>reject(error);
        
        
    })
}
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

    let res=await fetch("https://placementstracker-4.onrender.com/api/students",{
        method:"POST",
        headers:{"content-type":"application/json"},
        body:JSON.stringify(student)
    });
    if(!res.ok) throw new Error("Failed")
    alert("student added sucessfully") 
    studentForm.reset(); 

}
catch(err){
    console.log(err);
    alert("Server Error")
    
}

});

