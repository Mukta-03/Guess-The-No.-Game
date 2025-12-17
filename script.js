let a = Math.round(Math.random() * 100);

function guess(){
  let b = Number(document.getElementById("num").value);
  let result = document.getElementById("result");

  if(b == a){
    result.textContent = "Correct! ,you guessed it right🎉";
  }
  else if(b > a){
    result.textContent = "This no. is greater than actual number, guess again!";
    
  }
  else{
    result.textContent = "This no. is lesser than actual number, guess again!";
  }
}