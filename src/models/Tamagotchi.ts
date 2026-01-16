export class Tamagotchi{
    private _nome: string;
    private _energia: number;
    private _fome: number;
    private _felicidade: number
    private _estaVivo: boolean;

        constructor(_nome: string){
            this._nome = _nome;
            this._energia = 50;
            this._fome = 50;
            this._felicidade = 50;
            this._estaVivo = true;
        }

    alimentar(): void{
        this._fome = this._fome + (this._fome * 0,20);
        this._felicidade = this._felicidade + (this._felicidade * 0,10);
        console.log(`${this._nome} Comeu!`)
    }
    
    brincar(): void{
        this._energia = this._energia - (this._energia * 0,3);
        this._felicidade = this._felicidade + (this._felicidade * 0,2);
        this._fome = this._fome - (this._fome * 0,10);
        console.log(`${this._nome} Brincou!`)
    }

    dormir(horas: number): void{
        this._energia = this._energia + ((this._energia * 0,2) * horas);
        this._fome = this._fome - ((this._fome * 0,10) * horas);
        console.log(`${this._nome} Dormiu por ${horas} Horas!`)
    }

    estaVivo(): void{
        if (this._energia > 0 && this._fome > 0 && this._felicidade > 0) {
            this._estaVivo = true
        } else {
            this._estaVivo = false
        }
    }

    status(): void{
        this.estaVivo();
        console.log(`
            ${this._nome}:
            Energia: ${this._energia};
            Felicidade: ${this._felicidade};
            Fome: ${this._fome};
            Esta vivo: ${this._estaVivo}
        `)
    }
}