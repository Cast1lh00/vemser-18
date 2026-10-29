package exercicio4;

public class ContaBancaria {

    private String titular;
    private int numeroConta;
    private double saldo;

    public ContaBancaria(String titular, int numeroConta, double saldo) {
        this.titular = titular;
        this.numeroConta = numeroConta;
        this.saldo = saldo;
    }

    public String getTitular() {
        return titular;
    }

    public int getNumeroConta() {
        return numeroConta;
    }

    public double getSaldo() {
        return saldo;
    }

    protected void setSaldo(double saldo) {
        this.saldo = saldo;
    }

    public void depositar(double valor){

        if (valor <= 0){
            System.out.println("valor invalido!");
            return;
        }

        setSaldo(this.saldo+valor);
    }
    public void sacar(double valor){

        if (valor <= 0){
            System.out.println("valor invalido!");
            return;
        }

        if (this.saldo >= valor){
            setSaldo(this.saldo-valor);
        } else {
            System.out.println("Saldo Insuficiente!");
        }
    }
}
