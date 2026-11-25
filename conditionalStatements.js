function launchBrowser(browserName){

    console.log("the browser name is",browserName);
    

}

function testType(testname){
    switch(testname){
        case "smoke":
            console.log("Smoke testing");
            break;
        case "sanity":
            console.log("sanity testing");
            break;
        case "regression":
            console.log("regression testing");
            break;

        default:
            console.log("smoke testing");
            
            
    }
}

launchBrowser("firefox");
testType("regression");