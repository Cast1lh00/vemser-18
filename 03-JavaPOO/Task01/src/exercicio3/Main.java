package exercicio3;

public class Main {
    public static void main(String[] args) {
        Guerreiro guerreiro = new Guerreiro("Thor", 100, 5, 10);
        Arqueiro arqueiro = new Arqueiro("Legolas", 80, 4, 15);
        Mago mago = new Mago("Gandalf", 70, 6, 50);

        System.out.println("=== Status inicial ===");
        System.out.println("Guerreiro: " + guerreiro.getNome() + " | Vida: " + guerreiro.getVida() + " | Nível: " + guerreiro.getNivel() + " | Armadura: " + guerreiro.getArmadura());
        System.out.println("Arqueiro: " + arqueiro.getNome() + " | Vida: " + arqueiro.getVida() + " | Nível: " + arqueiro.getNivel() + " | Crítico: " + arqueiro.getCritico());
        System.out.println("Mago: " + mago.getNome() + " | Vida: " + mago.getVida() + " | Nível: " + mago.getNivel() + " | Mana: " + mago.getMana());

        System.out.println("\n=== Batalha ===");

        System.out.println(arqueiro.getNome() + " ataca " + guerreiro.getNome());
        arqueiro.atacar(guerreiro, 30);

        System.out.println(guerreiro.getNome() + " ataca " + mago.getNome());
        guerreiro.atacar(mago, 25);

        System.out.println(mago.getNome() + " usa ataque especial em " + arqueiro.getNome());
        mago.ataqueEspecial(arqueiro, 40, 30);

        System.out.println(mago.getNome() + " tenta outro ataque especial");
        mago.ataqueEspecial(guerreiro, 40, 30);

        System.out.println("\n=== Status final ===");
        System.out.println("Guerreiro: " + guerreiro.getNome() + " | Vida: " + guerreiro.getVida() + " | Nível: " + guerreiro.getNivel() + " | Armadura: " + guerreiro.getArmadura());
        System.out.println("Arqueiro: " + arqueiro.getNome() + " | Vida: " + arqueiro.getVida() + " | Nível: " + arqueiro.getNivel() + " | Crítico: " + arqueiro.getCritico());
        System.out.println("Mago: " + mago.getNome() + " | Vida: " + mago.getVida() + " | Nível: " + mago.getNivel() + " | Mana: " + mago.getMana());
    }
}