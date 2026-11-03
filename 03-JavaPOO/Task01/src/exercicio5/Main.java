package exercicio5;
import exercicio2.Carro;

import java.util.Scanner;

public class Main {
    static void main() {

        Scanner ler = new Scanner(System.in);

        System.out.println("Quantos imóveis vai cadastrar? ");
        int tamanho = ler.nextInt();

        Imovel[] portfolio = new Imovel[tamanho];

        for (int i = 0; i < portfolio.length; i++){
            ler.nextLine();
            System.out.println("Imovél é Casa ou Apartamento?");
            String imovel = ler.nextLine();

            if(imovel.equalsIgnoreCase("casa")){

                System.out.println("Digite o endereco da casa: ");
                String endereco = ler.nextLine();

                System.out.println("Digite a area total em M quadrados: ");
                double areaTotal = ler.nextDouble();

                System.out.println("Digite o valor: ");
                double valorBaseAluguel = ler.nextDouble();

                System.out.println("Digite o tamanho do quintal: ");
                double tamanhoQuintal = ler.nextDouble();

                ler.nextLine();
                System.out.println("Possui piscina? (s/n)");
                String resposta = ler.nextLine();
                String simOuNao = resposta.equalsIgnoreCase("s") ? "Sim" : "Nao";

                portfolio[i] = new Casa(endereco, areaTotal, valorBaseAluguel, tamanhoQuintal, simOuNao);

            } else if (imovel.equalsIgnoreCase("Apartamento")) {

                System.out.println("Digite o endereco da apartamento: ");
                String endereco = ler.nextLine();

                System.out.println("Digite a area total em M quadrados: ");
                double areaTotal = ler.nextDouble();

                System.out.println("Digite o valor: ");
                double valorBaseAluguel = ler.nextDouble();

                System.out.println("Digite o numero do andar");
                int numeroAndar = ler.nextInt();

                System.out.println("Digite o valor de condominio");
                double valorCondominio = ler.nextDouble();

                portfolio[i] = new Apartamento(endereco, areaTotal, valorBaseAluguel, numeroAndar, valorCondominio);

            } else {
                System.out.println("Tipo de imovel inexistente!");
                i--;
                return;
            }

        }

        System.out.println("#####################################");
        System.out.println(" --- Lista de Imoveis Cadastrados ---");
        System.out.println("#####################################");

        for(int i = 0; i < portfolio.length; i++) {

            if(portfolio[i] instanceof Casa casa){

                System.out.println("----- CASA -----");
                System.out.println("Endereço: " + casa.getEndereco());
                System.out.println("Área total: " + casa.getAreaTotal() + " m²");
                System.out.println("Valor base do aluguel: R$ " + casa.getValorBaseAluguel());
                System.out.println("Tamanho do quintal: " + casa.getTamanhoQuintal() + " m²");
                System.out.println("Possui piscina: " + casa.PossuiPiscina());

            } else {
                Apartamento apartamento = (Apartamento) portfolio[i];

                System.out.println("----- APARTAMENTO -----");
                System.out.println("Endereço: " + apartamento.getEndereco());
                System.out.println("Área total: " + apartamento.getAreaTotal() + " m²");
                System.out.println("Valor base do aluguel: R$ " + apartamento.getValorBaseAluguel());
                System.out.println("Número do andar: " + apartamento.getNumeroAndar());
                System.out.println("Valor do condomínio: R$ " + apartamento.getValorCondominio());


            }

        }
    }

}

