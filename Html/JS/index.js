let index=async()=>{
    let students=await getStudents();
    let companies=await getCompanies();
    let colleges=await getcolleges();
    let jobroles=await getjobroles();
    console.log(students.length);
    let studentsbox=document.getElementById("student")
    let companiesbox=document.getElementById("companies")
    let collegesbox=document.getElementById("colleges")
    let jobbox=document.getElementById("jobs")
    // studentsbox.innerHTML=`<h1>Total Students ${students.length}`
   
    // companiesbox.innerHTML=`<h1>Total Companies ${companies.length}`
    // collegesbox.innerHTML=`<h1>Total Colleges ${colleges.length}`
    // jobbox.innerHTML=`<h1>Total Jobroles ${jobroles.length}`


    
    
}

index()
