import {useState, useEffect} from 'react'
import Header from './components/Header'
import {funciones} from '../helpers/index.js'
import {BtnAmountMoney} from './components/btnAmountMoney.jsx'

function App() {  
  const [valorMontoPrestamo, setCantidad] = useState(10000)
  const [meses, setMeses] = useState(6)
  const [total, setTotal] = useState(0);
  const [montoMensual, setMontoMensual] = useState(0)

  const handleChange = (e) => setCantidad(parseInt(e.target.value));

  useEffect(()=>{    
    setTotal(funciones.pagoTotal(valorMontoPrestamo,meses))
    setMontoMensual(funciones.pagoMensual(valorMontoPrestamo, meses))    

  },[valorMontoPrestamo, meses])
  const min = 0;
  const max = 20000;
  const step = 100;

  function handleIncrement (){

    if (valorMontoPrestamo < max) {
      setCantidad(valorMontoPrestamo + step)  
    }    
  }

    function handleDecrement (){

      if (valorMontoPrestamo > min) {
        setCantidad(valorMontoPrestamo - step)    
      }
    
  }

  return (
    <div className='my-20 max-w-lg mx-auto bg-white shadow p-10 content-center'> 
    <Header/>
    <BtnAmountMoney
      sign={"+"}
      float='float-right'
      fn={handleIncrement}
    />
    
    <BtnAmountMoney
      sign={"-"}
      float='float-left'
      fn={handleDecrement}

    />

    <input
      type="range"
      className='w-full h-6 bg-gray-200 accent-green-700 hover:accent-amber-300'
      onChange={handleChange}
      min={min}
      max = {max}
      step={step} 
      value={valorMontoPrestamo}
    />
    <p className='text-green-600 font-bold text-5xl'>{funciones.formatearDinero(valorMontoPrestamo)}</p>

    <select className='border shadow-blue-400 text-md rounded-md block w-full p-2.5 mt-2.5 border-gray-400 placeholder-gray-400'
          value={meses}
          onChange={e=>setMeses(Number(e.target.value))}
      
      >
      <option value="6">6 Meses</option>
      <option value="12">12 Meses</option>
      <option value="24">24 Meses</option>   

    </select>

      <div className='bg-gray-100 rounded-md h-auto mt-8 w-full content-center p-8'>
        <h1 className='text-3xl font-bold text-blue-700 text-center' >Resumen de pagos</h1>
        <p className='text-xl text-gray-500 text-center font-bold'>{meses} Meses</p>
        <p className='text-xl text-gray-500 text-center font-bold' >Total a pagar:{total}</p>
        <p className='text-xl text-gray-500 text-center font-bold'>Mensuales:{montoMensual}</p>

      </div>

    </div>
  
  )
}

export default App
