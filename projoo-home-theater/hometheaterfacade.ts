import { TV } from "./televisao";
import { Projetor } from "./proj";
import { Receiver } from "./recebedor";
import { PlayerMidia } from "./playermidia";
import { SistemaSom } from "./sistemasom";
import { LuzAmbiente } from "./luzambiente";

export class HomeTheaterFacade {
  constructor(
    private tv: TV,
    private projetor: Projetor,
    private receiver: Receiver,
    private player: PlayerMidia,
    private som: SistemaSom,
    private luz: LuzAmbiente
  ) {}

  assistirFilme() {
    console.log("\n--- Assistir Filme ---");
    this.luz.diminuir();
    this.projetor.ligar();
    this.tv.ligar();
    this.receiver.ligar();
    this.receiver.modoFilme();
    this.som.ligar();
    this.player.ligar();
    this.player.tocarFilme();
  }

  ouvirMusica() {
    console.log("\n--- Ouvir Música ---");
    this.luz.acender();
    this.receiver.ligar();
    this.receiver.modoMusica();
    this.som.ligar();
    this.player.ligar();
    this.player.tocarMusica();
  }

  desligar() {
    console.log("\n--- Desligando ---");
    this.player.desligar();
    this.som.desligar();
    this.receiver.desligar();
    this.projetor.desligar();
    this.tv.desligar();
  }
}