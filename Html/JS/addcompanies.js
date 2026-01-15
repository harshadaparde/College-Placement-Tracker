let companyForm=document.getElementById("companyForm")
companyForm.addEventListener("submit",async(e)=>{
    e.preventDefault()
    let company={
        company_id:cmnyid.value,
        name:company_name.value,
        industry:indy.value

    }
      try{

    let res=await fetch("https://placementstracker-4.onrender.com/api/companies",{
        method:"POST",
        headers:{"content-type":"application/json"},
        body:JSON.stringify(company)
    });
    if(!res.ok) throw new Error("Failed")
    alert("Companies added sucessfully") 
    studentForm.reset(); 

}
catch(err){
    console.log(err);
    alert("Server Error")
    
}
})