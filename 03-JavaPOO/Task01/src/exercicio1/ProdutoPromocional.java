package exercicio1;

public class ProdutoPromocional extends Produto{

    private double descontoPercentual;

    public ProdutoPromocional(String nome, int precoBase, double descontoPercentual) {
        super(nome, precoBase);
        this.descontoPercentual = descontoPercentual;
    }

    @Override
    public double calcularPrecoFinal() {
        return getPrecoBase() * (1 - (descontoPercentual/100));
    }
}
