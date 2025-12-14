
function getData(){
    let amount=document.getElementById("amnt").value
    let from=document.getElementById("from").value
    let to=document.getElementById("to").value
    convert(amount,from,to)
}
async function convert(amount,from,to){

const url = `https://currency-conversion-and-exchange-rates.p.rapidapi.com/convert?from=${from}&to=${to}&amount=${amount}`;
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': 'b260c826cdmsh343a0050eae6b8bp19eec8jsn1ba8b76f850c',
		'x-rapidapi-host': 'currency-conversion-and-exchange-rates.p.rapidapi.com'
	}
};

try {
	const response = await fetch(url, options);
	const result = await response.json();
	show(result);
} catch (error) {
	console.error(error);
}
}

function show(data){
    let h=document.getElementById("main")
    let result=data.info.rate*data.query.amount;
    h.innerHTML=result.toFixed(3)
    
}

