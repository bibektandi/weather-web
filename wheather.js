const button=document.querySelector('button');
 button.addEventListener('click',()=>{
const search_value=document.querySelector('input').value;
const data = fetch(`http://api.weatherapi.com/v1/current.json?key=a607cc2986924da4915101113250210&q=${search_value}&aqi=yes`);
data.then(response=>response.json())
.then((data1)=>{
 const temp=document.querySelector('#content');
 temp.innerText=`temperature is ${data1.current.temp_c}C and  feels like ${data1.current.feelslike_c}C with that humidity is ${data1.current.humidity}C`;
//   const feels=document.getElementById('feelsLike');

})
.catch(error=>console.log(error));
});

