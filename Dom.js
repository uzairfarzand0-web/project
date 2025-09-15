const toggletheme = (color) => {
    document.body.style.backgroundColor = color;
}

const btn = document.getElementById('Get start now');
const header = document.getElementById('hello');

btn.addEventListener('click', () => {
    console.log('document.body.style');

    const currentColor = document.body.style.backgroundColor;
    if (currentColor === 'yellow') {
        toggletheme('white');
        header.style.color = 'yellow';
    } else {
        toggletheme('yellow');
        header.style.color = 'white';
    }
    console.log (currentColor)
});