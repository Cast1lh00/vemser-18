package exercicio1;

public class ProdutoDigital extends Produto{


    private int tamanhoArquivoMB;


    public ProdutoDigital(String nome, int precoBase, int tamanhoArquivoMB) {
        super(nome, precoBase);
        this.tamanhoArquivoMB = tamanhoArquivoMB;
    }

    @Override
    public double calcularPrecoFinal() {
        return getPrecoBase() + (tamanhoArquivoMB * (getPrecoBase() * 0.05));
    }


}
