package exercicio4;

public class ContaCorrente extends ContaBancaria{

    private int limiteNegativo;

    public ContaCorrente(String titular, int numeroConta, double saldo, int limiteNegativo) {
        super(titular, numeroConta, saldo);
        this.limiteNegativo = limiteNegativo;
    }

    @Override
    public void sacar(double valor){
        if (valor <= 0){
            System.out.println("valor invalido!");
            return;
        }

        if(getSaldo()-valor >= -this.limiteNegativo){
            setSaldo(this.getSaldo() - valor);
        } else {
            System.out.println("Estourou o limite de crédito!");
        }
    }

}
