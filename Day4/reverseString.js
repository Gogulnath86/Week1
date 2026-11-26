function reverseString(str){
let result = "";    
    for(i=str.length;i>=0;i--)
    {
        result = result+str.charAt(i);
    }
    console.log("the reverse string for testleaf is: ", result);
}

reverseString("testleaf");