const buttonConvert = document.querySelector('.button-convert');
const currencyConvertFrom = document.querySelector('.convert-from')
const currencyToConvert = document.querySelector('.to-convert')


function convert() {
  const currencyInput = document.querySelector('.conversion-value').value; // Input do valor para converter
  const currencyValueToConvert = document.querySelector(".amount-to-convert") // Valor para converter
  const currencyValueConverted = document.querySelector(".amount-converted") // Valor convertido
  
  const realToday = 5.5;
  const dolarToday = 1;
  const euroToday = 0.86;
  const poundToday = 0.75;
  const bitcoinToday = 117064;

  if (currencyToConvert.value == "real"){
    currencyValueConverted.innerHTML = new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL"
    }).format(currencyInput * realToday)}
  
  if (currencyToConvert.value == "dolar"){
    currencyValueConverted.innerHTML = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD"
    }).format(currencyInput * dolarToday)
  }
  if (currencyToConvert.value == "euro"){
    currencyValueConverted.innerHTML = new Intl.NumberFormat("de-DE", {
      style: "currency",
      currency: "EUR"
    }).format(currencyInput * euroToday)
  }
  if (currencyToConvert.value == "pound"){
    currencyValueConverted.innerHTML = new Intl.NumberFormat("en-GB", {
      style: "currency",
      currency: "GBP"
    }).format(currencyInput * poundToday)
  }
  if (currencyToConvert.value == "bitcoin"){
    currencyValueConverted.innerHTML = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "BTC"
    }).format(currencyInput / bitcoinToday)
  }


  currencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
  }).format(currencyInput)
  
}





















function changeCurrency(){
  const currencyName = document.getElementById('currency-name')
  const currencyImage = document.querySelector('.converted-currency-image')

  if (currencyToConvert.value == 'real') {
    currencyName.innerHTML = 'Real'
    currencyImage.src = './assets/brasil 2.png'
  }
  if (currencyToConvert.value == 'dolar') {
    currencyName.innerHTML = 'Dólar Americano'
    currencyImage.src = './assets/dolar.png'
  }
  if (currencyToConvert.value == 'euro') {
    currencyName.innerHTML = 'Euro'
    currencyImage.src = './assets/euro.png'
  }
  if (currencyToConvert.value == 'pound') {
    currencyName.innerHTML = 'Libra Esterlina'
    currencyImage.src = './assets/libra 1.png'
  }
  if (currencyToConvert.value == 'bitcoin') {
    currencyName.innerHTML = 'Bitcoin'
    currencyImage.src = './assets/bitcoin 1.png'
  }

  convert()
  
}

buttonConvert.addEventListener('click', convert);
currencyToConvert.addEventListener('change', changeCurrency)