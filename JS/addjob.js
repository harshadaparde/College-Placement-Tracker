let jobRoleForm=document.getElementById("jobRoleForm")
jobRoleForm.addEventListener("submit",async(e)=>{
    e.preventDefault()
    let jobrole={
        role_id:roleid.value,
        title:role_title.value

    }
   try{

    let res=await fetch("https://placementstracker-4.onrender.com/api/job-roles",{
        method:"POST",
        headers:{"content-type":"application/json"},
        body:JSON.stringify(jobrole)
    });
    if(!res.ok) throw new Error("Failed")
    alert("Jobroles added sucessfully") 
    jobRoleForm.reset(); 

}
catch(err){
    console.log(err);
    alert("Server Error")
    
}
})