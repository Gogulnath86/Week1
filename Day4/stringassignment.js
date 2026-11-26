//First program

function findlastword(message){
    
    let str = message.split(" ");
    
    console.log("the length of the words are", str.length);
    console.log("the last word of the sentence is ", str[str.length -1]);

}

findlastword("Hello World");

// 2nd program


function findlastwordaftertrimming(message)
{
let str = message.trim().split(/\s+/);
    
    console.log("the length of the words are", str.length);
    console.log("the last word of the sentence is ", str[str.length -1]);
}
 
findlastwordaftertrimming("fly me  to the  moon");