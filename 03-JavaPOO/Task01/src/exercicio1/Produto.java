package exercicio1;

public class Produto {

    private String nome;
    private int precoBase;

    public Produto(String nome, int precoBase) {
        this.nome = nome;
        this.precoBase = precoBase;
    }

    public String getNome() {
        return nome;
    }

    public int getPrecoBase() {
        return precoBase;
    }

    public double calcularPrecoFinal(){
        return precoBase;
    }

}
