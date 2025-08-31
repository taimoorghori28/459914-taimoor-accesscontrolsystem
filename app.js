
//taking inputs from user 
let role = prompt("Enter your role ADMIN/MANAGER/EMPLOYEE/INTERN").toLowerCase();
let experience = prompt("Enter YOUR YEARS OF EXPERIENCE")
let department = prompt("Enter your department HR or IT").toLowerCase();

//USING IF ELSE CONDITIONS
if( role == "admin")
    {console.log ("Access Granted")}

else if(role == "manager" && experience >= 2 )
    {console.log("Access Granted")}

else if(role == "employee" && experience > 3 && (department == "IT" ||department == "HR" ))
    {console.log("Access Granted")}

else if( role== "intern")
    {console.log("Access Denied")}

else{console.log("Access Denied")}
//THE END
