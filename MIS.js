//Object Destructuring:

// const dreamHoliday = {
//     destination: 'Austin, Texas',
//     activity: 'visit the Tesla HQ',
//     accommodation: 'Luxury ranch',
//     companion: 'Elon Musk'
// }

// const { destination, activity, accommodation, companion } = dreamHoliday;

// console.log(`I would love to go to ${destination}, Texas to ${activity}. I'd sleep in a ${accommodation}. and hang out with ${companion}.`);

// console.log('What is the capital of Peru?');



// setTimeout:

// setTimeout(function(){
//     console.log('Lima')
// }, 3000)


// setTimeout(() => {
//     console.log('Ready for next question?');
// }, 6000)



//setTimeout with params:
// function logAnswer(answer, points) {
//     console.log(`The answer is ${answer} of course! If you got that right, giver yourself ${points}.`);
// }

// setTimeout(logAnswer, 3000, 'lima', 10);


//setlnterval:
//crearInterval:

// function startaCountdown(device) {
//     let secondsRemaining = 3;


//     const shutdownTimer = setInterval(function () {
//         if (secondsRemaining > 0) {
//             console.log(`your ${device} will shut down in ${secondsRemaining}`);
//             secondsRemaining--;
//         } else {
//             console.log(`Your ${device} is shutting down now!`);
//             clearInterval(shutdownTimer);
//         }
//     }, 2000);
// }
// startaCountdown('Macbook ');


//The Event Loop:

const start = performance.now();
setTimeout(() => {
    const end = performance.now();
    console.log(`Execution time: ${end - start} milliseconds`);
}, 1000)

for (let i = 0; i < 1000000; i++){
    let answer = i * 2000000 / 67.8 * (45.7 / 3.2)
}
