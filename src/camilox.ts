class CuentaBancaria {
numeroCuenta: string;
titular: string;
saldo: number;
activa: boolean;

static totalCuentas: number = 0;

constructor(numeroCuenta: string, titular: string, saldoInicial: number) {
    this.numeroCuenta = numeroCuenta;
    this.titular = titular;
    this.saldo = saldoInicial;
    this.activa = true;
    CuentaBancaria.totalCuentas++;
}

depositar(monto: number): void {
    if (monto <= 0) {
        console.log("Error: El monto a depositar debe ser mayor a 0");
    } else { 
        this.saldo = this.saldo + monto;
        console.log("Depósito realizado con éxito");
    }

}

retirar(monto: number): void{
    if (monto > this.saldo) {
        console.log("Error: No puedes retirar más de lo que tienes");
    } else {
        this.saldo = this.saldo - monto;
        console.log("Retiro exitoso");
    }
}

mostrarInformacion(): void {
    console.log(`Cuenta: ${this.numeroCuenta} | Titular: ${this.titular} | Saldo: $${this.saldo} | Activa: ${this.activa}`); 

}
}

class CuentaAhorros extends CuentaBancaria {
    tasaInteres: number;

    constructor(numeroCuenta: string, titular: string, saldoInicial: number, tasaInteres: number) {
        super(numeroCuenta, titular, saldoInicial);
        this.tasaInteres = tasaInteres;
    }

    retirar(monto: number): void {
        if (monto > this.saldo * 0.8) {
            console.log("Error: No puedes retirar mas del 80% de tu saldo");
         
        } else {
           this.saldo = this.saldo - monto;
           console.log("Retiro exitoso");
        }
    }

}

class CuentaCorriente extends CuentaBancaria {
    limiteSobregiro: number;

    constructor(numeroCuenta: string, titular: string, saldoInicial: number, limiteSobregiro: number) {
        super(numeroCuenta, titular, saldoInicial);
        this.limiteSobregiro = limiteSobregiro;
    }

    retirar(monto: number): void {
        const dineroDisponible = this.saldo + this.limiteSobregiro;

        if (monto > dineroDisponible) {
            console.log("Error: Excedes el limite de sobregiro permitido");
    } else {
        this.saldo = this.saldo - monto; 
        console.log("Retiro exitoso con sobregiro")
    }

    }

}

