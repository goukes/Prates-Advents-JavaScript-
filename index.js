


// const Medvedev = 22;
// const Mnasik = 24;
// if(Medvedev > Mnasik){
//         console.log("Medvedev is is greater than Mnsik");
//     }else if(Mnasik > Medvedev){
//             console.log("Mnsik is geater than Medvedev");
//         }else{
//                 console.log("Both are equal");
//             }


// Mnasik = 24;
     
            
            
// const Mnasik = Medvedev  > Mnasik ? "Both are equal" : Medvedev > Mnasik ? "Medevedev is prater than Mnasik" : "Mnasik is geater than Medvedev";
// console.log(Mnasik);

// const playerGuess = 3;
// const correctAnswer = 6;
// let Message = playerGuess === correctAnswer ? "Correct" : "Wrong";

// console.log(Message);

// const playGuess = 6;
// const correctAnswer = 6;
// let message = playGuess > correctAnswer ? "Too high" : playGuess < correctAnswer ? "Too lowe" : "Exactly right!";
// console.log(message);

function selectItem(item){
    let price = 0;

    switch(item){
        case "coffee":
            price = 2;
            break;
        case "sandwich":
            price = 5;
            break;
        case "salad":
            price = 4;
            break;
        case "lelmon cake":
            price = 3;
            break;
        default:
             return `Sorry, we don't seel  ${item}.`
    }
    return `You selected ${item}. That will be ${price}`
}
console.log(selectItem("Bnana "));

