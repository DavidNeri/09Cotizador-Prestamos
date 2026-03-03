const formatearDinero = (monto)=>{
    const formatter = new Intl.NumberFormat('en-US',{
        style: 'currency',
        currency: 'USD'
    })
    return formatter.format(monto)    
}

const pagoTotal = (cantidad, plazo)=>{
    let total;

    //mientras mayor es la canrtidad, mejor es el interés

    if(cantidad < 5000) {
        total = cantidad * 1.5
    }else if (cantidad >= 5000 && cantidad < 10000) {
        total = cantidad * 1.4
    }else if(cantidad >= 1000 && cantidad < 15000){
        total = cantidad * 1.3
    }else{
        total = cantidad * 1.2
    }

    if(plazo === 6){
        total *= 1.1
    }else if(plazo === 12){
        total *= 1.1
    }else{
        total *= 1.1
    }
    return formatearDinero(total);
}  

const pagoMensual=(montoTotal, meses)=>{
    const pagoMensual = montoTotal / meses
    return formatearDinero(pagoMensual)
}



export const funciones = {
    formatearDinero,
    pagoTotal,
    pagoMensual
}