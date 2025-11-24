import React, {useState} from 'react';
import ReactDOM from 'react-dom/client';
import { Nieparz } from './Nieparz';

//Tworzy tablicę tablica, wypełnionymi losowymi liczbami z przedziału od 1 do 9, następnie wyświetla jej zawartość.

let tablica = [];
  for(let i = 0; i<=9; i++){
    tablica.push(Math.floor(Math.random()*9)+1);
  }
function Tab(){
  return (<>
    {tablica.map((a, i) => <>{a}{i<tablica.length-1 && ', '}</>)}
  </>)
}

function Srednia(){
  let suma = 0;
  let srednia = 0;
  for(let i = 0; i<=tablica.length-1; i++){
    suma+=tablica[i];
  }
  srednia = suma/tablica.length;
  return(<>
    Średnia liczb w tablicy to {srednia}
  </>)
}

function Przedzial(){
  let count = 0;
  let przedzial = [];
  for(let i = 0; i<=tablica.length-1; i++){
    if(tablica[i] >= 2 && tablica[i] <= 7){
      przedzial.push(tablica[i]);
      count++;
    }
  }
  return (
    <>W przedziale od 2 do 7 znajduje się {count} liczb. {przedzial.map(a => <>{a}, </>)}</>
  )
}

function WiększeMniejsze(){
  return(<>
    <br />5.1. Elementy mniejsze od 5: {tablica.map(i=>(i<5 ? <>{i}, </> : <></>))}
    <br />5.2. Elementy większe od 5: {tablica.map(i=>(i>5 ? <>{i}, </> : <></>))}
  </>)
}

function TabHTML(){
  return (<table border='1'><tr>
    {tablica.map(a => <td>{a}</td>)}
  </tr></table>)
}

function ColorD({a}){
  return (
    <div style={{backgroundColor: a, width: '480px'}}>7. Losowy kolor</div>
  )
}

function Div() {
  let [kolor, ustawKolor] = useState("");
  const litery = '0123456789ABCDEF';
    let kolorHex = '#';
    for (let i = 0; i < 6; i++) {
      kolorHex += litery[Math.floor(Math.random() * 16)];
    }
  const zmiana = () => {
    ustawKolor(kolorHex);
  };

  return (
    <>
      <ColorD a={kolor} />
      8. Kliknij aby zmienić kolor akapitu: <button onClick={zmiana}>Zmiana koloru</button>
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<>
  <b>1. W skrypcie znajduje się 10 losowych liczb:</b> <Tab />, {/*10pkt*/}
  <br />2. Liczby nieparzyste w tablicy: <Nieparz tab={tablica}/> {/*20pkt*/}
  <br />3. <Srednia /> {/*5pkt*/}
  <br />4. <Przedzial /> {/*10pkt*/}
  <WiększeMniejsze /> {/*10pkt*/}
  <br />6. Tablica w formacie HTML:<TabHTML /> {/*10pkt*/}
   {/*5pkt*/}
  <Div /> {/*25pkt*/}
</>);
