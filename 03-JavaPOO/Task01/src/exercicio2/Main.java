package exercicio2;
import java.nio.charset.StandardCharsets;
import java.util.Scanner;

public class Main {
    static void main(String[] args) {
        Scanner ler = new Scanner(System.in);

        System.out.println("Quantos carros quer adicionar? ");
        int tamanhoArray = ler.nextInt();
        ler.nextLine();

        Veiculo[] frota = new Veiculo[tamanhoArray];

        for(int i = 0; i < frota.length; i++){

            System.out.println("Escolha entre carro e caminhão");
            String tipoVeiculo = ler.nextLine();

            if (tipoVeiculo.equalsIgnoreCase("carro")){


                System.out.println("Digite a Marca do Carro: ");
                String marca = ler.nextLine();

                System.out.println("Digite o modelo do Carro: ");
                String modelo = ler.nextLine();

                System.out.println("Digite o ano de fabricação do Carro: ");
                int anoFabricacao = ler.nextInt();

                System.out.println("Digite o preço base do Carro:(ex: 10000,00 ");
                double precoBase = ler.nextDouble();

                System.out.println("Digite a quantidade de portas: ");
                int quantidadePortas = ler.nextInt();

                System.out.println("O carro tem Ar-Condicionado? S/N ");
                String simOuNao = ler.nextLine();
                boolean resposta = simOuNao.equalsIgnoreCase("S") ? true : false;
                ler.nextLine();

                frota[i]  = new Carro(marca, modelo, anoFabricacao, precoBase, quantidadePortas, resposta);


            } else if (tipoVeiculo.equalsIgnoreCase("caminhao")){

                System.out.println("Digite a Marca do Caminhão: ");
                String marca = ler.nextLine();

                System.out.println("Digite o modelo do Caminhão ");
                String modelo = ler.nextLine();

                System.out.println("Digite o ano de fabricação do Caminhão ");
                int anoFabricacao = ler.nextInt();

                System.out.println("Digite o preço base do Caminhão(ex: 10000,00): ");
                double precoBase = ler.nextDouble();

                System.out.println("Digite a capacidade de carga do Caminhão(em tonelada): ");
                double capacidadeCargaTonelada = ler.nextDouble();

                System.out.println("Digite a quantidade de eixos: ");
                int quantidadeDeEixos = ler.nextInt();

                ler.nextLine();

                frota[i] = new Caminhao(marca, modelo, anoFabricacao, precoBase, capacidadeCargaTonelada, quantidadeDeEixos);

            } else {

                System.out.println("Tipo Inválido!");
                i--;

            }



        }

        System.out.println("##############################");
        System.out.println("  ---  Veículos da Frota  ---  ");
        System.out.println("##############################");

        for(int i = 0; i < frota.length; i++){

            if(frota[i] instanceof Carro carro)
            {
                System.out.println("Marca: " + carro.getMarca());
                System.out.println("Modelo: " + carro.getModelo());
                System.out.println("Ano de Fabricação: " + carro.getAnoFabricacao());
                System.out.println("Preço Base: " + carro.getPrecoBase());
                System.out.println("Quantidade de Portas: " + carro.getQuantidadePortas());
                System.out.println("Ar condicionado: " + carro.isTemArCondicionado());
                System.out.println("\n");
            } else {
                Caminhao caminhao = (Caminhao) frota[i];
                System.out.println("Marca: " + caminhao.getMarca());
                System.out.println("Modelo: " + caminhao.getModelo());
                System.out.println("Ano de Fabricação: " + caminhao.getAnoFabricacao());
                System.out.println("Preço Base: " + caminhao.getPrecoBase());
                System.out.println("Capacidade de Carga(T): " + caminhao.getCapacidadeCargaTonelada());
                System.out.println("Quantidade de eixos: " + caminhao.getQuantidadeDeEixos());
                System.out.println("\n");
            }
        }


    }
}
