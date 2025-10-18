const kyePress = document.querySelectorAll('button');
const output = document.getElementById('input');
let inp = '';
kyePress.forEach(function(button){
    button.addEventListener('click', function input() {
        const value = button.innerText
        // const number = parseFloat(value);
        if (!isNaN(value)){
            parseFloat(value);
        }
        if (value == '=') {
            try {
                let result = eval(inp);
                if (result % 1 !== 0) {
                    result = parseFloat(result.toFixed(5));
                }
                output.innerText = result;
                inp = result;
            } catch {
                output.innerText = 'Error';
                inp = '';
            }
        }
        else if(value == 'AC'){
            inp = '';
            output.innerText = '';
        }
        else{
            inp = inp + value;
            output.innerText = inp;
        }
        // output.innerText = value;
    })
})
