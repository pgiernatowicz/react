import React from 'react';
//Wyświetla na ekranie liczby nieparzyste z tej tablicy.

export function Nieparz({tab}){
let licznikNieparz = sessionStorage.getItem('licznikNieparz') || 0;
  let countNieparz = 0;
  for(let i = 0; i<=tab.length-1; i++){
    if(tab[i]%2===1){
      countNieparz++;
      sessionStorage.setItem('licznikNieparz', countNieparz);
    }
  }
  return (<>
    {tab.map(a => a%2===1 ? <>{a}, </> : <></>)}
    <br />2.1. Liczba nieparzystych z poprzedniej sesji: {licznikNieparz}
    </>
  )
}