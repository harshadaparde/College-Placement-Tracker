let baseURL="https://placementstracker-4.onrender.com/api"

let getStudents=async()=>{
    return fetch(`${baseURL}/students`).then((res)=>{
        return res.json()

    })
}
let getCompanies=async()=>{
    return fetch(`${baseURL}/companies`).then((res)=>{
        return res.json()
    })
}
let getcolleges=async()=>{
    return fetch(`${baseURL}/colleges`).then((res)=>{
        return res.json()
    })
}
let getjobroles=async()=>{
    return fetch(`${baseURL}/job-roles`).then((res)=>{
        return res.json()
    })
}












