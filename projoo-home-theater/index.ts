import { TV } from "./televisao";
import { Projetor } from "./proj";
import { Receiver } from "./recebedor";
import { PlayerMidia } from "./playermidia";
import { SistemaSom } from "./sistemasom";
import { LuzAmbiente } from "./luzambiente";
import { HomeTheaterFacade } from "./hometheaterfacade";

const home = new HomeTheaterFacade(
  new TV(),
  new Projetor(),
  new Receiver(),
  new PlayerMidia(),
  new SistemaSom(),
  new LuzAmbiente()
);

home.assistirFilme();
home.ouvirMusica();
home.desligar();