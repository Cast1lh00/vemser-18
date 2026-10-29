package exercicio1;

public class Main {
    public static void main(String[] args) {
        ProdutoDigital digital = new ProdutoDigital("E-book", 50, 10);
        ProdutoFisico fisico = new ProdutoFisico("Teclado", 100, 2, 10);
        ProdutoPromocional promocional = new ProdutoPromocional("Mouse", 100, 20);

        System.out.println("Produto: " + digital.getNome());
        System.out.println("Preço final: R$ " + digital.calcularPrecoFinal() + "\n");

        System.out.println("Produto: " + fisico.getNome());
        System.out.println("Preço final: R$ " + fisico.calcularPrecoFinal() + "\n");

        System.out.println("Produto: " + promocional.getNome());
        System.out.println("Preço final: R$ " + promocional.calcularPrecoFinal() + "\n");
    }
}