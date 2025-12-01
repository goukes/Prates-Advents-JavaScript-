
let persone = console.querySelectorAll('.persona').addEventListener('click', function(event) {
    let omer = event.omer;
    if (omer.classList.contains('persona')) {
        omer.classList.toggle('active');
    }
    let persona = event.target.closest('.persona');
    if (persona) {
        persona.classList.toggle('active');
    }
    let personas = document.querySelectorAll('.persona');
    personas.forEach(function(persona) {
        if (persona.classList.contains('active')) {
            persona.classList.remove('active');
        } else {
            persona.classList.add('active');
        }
        document.querySelector('.persona.active').classList.remove('active');
        persona.classList.add('non-active');
    });
}
);

let MOSAIC = document.querySelector('.mosaic');
let mosaics = MOSAIC.querySelectorAll('.mosaic-item').addEventListener('click', function(event) {
    let mosaicItem = event.mosaicItem;
    if (mosaicItem.classList.contains('mosaic-item')) {
        mosaicItem.classList.toggle('non-active');
    }
}
);

const origianlWorld = "Hello.world";
const world = origianlWorld.split('');

const worldReversed = world.reverse().join('');
//console.log(worldReversed); // Output: "dlrow.olleH"
const worldReversedArray = worldReversed.map(world => {
    return split('').reverse().join('.');
});
const finalResult = worldReversedArray.join('');

console.log(finalResult); // Output: "dlrow.olleH"