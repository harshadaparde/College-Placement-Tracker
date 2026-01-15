let collegescontainer=document.getElementById("colleges-container")
let allcolleges;

let displaycolleges=async()=>{
    allcolleges=await getcolleges();
    console.log(allcolleges);
    collegescontainer.innerHTML=allcolleges.map(ele=>`
        <div id="college-con">
        <h4>College ID: ${ele.college_id}</h4>
        <h3>College Name: ${ele.name}</h3>
        <h2>Type: ${ele.type}</h2>
        <h2>affiliated To: ${ele.affiliated_to}</h2>
        <h5>Established Year: ${ele.established_year}</h5>
        <h2>City: ${ele.location.city}</h2>
        <h2>state: ${ele.location.state}</h2>
        <h2>COUNTRY: ${ele.location.country}</h2>
        <h2>PINCODE: ${ele.location.pincode}</h2>
        <h4>DEPARTMENTS: ${ele.departments}</h4>
        <h5>Total Students: ${ele.total_students}</h5>

        </div>`).join("");
    
};
displaycolleges();
let fetchcollege=async()=>{
    allcolleges=await getcolleges();
    displaycolleges(allcolleges)
}
fetchcollege()