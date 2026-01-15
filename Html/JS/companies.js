let Companiescontainer = document.getElementById("companies-container");
let allCompanies;

let displayCompanies = async () => {
    allCompanies = await getCompanies();
    console.log(allCompanies);

    Companiescontainer.innerHTML = allCompanies.map(ele => `
        <div class="company-card">
            <h4>Company ID: ${ele.company_id}</h4>
            <h3>Company Name: ${ele.name}</h3>
            <h2>Industry: ${ele.industry}</h2>
        </div>
    `).join("");
};

displayCompanies();



let fetchCompanies=async()=>{
    allCompanies=await getCompanies();
    console.log(allCompanies);
    displayCompanies(allCompanies)
    
}
fetchCompanies();


    