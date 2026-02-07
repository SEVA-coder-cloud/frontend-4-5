const keys = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j'];


let currentKeyIndex = Math.floor(Math.random() * keys.length);

const statusElement = document.getElementById('status');
const keyElement = document.getElementById('key');
const newGameButton = document.getElementById('new-game');


function updateCurrentKey() {
    keyElement.textContent = keys[currentKeyIndex].toUpperCase();
}


updateCurrentKey();

document.addEventListener('keydown', function (event) {
    const pressedKey = event.key.toLowerCase();
    if (pressedKey === keys[currentKeyIndex]) {
      
        currentKeyIndex = (currentKeyIndex + 1) % keys.length;
        updateCurrentKey();
        new PNotify({
            title: 'Успіх!',
            text: 'Правильна клавіша натиснута!',
            type: 'success'
        });
    } else {
        // Неправильна клавіша
        new PNotify({
            title: 'Помилка!',
            text: 'Неправильна клавіша! Спробуйте ще раз.',
            type: 'error'
        });
    }
});


document.addEventListener('keypress', function (event) {
    event.preventDefault();
});


newGameButton.addEventListener('click', function () {
    currentKeyIndex = Math.floor(Math.random() * keys.length);
    updateCurrentKey();
    statusElement.textContent = 'Гра оновлена! Натисніть правильну клавішу!';
    new PNotify({
        title: 'Нова гра',
        text: 'Гра розпочата заново з новою клавішею.',
        type: 'info'
    });
});


const chartData = {
    labels: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "30"],
    datasets: [{
        label: "Продажі за останній місяць",
        data: [150, 220, 180, 200, 250, 300, 280, 350, 400, 380, 420, 450, 500, 550, 600, 650, 700, 750, 800, 850, 900, 950, 1000, 1050, 1100, 1150, 1200, 1250, 1300, 1350],
        backgroundColor: "#2196f3",
        borderColor: "#2196f3",
        borderWidth: 1,
    }, ],
};

const salesChart = new Chart(document.getElementById('sales-chart'), {
    type: 'bar', 
    data: chartData,
    options: {
        scales: {
            y: {
                beginAtZero: true
            }
        }
    }
}); 
