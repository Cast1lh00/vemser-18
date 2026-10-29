package exercicio3;

public class Mago extends Personagem{

    private int mana;

    public Mago(String nome, int vida, int nivel, int mana) {
        super(nome, vida, nivel);
        this.mana = mana;
    }

    public int getMana() {
        return mana;
    }

    public void ataqueEspecial(Personagem alvo, int dano, int mana){

        if(this.mana>mana){
            alvo.receberDano(dano);
            this.mana -= mana;
        } else {
            System.out.println("Mana Insuficiente!");
        }

    }

    @Override
    public void receberDano(int dano){
        super.receberDano(dano);
    }
}
