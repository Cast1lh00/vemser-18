package exercicio6;

import java.util.ArrayList;
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<Ingresso> ingressos = new ArrayList<>();

        String continuar;
        do {
            System.out.println("\n=== Cadastro de Ingresso ===");
            System.out.println("1 - Ingresso comum");
            System.out.println("2 - Ingresso meia-entrada");
            System.out.println("3 - Ingresso VIP");
            System.out.print("Escolha o tipo: ");
            int tipo = Integer.parseInt(sc.nextLine());

            if (tipo < 1 || tipo > 3) {
                System.out.println("Tipo inválido! Tente novamente.");
            } else {
                System.out.print("Nome do evento: ");
                String nomeEvento = sc.nextLine();

                System.out.print("Preço base: R$ ");
                double precoBase = Double.parseDouble(sc.nextLine().replace(",", "."));

                switch (tipo) {
                    case 1:
                        ingressos.add(new Ingresso(nomeEvento, precoBase));
                        break;

                    case 2:
                        System.out.print("Documento comprobatório: ");
                        String documento = sc.nextLine();

                        System.out.print("Percentual de desconto (ex: 0.5 para 50%): ");
                        double desconto = Double.parseDouble(sc.nextLine().replace(",", "."));

                        ingressos.add(new IngressoMeia(nomeEvento, precoBase, documento, desconto));
                        break;

                    case 3:
                        System.out.print("Valor do camarote: R$ ");
                        double camarote = Double.parseDouble(sc.nextLine().replace(",", "."));

                        System.out.print("Tem open bar? (s/n): ");
                        boolean openBar = sc.nextLine().trim().equalsIgnoreCase("s");

                        ingressos.add(new IngressoVIP(nomeEvento, precoBase, camarote, openBar));
                        break;
                }
                System.out.println("Ingresso cadastrado com sucesso!");
            }

            System.out.print("\nDeseja cadastrar outro ingresso? (s/n): ");
            continuar = sc.nextLine().trim();

        } while (continuar.equalsIgnoreCase("s"));

        System.out.println("\n=== RESUMO DOS INGRESSOS ===");
        int contador = 1;
        for (Ingresso ingresso : ingressos) {
            System.out.println("\nIngresso #" + contador++);
            System.out.println("Tipo: " + ingresso.getClass().getSimpleName());
            System.out.println("Evento: " + ingresso.getNomeEvento());
            System.out.printf("Preço base: R$ %.2f%n", ingresso.getPrecoBase());
            System.out.printf("Preço final: R$ %.2f%n", ingresso.calcularPrecoFinal());
        }

        sc.close();
    }
}