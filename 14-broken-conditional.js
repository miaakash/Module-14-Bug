

function clickAdult(age) {

     if(age >= 18){
        
     return "Adult";
    }
    return "minor";
}
console.log(clickAdult(25));

//BrainStoming
//1. Did i compare or assin the valu
//2.why is every result becoming "Adult"


function canApply(age,hasNID){
    if(age >= 18 && hasNID){
        return "Eligible";
    }
    return "Not Eligible";
}
console.log(canApply(22,true));
console.log(canApply(16,true));
console.log(canApply(62,true));
console.log(canApply(2,true));
console.log(canApply(12,true));

//BrainStoming
//1. show both condition be true to apply
//2. are we using the corrcted logical opparetor




function canAttendanceFinalExam(attendance,assingmentMsrk){
    if(attendance >= 90 && assingmentMsrk >= 80){
        return "Eligible to scholarship"
    }
    else if(attendance >= 80 && assingmentMsrk >= 50){
        return "Eligible to final exam"
    } else{
        return "not eligible"
    } 
}
console.log(canAttendanceFinalExam(90,80));
console.log(canAttendanceFinalExam(50,80));
console.log(canAttendanceFinalExam(90,50));
console.log(canAttendanceFinalExam(20,80));


//BrainStoming
//1. should exactly 90%b attendence and 80% assigment mark qualify the scholarship
//2. are we using the correct compatision oparetor in both condition.