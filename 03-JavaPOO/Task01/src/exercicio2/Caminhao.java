package exercicio2;

public class Caminhao extends Veiculo{

    private double capacidadeCargaTonelada;
    private int quantidadeDeEixos;

    public Caminhao(String marca, String modelo, int anoFabricacao, double precoBase, double capacidadeCargaTonelada, int quantidadeDeEixos) {
        super(marca, modelo, anoFabricacao, precoBase);
        this.capacidadeCargaTonelada = capacidadeCargaTonelada;
        this.quantidadeDeEixos = quantidadeDeEixos;
    }

    public double getCapacidadeCargaTonelada() {
        return capacidadeCargaTonelada;
    }

    public int getQuantidadeDeEixos() {
        return quantidadeDeEixos;
    }

    @Override
    public double calcularImposto() {

        return getPrecoBase() + (getPrecoBase()*(0.1 * quantidadeDeEixos));

    }
}
