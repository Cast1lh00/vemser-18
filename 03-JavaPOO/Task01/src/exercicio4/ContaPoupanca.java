package exercicio4;

public class ContaPoupanca extends ContaBancaria {

    public ContaPoupanca(String titular, int numeroConta, double saldo) {
        super(titular, numeroConta, saldo);
    }

    public void renderRendimento(double taxa){
        setSaldo(getSaldo()+ getSaldo()*(taxa/100));
    }

}
