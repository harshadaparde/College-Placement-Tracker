let collegeForm=document.getElementById("collegeForm")
collegeForm.addEventListener("submit",async(e)=>{
    e.preventDefault()
    let college={
        college_id:clgid.value,
        name:college_name.value,
        type:college_type.value,
        affiliated_to:affiliated_to.value,
        established_year:Number(established_year.value),
        location:{
            city:city.value,
            state:state.value,
            country:country.value,
            pincode:Number(pincode.value)
        },
        departments:departments.value.split(","),
        total_students:Number(total_students.value)





    };
    try{

    let res=await fetch("https://placementstracker-4.onrender.com/api/colleges",{
        method:"POST",
        headers:{"content-type":"application/json"},
        body:JSON.stringify(college)
    });
    if(!res.ok) throw new Error("Failed")
    alert("College added sucessfully") 
    collegeForm.reset(); 

}
catch(err){
    console.log(err);
    alert("Server Error")
    
}

})