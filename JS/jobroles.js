let jobrolescontainer=document.getElementById("job-roles-con")
let alljob;
let fetchjobroles=async()=>{
    alljob=await getjobroles();
    console.log(alljob);
    
    displayjobroles(alljob)
}
fetchjobroles()
let displayjobroles=async(jobs)=>{
    // console.log(alljob);
    jobrolescontainer.innerHTML=jobs.map(ele=>`
        <div id="role">
        <h4>Role Id: ${ele.role_id}</h4>
        <h3>Title: ${ele.title}</h3>
        </div>`).join("");
    
}
