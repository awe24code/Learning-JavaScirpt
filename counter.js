// let counter = 0;

if(!localStorage.getItem('counter')){
  localStorage.setItem('counter', 0);
}

function count() {
  let counter = localStorage.getItem('counter');
  counter++;
  document.querySelector("h1").innerHTML = counter;
  localStorage.setItem('counter', counter);

  // if (counter % 10 === 0) {
  //   alert(`Count is now ${counter}`);
  // }
}

document.addEventListener("DOMContentLoaded", function () {
  // helps to load page fully first then only runs the callback function without this the button might not be appear because the execution is sequential.
  document.querySelector("button").onclick = count; //can be written as document.querySelector('button').addEventListener('click', count);
  document.querySelector('h1').innerHTML = localStorage.getItem('counter');
  // setInterval(count, 1000);   // auto call to the function namely count in every 1000ms i.e. 1 second
});
