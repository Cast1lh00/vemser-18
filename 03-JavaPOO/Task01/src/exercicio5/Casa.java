package exercicio5;

public class Casa extends Imovel {

    private double tamanhoQuintal;
    private String possuiPiscina;

    public Casa(String endereco, double areaTotal, double valorBaseAluguel, double tamanhoQuintal, String possuiPiscina) {
        super(endereco, areaTotal, valorBaseAluguel);
        this.tamanhoQuintal = tamanhoQuintal;
        this.possuiPiscina = possuiPiscina;
    }

    public String PossuiPiscina() {
        return possuiPiscina;
    }

    public double getTamanhoQuintal() {
        return tamanhoQuintal;
    }

    @Override
    public double calcularValorTotalLocacao() {

        if (PossuiPiscina() == "Sim") {
            return getValorBaseAluguel() + (getValorBaseAluguel() * 0.1);
        } else {
            return getValorBaseAluguel();
        }
    }
}
