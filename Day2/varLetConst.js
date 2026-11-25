var browserVersion = "Chrome";

function getBrowserVersion(){

    if (browserVersion === "Chrome")
    {
        let browserVersion = "firefox";
        console.log("the browserversion inside block", browserVersion);
        

    }

    console.log("the browser version outside block but inside function",browserVersion);
    
}

getBrowserVersion();