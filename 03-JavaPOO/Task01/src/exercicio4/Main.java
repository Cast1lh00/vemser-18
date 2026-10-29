package exercicio4;

public class Main {
    public static void main(String[] args) {
        ContaCorrente cc = new ContaCorrente("Ana", 1, 100, 500);
        ContaPoupanca cp = new ContaPoupanca("Bruno", 2, 200);

        System.out.println("=== Conta Corrente ===");
        System.out.println("Titular: " + cc.getTitular());
        System.out.println("Saldo inicial: " + cc.getSaldo());

        cc.sacar(400);
        System.out.println("Após sacar 400: " + cc.getSaldo());

        cc.sacar(300);
        System.out.println("Após tentar sacar 300: " + cc.getSaldo());

        cc.depositar(1000);
        System.out.println("Após depositar 1000: " + cc.getSaldo());

        System.out.println("\n=== Conta Poupança ===");
        System.out.println("Titular: " + cp.getTitular());
        System.out.println("Saldo inicial: " + cp.getSaldo());

        cp.sacar(300);
        System.out.println("Após tentar sacar 300: " + cp.getSaldo());

        cp.sacar(50);
        System.out.println("Após sacar 50: " + cp.getSaldo());

        cp.renderRendimento(10);
        System.out.println("Após rendimento de 10%: " + cp.getSaldo());
    }
}