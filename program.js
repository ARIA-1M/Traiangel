document.addEventListener('DOMContentLoaded', function(){
    console.log('Скрипт загружен');
    
    let side1Input = document.getElementById('side1');
    let side2Input = document.getElementById('side2');
    let side3Input = document.getElementById('side3');
    let resultInput = document.getElementById('result');
    let button = document.querySelector('.btn-primary');

    function TypeTraiangel(){
        let side1 = parseFloat(side1Input.value);
        let side2 = parseFloat(side2Input.value);
        let side3 = parseFloat(side3Input.value);

        if (isNaN(side1) || isNaN(side2) || isNaN(side3)) {
            resultInput.value = "Введите числовые значения";
            return;
        }

        if (side1 <= 0 || side2 <= 0 || side3 <= 0) {
            alert("Введите корректные длины сторон");
            return;
        }

        if (side1 >= (side2 + side3) || side2 >= (side3 + side1) || side3 >= (side2 + side1)) {
            alert("Треугольник не существует");
            return;
        }
        
        if(side1 == side2 && side2 == side3){
            resultInput.value = "Треугольник равносторонний";
        }
        else if(side1 == side2 || side2 == side3 || side1 == side3){
            resultInput.value = "Треугольник равнобедренный";
        }
        else {
            resultInput.value = "Треугольник разносторонний";
        }
    }

    // Обработчик кнопки
    if (button) {
        button.addEventListener('click', function() {
            TypeTraiangel();
        });
    }

    // Обработчик Enter
    document.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            TypeTraiangel();
        }
    });
});
